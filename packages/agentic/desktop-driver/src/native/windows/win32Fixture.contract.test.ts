// Native contract for the Windows helper against a plain Win32 application. It builds the test-only fixture in
// fixtures/win32 on demand into the external native cache (never at install time) and drives it through the real
// helper over the wire protocol. Opt in with FURN_NATIVE_DRIVER_TEST=1 and run it serially on an interactive
// desktop: yarn test --runInBand win32Fixture. Only the first two scenarios show a window (topmost, non-activating, for
// about a second each); the others keep it off every monitor, and none of them steals the foreground. A runner that
// disables input through the host policy skips the capture scenario (see windowsContractTest).
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { NativeHostProcess } from '../../hosts/native/NativeHostProcess';
import type { NativeHostRequestResult } from '../../hosts/native/NativeHostProcess';
import type { NativeObserveRequest } from '../../host/types';
import { parseNativeObservation } from '../../protocol/observation';
import { delay } from '../filesystem';
import type { NativeHostEventMessage } from '../types';
import { fixtureExecutable, helperArtifact, required, waitFor, windowsContractTest } from './win32FixtureSupport';

jest.setTimeout(240_000);

const windowsTest = windowsContractTest();
const captureTest = windowsContractTest('capture');
const nvdaTest = process.env.FURN_NATIVE_DRIVER_NVDA_TEST === '1' ? windowsTest : test.skip;
const narratorTest = process.env.FURN_NATIVE_DRIVER_NARRATOR_TEST === '1' ? windowsTest : test.skip;

// Each reader samples its own transcript under an operator-provisioned profile. The fixture numbers the phrase of each
// request, and the pattern captures that number.
const fixtureReaders = {
  nvda: { profile: 'furn-fixture-speech-viewer-v1', other: 'narrator', phrase: /^Fixture ready (\d+)!(?: {2}button)?$/ },
  narrator: { profile: 'furn-fixture-speech-recap-v1', other: 'nvda', phrase: /^Fixture ready (\d+)!, button, $/ },
} as const;

const megabyte = 1024 * 1024;

type Rect = { height: number; width: number; x: number; y: number };
type Lease = { containment?: string; id: string; ownership?: string; processId: number };
type WindowInfo = { id: string; rect: Rect; title: string };
type ElementInfo = { automationId?: string; id: string; name?: string; rect: Rect; role: string };
type Retention = { privateBytes: number; retainedElementLimit: number; retainedElements: number; workingSetBytes: number };
type WindowEventReport = {
  events: { descriptor?: { title?: string }; notification: string; windowId?: string }[];
  observing: boolean;
  publication: { windows: { className: string; listed: boolean; tracked: boolean }[] };
  retention: Retention;
  source: string;
};
type Attempt = { code?: string; message?: string; ms: number; ok: boolean };
type Capture = { height: number; mimeType: string; width: number };

function expectPng(response: NativeHostRequestResult<Capture>): void {
  expect(response.binary).toBeDefined();
  const png = Buffer.from(response.binary ?? []);
  expect(response.result.mimeType).toBe('image/png');
  expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(png.readUInt32BE(16)).toBe(response.result.width);
  expect(png.readUInt32BE(20)).toBe(response.result.height);
}

// One helper process per scenario: the settlement quarantine is process wide, so scenarios cannot share it.
class FixtureSession {
  readonly events: NativeHostEventMessage[];
  readonly host: NativeHostProcess;
  readonly lease: Lease;
  readonly main: WindowInfo;
  readonly title: string;

  private constructor(host: NativeHostProcess, lease: Lease, main: WindowInfo, title: string, events: NativeHostEventMessage[]) {
    this.host = host;
    this.lease = lease;
    this.main = main;
    this.title = title;
    this.events = events;
  }

  static async start(name: string, { args = [], onscreen = false }: { args?: string[]; onscreen?: boolean } = {}): Promise<FixtureSession> {
    const title = `furn-fixture-${name}-${process.pid}-${Date.now()}`;
    const executablePath = await fixtureExecutable();
    const host = await NativeHostProcess.start({ artifact: await helperArtifact() });
    const events: NativeHostEventMessage[] = [];
    host.on('event', (event) => events.push(event));
    try {
      const { result: lease } = await host.request<Lease>('launch', {
        application: {
          arguments: ['--title', title, '--offscreen', onscreen ? '0' : '1', ...args],
          executablePath,
          windowTitle: title,
        },
        launchTimeoutMs: 20_000,
      });
      const { result: windows } = await host.request<WindowInfo[]>('windows', { lease });
      return new FixtureSession(host, lease, required(windows[0], 'the fixture to open a window'), title, events);
    } catch (error) {
      await host.dispose().catch(() => undefined);
      throw error;
    }
  }

