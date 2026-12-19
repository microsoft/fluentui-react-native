import { DesktopAuthority } from '../authority/grants.js';
import { createDesktopDriverClient } from '../client/DesktopDriverClient.js';
import type { DesktopAnnouncementCapture, DesktopAnnouncementMark } from '../host/announcements.js';
import { FakeDesktopHost } from '../hosts/fake/FakeDesktopHost.js';
import { installDesktopWebdriverCommands } from '../wdio/DesktopWebdriver.js';
import { createDesktopDriverServer } from './createDesktopDriverServer.js';

const phrase = 'Fixture checkbox, checked.';

async function fixture({ beta = false, authorized = true, protectedService = true, content = 'allow' as 'allow' | 'deny' } = {}) {
  const capture = {
    modes: ['latest', 'ordered'],
    mark: jest.fn(async (_window, mode, _signal: AbortSignal) => ({ available: true as const, cursor: mode })),
    read: jest.fn(async (_window, _cursor, mode) =>
      mode === 'ordered'
        ? { available: true as const, phrases: [phrase, phrase], complete: true, truncation: null }
        : { available: true as const, phrases: [phrase], complete: false, truncation: 'sampled' as const },
    ),
    close: jest.fn(async (_signal: AbortSignal) => undefined),
  } satisfies DesktopAnnouncementCapture;
  const openAnnouncements = jest.fn(async () => ({ available: true as const, capture }));
  const host = Object.assign(new FakeDesktopHost({ endpoint: 'windows' }), { openAnnouncements });
  const authority = protectedService ? new DesktopAuthority() : undefined;
  const parent = authority?.issue({ label: 'fixture', targets: ['fixture'], readAnnouncements: authorized });
  const grant = parent && authority.delegate(parent.id, { label: 'child', targets: ['fixture'] });
  const server = await createDesktopDriverServer({
    authority,
    operations: { content },
    targets: [
      {
        endpoint: 'windows',
        platformName: 'windows',
        host,
        id: 'fixture',
        screenReader: { ...(beta ? { provider: 'narrator' } : {}), locale: 'en-us', profile: 'fixture' },
      },
    ],
  });
  const driver = createDesktopDriverClient({ url: server.url, grant: grant?.token });
  return {
    capture,
    grant: grant?.token,
    openAnnouncements,
    server,
    open: () => driver.newSession({ alwaysMatch: { 'furn:target': 'fixture' } }),
  };
}

describe('shared screen reader capture', () => {
  test('WDIO keeps ordered repeats on the same session and keeps phrases and provider cursors out of the journal', async () => {
    const { capture, grant, open, openAnnouncements, server } = await fixture();
    try {
      const session = await open();
      const browser = {
        sessionId: session.id,
        capabilities: session.capabilities,
        addCommand(name: string, command: unknown) {
          Object.assign(this, { [name]: command });
        },
        overwriteCommand() {},
      } as unknown as WebdriverIO.Browser;
      installDesktopWebdriverCommands(browser, server.url, { grant });
      expect(openAnnouncements).toHaveBeenCalledWith(
        expect.objectContaining({ id: expect.any(String) }),
        { provider: 'nvda', locale: 'en-US', profile: 'fixture' },
        expect.any(AbortSignal),
      );
      const mark = await browser.desktopMarkAnnouncements();
      expect(mark).toMatchObject({ provider: 'nvda', maturity: 'primary', mode: 'ordered' });
      expect(mark.mark).not.toBe('ordered');
      await expect(browser.desktopReadAnnouncements(mark.mark)).resolves.toMatchObject({
        phrases: [phrase, phrase],
        complete: true,
        truncation: null,
      });
      await expect(browser.desktopReadAnnouncements(mark.mark)).rejects.toMatchObject({ data: { reason: 'announcement-mark-expired' } });
      const journal = JSON.stringify(await session.journal());
      expect(journal).not.toContain(phrase);
      expect(journal).not.toContain(mark.mark);
      await session.delete();
      expect(capture.close).toHaveBeenCalledTimes(1);
    } finally {
      await server.close();
    }
  });

  test.each([
    [{ protectedService: false }, 'announcements-not-authorized'],
    [{ authorized: false }, 'announcements-not-authorized'],
    [{ content: 'deny' as const }, 'content-denied'],
  ] as const)('does not probe or advertise announcements before authorization (%j)', async (options, reason) => {
    const { open, openAnnouncements, server } = await fixture(options);
    try {
      const session = await open();
      expect(session.capabilities['furn:announcements']).toBeUndefined();
      await expect(session.operations()).resolves.toMatchObject({
        operations: expect.arrayContaining([
          expect.objectContaining({ name: 'announcements', available: false, unavailableReason: reason }),
        ]),
      });
      await expect(session.operation('announcements', { action: 'mark', mode: 'ordered' })).rejects.toMatchObject({ data: { reason } });
      expect(openAnnouncements).not.toHaveBeenCalled();
    } finally {
      await server.close();
    }
  });

  test('keeps Narrator explicitly beta and refuses malformed or oversized speech without reflecting it', async () => {
    const { open, capture, server } = await fixture({ beta: true });
    try {
      const session = await open();
      expect(session.capabilities['furn:announcements']).toMatchObject({ provider: 'narrator', maturity: 'beta' });
      const latest = (await session.operation<DesktopAnnouncementMark>('announcements', { action: 'mark', mode: 'latest' })).result;
      await expect(session.operation('announcements', { action: 'read', mark: latest.mark })).resolves.toMatchObject({
        result: { mode: 'latest', phrases: [phrase], complete: false, truncation: 'sampled' },
      });
      const ordered = (await session.operation<DesktopAnnouncementMark>('announcements', { action: 'mark', mode: 'ordered' })).result;
      await expect(session.operation('announcements', { action: 'read', mark: ordered.mark, waitMs: 4001 })).rejects.toMatchObject({
        code: 'invalid argument',
      });
      await expect(session.operation('announcements', { action: 'read', mark: ordered.mark, maxBytes: 1 })).rejects.toMatchObject({
        message: 'The screen reader provider returned an invalid result.',
        data: { reason: 'invalid-announcement-result' },
      });
      capture.mark.mockRejectedValueOnce(new Error(phrase));
      await expect(session.operation('announcements', { action: 'mark', mode: 'ordered' })).rejects.toMatchObject({
        message: 'The screen reader capture did not settle successfully.',
      });
    } finally {
      await server.close();
    }
  });

  test('a disconnected mark drains its late acquisition before another helper marks, without deleting the session', async () => {
    const first = await fixture();
    const second = await fixture();
    const caller = new AbortController();
    const acquired = Promise.withResolvers<void>();
    const aborted = Promise.withResolvers<void>();
    const settle = Promise.withResolvers<void>();
    let held = false;
    first.capture.mark.mockImplementationOnce(async (_window, mode, signal) => {
      held = true;
      signal.addEventListener('abort', () => aborted.resolve(), { once: true });
      acquired.resolve();
      await settle.promise;
      return { available: true, cursor: mode };
    });
    first.capture.close.mockImplementationOnce(async (signal) => {
      signal.throwIfAborted();
      held = false;
      return undefined;
    });
    second.capture.mark.mockImplementationOnce(async (_window, mode) => {
      if (held) throw new Error('The desktop is still held by the first helper.');
      return { available: true, cursor: mode };
    });
    try {
      const session = await first.open();
      const other = await second.open();
      const mark = { action: 'mark', mode: 'ordered' };
      const pending = session.operation('announcements', mark, { signal: caller.signal });
      try {
        await Promise.race([acquired.promise, pending]);
        caller.abort();
        await expect(pending).rejects.toThrow();
        await aborted.promise;
        expect(first.capture.close).not.toHaveBeenCalled();
      } finally {
        caller.abort();
        settle.resolve();
        await pending.catch(() => undefined);
      }
      await expect(session.journal()).resolves.toMatchObject({
        result: { entries: [{ operation: 'announcements', error: { reason: 'cancelled' } }] },
      });
      await expect(other.operation('announcements', mark)).resolves.toMatchObject({ result: { complete: true } });
    } finally {
      await Promise.all([first.server.close(), second.server.close()]);
    }
  });

  test('failed capture cleanup retains the target fence and can settle on retry', async () => {
    const { open, capture, server } = await fixture();
    try {
      const session = await open();
      const { result } = await session.operation<DesktopAnnouncementMark>('announcements', { action: 'mark', mode: 'ordered' });
      capture.close.mockRejectedValueOnce(new Error(phrase));
      await expect(session.delete()).rejects.toMatchObject({ data: { reason: 'announcement-cleanup-failed' } });
      await expect(open()).rejects.toMatchObject({ data: { reason: 'target-busy' } });
      await session.delete();
      const next = await open();
      expect(next.id).not.toBe(session.id);
      await expect(next.operation('announcements', { action: 'read', mark: result.mark })).rejects.toMatchObject({
        data: { reason: 'announcement-mark-expired' },
      });
    } finally {
      await server.close();
    }
  });
});