  async call<T = unknown>(command: string, params?: unknown): Promise<T> {
    return (await this.host.request<T>(command, params)).result;
  }

  async attempt(command: string, params?: unknown): Promise<Attempt> {
    const started = Date.now();
    try {
      await this.host.request(command, params);
      return { ms: Date.now() - started, ok: true };
    } catch (error) {
      const failure = error as { code?: string; message?: string };
      return { code: failure.code, message: failure.message, ms: Date.now() - started, ok: false };
    }
  }

  windows(): Promise<WindowInfo[]> {
    return this.call<WindowInfo[]>('windows', { lease: this.lease });
  }

  tree(windowId: string): Promise<ElementInfo[]> {
    return this.call<ElementInfo[]>('tree', { windowId });
  }

  find(windowId: string, strategy: string, value: string): Promise<ElementInfo[]> {
    return this.call<ElementInfo[]>('find', { root: { windowId }, selector: { strategy, value } });
  }

  async control(windowId: string, automationId: string): Promise<ElementInfo> {
    return required((await this.find(windowId, 'accessibility id', automationId))[0], `control ${automationId}`);
  }

  async press(element: ElementInfo): Promise<void> {
    await this.call('click', { elementId: element.id, mode: 'accessibility' });
  }

  async click(automationId: string, windowId = this.main.id): Promise<void> {
    await this.press(await this.control(windowId, automationId));
  }

  async status(): Promise<string> {
    return (await this.control(this.main.id, '1004')).name ?? '';
  }

  eventReport(): Promise<WindowEventReport> {
    return this.call<WindowEventReport>('windowEvents', { lease: this.lease });
  }

  async dispose(): Promise<void> {
    await this.host.request('closeApplication', { lease: this.lease }).catch(() => undefined);
    await this.host.dispose().catch(() => undefined);
  }
}

async function sampleFixtureAnnouncement(provider: keyof typeof fixtureReaders): Promise<void> {
  if (!/^[0-9a-f]{32}$/.test(process.env.FURN_DESKTOP_WINDOWS_FIXTURE_TOKEN ?? '')) {
    throw new Error('Provide a fresh fixture token in the environment before launching Jest.');
  }
  const reader = fixtureReaders[provider];
  const session = await FixtureSession.start(`${provider}-announcement`, { args: ['--announcements', '1'], onscreen: true });
  let other: FixtureSession | undefined;
  try {
    // A second verified window that the foreground can move to between a mark and its read.
    other = await FixtureSession.start(`${provider}-announcement-other`, { args: ['--announcements', '1'], onscreen: true });
    await session.call('activate', { windowId: session.main.id });
    const context = { leaseId: session.lease.id, screenReader: { provider, locale: 'en-US', profile: reader.profile } };
    expect(await session.call('announcementProbe', context)).toEqual({ available: true, modes: ['latest'] });
    expect(
      await session.call('announcementProbe', { ...context, screenReader: { ...context.screenReader, provider: reader.other } }),
    ).toEqual({ available: false, reason: 'screen-reader-profile-mismatch' });
    const capture = { ...context, captureId: randomUUID(), mode: 'latest', windowId: session.main.id };
    const announcement = required(await session.control(session.main.id, '1014'), 'announcement button');
    const mark = async (fixture: FixtureSession) => {
      const marked = await fixture.call<{ available: boolean; cursor?: string }>('announcementMark', capture);
      expect(marked).toMatchObject({ available: true });
      return required(marked.cursor, 'announcement cursor');
    };
    const read = (fixture: FixtureSession, cursor: string, waitMs: number) =>
      fixture.call<{ phrases?: string[] }>('announcementRead', { ...capture, cursor, maxEntries: 4, maxBytes: 128, waitMs });
    const requested = (request: number) =>
      waitFor(`the fixture to focus its tagged control for request ${request}`, async () => {
        return (await session.status()) === `Announcement requested ${request}`;
      });
    // Only the phrase of this request counts, so speech left over from an earlier request cannot pass for it.
    const sampled = async (cursor: string, request: number) => {
      const result = await read(session, cursor, 4000);
      expect(result).toEqual({
        available: true,
        complete: false,
        phrases: [expect.stringMatching(reader.phrase)],
        truncation: 'sampled',
      });
      expect(reader.phrase.exec(result.phrases?.[0] ?? '')?.[1]).toBe(String(request));
    };

    const cursor = await mark(session);
    await session.press(announcement);
    await requested(1);
    await sampled(cursor, 1);
    expect(await read(session, cursor, 0)).toEqual({ available: false, reason: 'announcement-mark-expired' });
    expect(await read(session, await mark(session), 100)).toEqual({
      available: true,
      complete: false,
      phrases: [],
      truncation: 'deadline',
    });

    // The foreground leaves and returns before the fixture speaks again. The mark must not survive the switch, so the
    // fresh tagged phrase is not returned for it. Windows does not always notify a switch, so the other window stays in
    // front long enough for the helper to sample it.
    const interrupted = await mark(session);
    await other.call('activate', { windowId: other.main.id });
    await new Promise((resolve) => setTimeout(resolve, 250));
    await session.call('activate', { windowId: session.main.id });
    await session.press(announcement);
    await requested(2);
    expect(await read(session, interrupted, 4000)).toEqual({ available: false, reason: 'screen-reader-context-lost' });
    expect(await read(session, interrupted, 0)).toEqual({ available: false, reason: 'announcement-mark-expired' });

    // The reader can speak request 2 after its mark was lost. A settling mark takes that speech, if any, so the fresh
    // mark below sees only the request made after it.
    const settled = await read(session, await mark(session), 4000);
    expect(settled).toMatchObject({ available: true });
    if (settled.phrases?.length) {
      expect(reader.phrase.exec(settled.phrases[0])?.[1]).toBe('2');
    }

    // A new mark still samples, and only the request made after it.
    const fresh = await mark(session);
    await session.press(announcement);
    await requested(3);
    await sampled(fresh, 3);
  } finally {
    await other?.dispose();
    await session.dispose();
  }
}

describe('Windows helper against a plain Win32 application', () => {
  nvdaTest('samples only a fresh NVDA announcement from the foreground fixture', () => sampleFixtureAnnouncement('nvda'));

  narratorTest('samples only a fresh Narrator Speech Recap announcement from the foreground fixture', () =>
    sampleFixtureAnnouncement('narrator'),
  );

  windowsTest('observes, drives, and hit tests a plain Win32 window', async () => {
    const session = await FixtureSession.start('basic', { onscreen: true });
    try {
      const { main } = session;
      expect(main.title).toBe(session.title);
      expect(main.rect.width).toBeCloseTo(460, 0);
      expect(main.rect.height).toBeCloseTo(300, 0);

      const tree = await session.tree(main.id);
      const control = (automationId: string) =>
        required(
          tree.find((element) => element.automationId === automationId),
          automationId,
        );
      expect(control('1001')).toMatchObject({ name: 'Activate', role: 'button' });
      expect(control('1002')).toMatchObject({ name: 'Name:', role: 'textbox' });
      expect(control('1003')).toMatchObject({ name: 'Enabled', role: 'checkbox' });
      expect(control('1004')).toMatchObject({ name: 'Ready', role: 'text' });
      expect(await session.call('accessibilityActions', { elementId: control('1004').id })).toEqual({ actions: [], keys: [] });
      await expect(
        session.host.request('performAccessibilityAction', { elementId: control('1001').id, key: 'unknown-key' }),
      ).rejects.toMatchObject({ code: 'element-not-interactable', data: { reason: 'action-changed' }, effect: 'none' });
      expect(tree.filter((element) => element.role === 'menuitem').map((element) => element.name)).toEqual(
        expect.arrayContaining(['File', 'Help']),
      );

      expect(await session.find(main.id, 'tag name', 'checkbox')).toHaveLength(1);
      expect(await session.find(main.id, 'link text', 'Activate')).toHaveLength(1);
      expect(await session.find(main.id, 'partial link text', 'Rename')).toHaveLength(1);
      expect(await session.find(main.id, '-furn:text', 'Ready')).toHaveLength(1);

      // A successful accessibility click means the provider accepted the request; the application applies it later.
      await session.click('1001');
      await waitFor('the click to reach the application', async () => (await session.status()) === 'Activated 1 times');

      // Another application may cover part of the window, in which case the hit is reported as an external window.
      let identified = 0;
      for (const automationId of ['1001', '1002', '1003', '1004', '1005', '1007']) {
        const target = control(automationId);
        const hit = await session.call<ElementInfo | null>('hitTest', {
          windowId: main.id,
          x: target.rect.x + target.rect.width / 2,
          y: target.rect.y + target.rect.height / 2,
        });
        if (hit?.id === target.id) {
          identified += 1;
        } else {
          expect(hit).toMatchObject({ name: 'External desktop window', role: 'window' });
        }
      }
      expect(identified).toBeGreaterThan(0);
      expect(await session.call('hitTest', { windowId: main.id, x: 100_000, y: 100_000 })).toBeNull();
      expect(await session.call('activeElement', { windowId: main.id })).toBeNull();
    } finally {
      await session.dispose();
    }
  });

  captureTest('captures a plain Win32 window and one of its controls', async () => {
    const session = await FixtureSession.start('capture', { onscreen: true });
    try {
      expectPng(await session.host.request<Capture>('captureWindow', { windowId: session.main.id }));
      const activate = await session.control(session.main.id, '1001');
      expectPng(await session.host.request<Capture>('captureElement', { elementId: activate.id }));
    } finally {
      await session.dispose();
    }
  });

  windowsTest('follows a window whose title changes without changing its identity', async () => {
    const session = await FixtureSession.start('title');
    try {
      for (const count of [1, 2]) {
        await session.click('1005');
        const renamed = await waitFor('the title to change', async () =>
          (await session.windows()).find((window) => window.title.endsWith(` - renamed ${count}`)),
        );
        expect(renamed).toMatchObject({ id: session.main.id, title: `${session.title} - renamed ${count}` });
      }

      const report = await waitFor('the name change event', async () => {
        const current = await session.eventReport();
        return current.events.some(
          (event) =>
            event.notification === 'EVENT_OBJECT_NAMECHANGE' &&
            event.windowId === session.main.id &&
            event.descriptor?.title?.endsWith(' - renamed 2'),
        )
          ? current
          : undefined;
      });
      expect(report).toMatchObject({ observing: true, source: 'WinEvent' });
    } finally {
      await session.dispose();
    }
  });

  windowsTest.each(['1011', '1013'])('refuses legacy-only activation of a nonactionable control (%s)', async (automationId) => {
    const session = await FixtureSession.start('no-default-action', { args: ['--no-default-action', '1'] });
    try {
      const target = await session.control(session.main.id, automationId);
      const { actions } = await session.call<{ actions: string[] }>('accessibilityActions', { elementId: target.id });
      expect(actions).toEqual(automationId === '1013' ? ['ScrollIntoView'] : []);
      await expect(session.host.request('click', { elementId: target.id, mode: 'accessibility' })).rejects.toMatchObject({
        code: 'unsupported-operation',
        data: { reason: 'activation-unsupported' },
        effect: 'none',
      });
      expect(await session.status()).toBe('Ready');
      await session.click('1001');
      await waitFor('the actionable control to remain usable', async () => (await session.status()) === 'Activated 1 times');
    } finally {
      await session.dispose();
    }
  });

  windowsTest('registers only owned untitled tool roots containing application content', async () => {
    const session = await FixtureSession.start('tool-content', { args: ['--tool-windows', '1'] });
    try {
      expect(await session.windows()).toHaveLength(1);
      await session.click('1012');
      await waitFor('all content and excluded tool roots to open', async () => (await session.status()) === 'Opened 7 tool windows');
      const secondary = await waitFor('the owned content tool window', async () => {
        const windows = await session.windows();
        return windows.length === 2 ? windows.find((window) => window.id !== session.main.id) : undefined;
      });
      expect(secondary.title).toBe('');
      const tools = (await session.eventReport()).publication.windows.filter((window) => window.className === 'FurnWin32FixtureTool');
      expect(tools.filter((window) => window.listed)).toEqual([expect.objectContaining({ listed: true, tracked: true })]);
      expect(tools.filter((window) => !window.tracked).every((window) => !window.listed)).toBe(true);
      expect(await session.control(secondary.id, '3101')).toMatchObject({ name: 'Tool action', role: 'button' });
      await session.click('3101', secondary.id);
      await waitFor('the secondary action to reach the application', async () => (await session.status()) === 'Tool activated 1 times');
      await session.click('3102', secondary.id);
      await waitFor('the content tool window to close', async () => (await session.windows()).length === 1);
      await expect(session.host.request('getWindowRect', { windowId: secondary.id })).rejects.toMatchObject({ code: 'no-such-window' });
      await session.click('1001');
      await waitFor('the main window to remain usable', async () => (await session.status()) === 'Activated 1 times');
    } finally {
      await session.dispose();
    }
  });

  windowsTest('keeps an admitted owned popup listable while its provider is hung', async () => {
    const session = await FixtureSession.start('tool-hang', { args: ['--tool-windows', '1', '--hang-ms', '22000'] });
    try {
      const hang = await session.control(session.main.id, '1007');
      await session.click('1012');
      await waitFor('the tool roots to open', async () => (await session.status()) === 'Opened 7 tool windows');
      const secondary = await waitFor('the owned tool popup to register', async () =>
        (await session.windows()).find((window) => window.id !== session.main.id),
      );
      await session.press(hang);
      await delay(300);

      for (let attempt = 0; attempt < 2; attempt += 1) {
        const startedAt = Date.now();
        const listed = await session.windows();
        expect(Date.now() - startedAt).toBeLessThan(2_500);
        expect(listed.map((window) => window.id)).toEqual(expect.arrayContaining([session.main.id, secondary.id]));
        expect(await session.call('getWindowRect', { windowId: secondary.id })).toMatchObject(secondary.rect);
      }
    } finally {
      await session.dispose();
    }
  });

  windowsTest('bounds new-popup discovery while its provider is hung and recovers later', async () => {
    const session = await FixtureSession.start('tool-probe-budget', { args: ['--tool-windows', '1', '--hang-ms', '22000'] });
    try {
      const hang = await session.control(session.main.id, '1007');
      await session.click('1012');
      await waitFor('the tool roots to open without listing them', async () => (await session.status()) === 'Opened 7 tool windows');
      await session.press(hang);
      await delay(300);

      const startedAt = Date.now();
      const listed = await session.windows();
      expect(Date.now() - startedAt).toBeLessThan(2_500);
      expect(listed).toContainEqual(session.main);
      // Providers that still answer may prove content even while the UI thread is busy.
      expect(listed.length).toBeLessThanOrEqual(2);

      await waitFor('the provider to respond again', async () => (await session.status().catch(() => undefined)) === 'Hang finished', {
        intervalMs: 250,
        timeoutMs: 40_000,
      });
      await waitFor('the deferred content popup to register', async () => (await session.windows()).length === 2);
    } finally {
      await session.dispose();
    }
  });

  windowsTest('refuses input to an owner while its popup is open and reports the popup closing', async () => {
    const session = await FixtureSession.start('popup');
    try {
      const { main } = session;
      const activate = await session.control(main.id, '1001');
      await session.click('1006');
      const dialog = await waitFor('the dialog window', async () => (await session.windows()).find((window) => window.id !== main.id));
      expect(dialog.title).toBe('Fixture dialog');
      expect(await session.control(dialog.id, '3002')).toMatchObject({ name: 'Dialog open', role: 'text' });

      const refused = await session.attempt('click', { elementId: activate.id, mode: 'accessibility' });
      expect(refused).toMatchObject({ code: 'element-not-interactable', ok: false });
      expect(refused.message).toContain('not enabled');

      await session.click('3001', dialog.id);
      await waitFor('the dialog to close', async () => (await session.windows()).length === 1);
      await waitFor('the window-closed event', async () =>
        session.events.find((event) => event.event === 'window-closed' && (event.payload as { windowId?: string })?.windowId === dialog.id),
      );
      const report = await session.eventReport();
      expect(report.events).toEqual(
        expect.arrayContaining([expect.objectContaining({ notification: 'EVENT_OBJECT_DESTROY', windowId: dialog.id })]),
      );

      // The refused click never reached the application, and the owner accepts input again.
      expect(await session.status()).toBe('Ready');
      await session.click('1001');
      await waitFor('the owner to accept the click', async () => (await session.status()) === 'Activated 1 times');
    } finally {
      await session.dispose();
    }
  });

  windowsTest('reports a hung application without guessing and recovers when it responds again', async () => {
    const session = await FixtureSession.start('hang', { args: ['--hang-ms', '22000'] });
    try {
      const { main } = session;
      const activate = await session.control(main.id, '1001');
      await session.click('1007');
      await delay(300);

      const listedAt = Date.now();
      expect(await session.windows()).toHaveLength(1);
      expect(Date.now() - listedAt).toBeLessThan(1_000);

      const rect = { ...main.rect, x: main.rect.x + 20 };
      const controller = new AbortController();
      const pending = session.host
        .request('setWindowRect', { rect, windowId: main.id }, controller.signal)
        .catch((error: unknown) => error);
      await delay(250);
      const cancelledAt = Date.now();
      controller.abort();
      expect(await pending).toMatchObject({ name: 'AbortError', effect: 'none' });
      expect(Date.now() - cancelledAt).toBeLessThan(1_500);

      for (const [command, params] of [
        ['setWindowRect', { rect, windowId: main.id }],
        ['activate', { windowId: main.id }],
      ] as const) {
        const startedAt = Date.now();
        await expect(session.host.request(command, params)).rejects.toMatchObject({
          code: 'automation-failed',
          data: { reason: 'target-non-response' },
          effect: 'none',
        });
        expect(Date.now() - startedAt).toBeLessThan(4_000);
      }

      const readStartedAt = Date.now();
      await expect(session.find(main.id, 'accessibility id', '1004')).rejects.toMatchObject({
        code: 'automation-failed',
        data: { reason: 'target-non-response' },
        message: expect.stringMatching(/did not respond|timed out/i),
      });
      expect(Date.now() - readStartedAt).toBeLessThan(8_000);

      // Refreshing the element fails before anything is sent, so the click is refused outright, not indeterminate.
      const refused = await session.attempt('click', { elementId: activate.id, mode: 'accessibility' });
      expect(refused).toMatchObject({ code: 'automation-failed', ok: false });

      await waitFor('the application to respond again', async () => (await session.status().catch(() => undefined)) === 'Hang finished', {
        intervalMs: 250,
        timeoutMs: 40_000,
      });
      await session.click('1001');
      await waitFor('the click to apply exactly once', async () => (await session.status()) === 'Activated 1 times');
    } finally {
      await session.dispose();
    }
  });

  windowsTest('cancels an in-flight provider mutation without killing its owned application', async () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-win32-cancel-'));
    const startedFile = path.join(directory, 'started');
    const controller = new AbortController();
    let session: FixtureSession | undefined;
    try {
      const fixture = await FixtureSession.start('cancel-stuck', {
        args: ['--stuck-ms', '8000', '--stuck-started-file', startedFile],
      });
      session = fixture;
      const stuck = await fixture.control(fixture.main.id, '1009');
      const activate = await fixture.control(fixture.main.id, '1001');
      const pending = fixture.host
        .request('click', { elementId: stuck.id, mode: 'accessibility' }, controller.signal)
        .catch((error: unknown) => error);
      await waitFor('the stuck provider to start', async () => fs.existsSync(startedFile), { timeoutMs: 10_000 });

      const cancelledAt = Date.now();
      controller.abort();
      expect(await pending).toMatchObject({ name: 'AbortError', effect: 'unknown' });
      const cancellationMs = Date.now() - cancelledAt;
      expect(cancellationMs).toBeLessThan(1_500);
      console.info(`In-flight Windows provider mutation cancelled in ${cancellationMs} ms`);

      expect(await fixture.windows()).toHaveLength(1);
      expect(await fixture.attempt('click', { elementId: activate.id, mode: 'accessibility' })).toMatchObject({
        code: 'target-quarantined',
        ok: false,
      });
      await waitFor(
        'the cancelled mutation to apply once',
        async () => (await fixture.status().catch(() => undefined)) === 'Stuck action applied 1 times',
        { intervalMs: 250, timeoutMs: 15_000 },
      );
      expect(await fixture.attempt('click', { elementId: activate.id, mode: 'accessibility' })).toMatchObject({
        code: 'target-quarantined',
        ok: false,
      });
    } finally {
      controller.abort();
      await session?.dispose();
      fs.rmSync(directory, { force: true, recursive: true });
    }
  });

  windowsTest('quarantines later mutations after a provider call does not settle', async () => {
    const session = await FixtureSession.start('stuck', { args: ['--stuck-ms', '8000'] });
    try {
      const { main } = session;
      const stuck = await session.control(main.id, '1009');
      const activate = await session.control(main.id, '1001');

      const first = await session.attempt('click', { elementId: stuck.id, mode: 'accessibility' });
      expect(first).toMatchObject({ code: 'mutation-indeterminate', ok: false });
      expect(first.message).toContain('effect on the application is unknown');
      expect(first.ms).toBeGreaterThanOrEqual(4_500);
      expect(first.ms).toBeLessThan(7_500);

      const again = await session.attempt('click', { elementId: stuck.id, mode: 'accessibility' });
      expect(again).toMatchObject({ code: 'target-quarantined', ok: false });
      expect(again.ms).toBeLessThan(1_500);
      expect(await session.attempt('click', { elementId: activate.id, mode: 'accessibility' })).toMatchObject({
        code: 'target-quarantined',
        ok: false,
      });
      expect(await session.windows()).toHaveLength(1);

      // The abandoned call still lands after the helper stopped waiting, exactly once.
      await waitFor('the late effect', async () => (await session.status().catch(() => undefined)) === 'Stuck action applied 1 times', {
        intervalMs: 250,
        timeoutMs: 30_000,
      });
      expect(await session.attempt('click', { elementId: activate.id, mode: 'accessibility' })).toMatchObject({
        code: 'target-quarantined',
        ok: false,
      });
      expect(await session.status()).toBe('Stuck action applied 1 times');
    } finally {
      await session.dispose();
    }
  });

  windowsTest('bounds a large tree and stays responsive', async () => {
    const nearLimit = await FixtureSession.start('tree-4900', { args: ['--nodes', '4900'] });
    try {
      const tree = await nearLimit.tree(nearLimit.main.id);
      expect(tree.length).toBeGreaterThanOrEqual(4_900);
      expect(tree.length).toBeLessThanOrEqual(5_000);
      expect(tree.some((element) => element.name === 'Item 4899')).toBe(true);
      const { retention } = await nearLimit.eventReport();
      expect(retention.retainedElements).toBeLessThanOrEqual(retention.retainedElementLimit);
    } finally {
      await nearLimit.dispose();
    }

    const overLimit = await FixtureSession.start('tree-10000', { args: ['--nodes', '10000'] });
    try {
      expect(await overLimit.attempt('tree', { windowId: overLimit.main.id })).toMatchObject({ code: 'tree-too-large', ok: false });
      // A selector search from the window root walks the same bounded tree, so it is refused the same way.
      expect(
        await overLimit.attempt('find', {
          root: { windowId: overLimit.main.id },
          selector: { strategy: 'accessibility id', value: '1004' },
        }),
      ).toMatchObject({
        code: 'tree-too-large',
        ok: false,
      });
      expect(await overLimit.windows()).toHaveLength(1);
      const { retention } = await overLimit.eventReport();
      expect(retention.retainedElements).toBeLessThanOrEqual(retention.retainedElementLimit);

      // A bounded observation of the same tree returns a partial sample instead of failing.
      const observe = async (budget: NativeObserveRequest['budget']) => {
        const request: NativeObserveRequest = { budget, facts: ['enabled', 'geometry'], windowId: overLimit.main.id };
        const started = Date.now();
        const parsed = parseNativeObservation(request, await overLimit.call('observe', request));
        if (parsed.status === 'rejected') {
          throw new Error(`The helper's observation breaks the contract: ${parsed.message}`);
        }
        return { ms: Date.now() - started, observation: parsed.observation };
      };
      // Exercise the visit cap independently of the provider's speed on the hosted runner.
      const sampleBudget = { deadlineMs: 30_000, maxBytes: 4_194_304, maxDepth: 64, maxStringLength: 256, maxVisited: 256 };
      const visited = await observe(sampleBudget);
      expect(visited.observation.complete).toBe(false);
      expect(visited.observation.nodes).toHaveLength(sampleBudget.maxVisited);
      expect(visited.observation.truncation).toEqual([{ limit: sampleBudget.maxVisited, reason: 'visited', unvisited: 0 }]);
      const repeated = await observe(sampleBudget);
      expect(repeated.observation.nodes.map((node) => node.id)).toEqual(visited.observation.nodes.map((node) => node.id));
      const deadline = await observe({ ...sampleBudget, maxVisited: 5_000, deadlineMs: 50 });
      expect(deadline.observation.truncation.map((entry) => entry.reason)).toEqual(['deadline']);
      expect(deadline.ms).toBeLessThan(2_000);
      expect(await overLimit.windows()).toHaveLength(1);

      const ids = visited.observation.nodes.map((node) => node.id);
      expect(await overLimit.call<{ released: number }>('releaseElements', { ids })).toEqual({ released: sampleBudget.maxVisited });
    } finally {
      await overLimit.dispose();
    }
  });

  windowsTest('holds retained memory steady over 500 repeated cycles', async () => {
    const session = await FixtureSession.start('cycles');
    try {
      const { main } = session;
      const samples = new Map<number, Retention>();
      for (let cycle = 1; cycle <= 500; cycle += 1) {
        const tree = await session.tree(main.id);
        const control = (elements: ElementInfo[], automationId: string) =>
          required(
            elements.find((element) => element.automationId === automationId),
            `control ${automationId} in cycle ${cycle}`,
          );
        await session.press(control(tree, '1001'));
        await session.press(control(tree, '1005'));
        await session.press(control(tree, '1006'));
        const dialog = await waitFor(
          `the dialog in cycle ${cycle}`,
          async () => (await session.windows()).find((window) => window.id !== main.id),
          {
            intervalMs: 5,
          },
        );
        await session.press(control(await session.tree(dialog.id), '3001'));
        await waitFor(`the dialog to close in cycle ${cycle}`, async () => (await session.windows()).length === 1, { intervalMs: 5 });
        if (cycle % 100 === 0) {
          samples.set(cycle, (await session.eventReport()).retention);
        }
      }

      await waitFor('every click to apply', async () => (await session.status()) === 'Activated 500 times', { timeoutMs: 15_000 });
      await waitFor('the last rename', async () => (await session.windows()).find((window) => window.title.endsWith(' - renamed 500')));

      const baseline = required(samples.get(100), 'the 100-cycle sample');
      const final = required(samples.get(500), 'the 500-cycle sample');
      console.info(`retention after 100 and 500 cycles: ${JSON.stringify({ baseline, final })}`);
      expect(final.retainedElements).toBeLessThanOrEqual(Math.min(baseline.retainedElements + 5, final.retainedElementLimit));
      expect(final.workingSetBytes - baseline.workingSetBytes).toBeLessThan(8 * megabyte);
      expect(final.privateBytes - baseline.privateBytes).toBeLessThan(8 * megabyte);
    } finally {
      await session.dispose();
    }
  });

  windowsTest('contains an unpackaged launch with its descendants and ends them all when it closes', async () => {
    const pidFile = path.join(os.tmpdir(), `furn-fixture-descendant-${process.pid}-${Date.now()}.txt`);
    const session = await FixtureSession.start('contained', { args: ['--child-pid-file', pidFile] });
    let descendant: number | undefined;
    try {
      expect(session.lease).toMatchObject({ containment: 'job-object', ownership: 'launched' });
      ({ descendant } = await readDescendant(pidFile));
      expect(isRunning(descendant)).toBe(true);

      await session.call('closeApplication', { lease: session.lease });
      expect(isRunning(session.lease.processId)).toBe(false);
      expect(isRunning(descendant)).toBe(false);
    } finally {
      await session.dispose();
      endStray(descendant);
      fs.rmSync(pidFile, { force: true });
    }
  });

  windowsTest('ends a contained launch and its descendants when the helper exits without closing them', async () => {
    const pidFile = path.join(os.tmpdir(), `furn-fixture-orphan-${process.pid}-${Date.now()}.txt`);
    const session = await FixtureSession.start('orphan', { args: ['--child-pid-file', pidFile] });
    let descendant: number | undefined;
    try {
      const published = await readDescendant(pidFile);
      descendant = published.descendant;
      const helper = required((session.host as unknown as { child: { pid?: number } }).child.pid, 'the helper process id');
      expect(published.parent).toBe(helper);

      process.kill(helper);
      await waitFor(
        'the contained processes to end with the helper',
        async () => !isRunning(session.lease.processId) && !isRunning(published.descendant),
        {
          timeoutMs: 10_000,
        },
      );
    } finally {
      await session.dispose();
      endStray(session.lease.processId);
      endStray(descendant);
      fs.rmSync(pidFile, { force: true });
    }
  });

  windowsTest('attaches to an application it did not launch without containing, closing, or disposing it', async () => {
    const title = `furn-fixture-external-${process.pid}-${Date.now()}`;
    const executablePath = await fixtureExecutable();
    const external = spawn(executablePath, ['--title', title, '--offscreen', '1', '--lifetime-ms', '120000'], { stdio: 'ignore' });
    const host = await NativeHostProcess.start({ artifact: await helperArtifact() });
    try {
      const lease = await waitFor(
        'the external fixture to accept an attach',
        async () =>
          (await host.request<Lease>('attach', { application: { executablePath, windowTitle: title } }).catch(() => undefined))?.result,
        { intervalMs: 100, timeoutMs: 20_000 },
      );
      expect(lease).toMatchObject({ containment: 'external', ownership: 'attached', processId: external.pid });

      await host.request('closeApplication', { lease });
      await host.dispose();
      expect(isRunning(required(external.pid, 'the external fixture process id'))).toBe(true);
    } finally {
      await host.dispose().catch(() => undefined);
      external.kill();
    }
  });
});

function isRunning(processId: number): boolean {
  try {
    process.kill(processId, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === 'EPERM';
  }
}

// Ends a process a failed scenario left behind; the scenarios themselves prove that cleanup.
function endStray(processId: number | undefined): void {
  if (processId !== undefined && isRunning(processId)) {
    process.kill(processId);
  }
}

function readDescendant(file: string): Promise<{ descendant: number; parent: number }> {
  return waitFor(
    'the fixture to publish its descendant',
    async () => {
      const [descendant, parent] = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim().split(' ').map(Number) : [];
      return descendant > 0 && parent > 0 ? { descendant, parent } : undefined;
    },
    { timeoutMs: 10_000 },
  );
}
