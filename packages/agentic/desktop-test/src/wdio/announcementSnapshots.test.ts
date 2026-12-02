import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import type { DesktopAnnouncementSnapshot } from '@fluentui-react-native/desktop-driver';

import { assertDesktopAnnouncementSnapshot } from './announcementSnapshots.js';

describe('announcement snapshot baselines', () => {
  let directory: string;
  const previousCI = process.env.CI;
  const nvda: DesktopAnnouncementSnapshot = {
    endpoint: 'windows',
    provider: 'nvda',
    locale: 'en-US',
    profile: 'fixture',
    maturity: 'primary',
    mode: 'ordered',
    phrases: ['Settings, checkbox', 'checked', 'checked'],
    complete: true,
    truncation: null,
  };

  beforeEach(() => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-announcements-'));
  });

  afterEach(() => {
    if (previousCI === undefined) delete process.env.CI;
    else process.env.CI = previousCI;
    fs.rmSync(directory, { recursive: true, force: true });
  });

  test('uses separate Windows provider and macOS baselines and never prints capture text on mismatch', () => {
    delete process.env.CI;
    const options = { specUrl: pathToFileURL(path.join(directory, 'checkbox.test.ts')), name: 'toggle' };
    const narrator = { ...nvda, provider: 'narrator', maturity: 'beta', phrases: ['Settings; checked.'] } as const;
    const voiceover = { ...nvda, endpoint: 'macos', provider: 'voiceover', phrases: ['Settings, selected, checkbox'] } as const;
    assertDesktopAnnouncementSnapshot(nvda, { ...options, update: true });
    assertDesktopAnnouncementSnapshot({ ...narrator, phrases: [...narrator.phrases] }, { ...options, update: true });
    assertDesktopAnnouncementSnapshot({ ...voiceover, phrases: [...voiceover.phrases] }, { ...options, update: true });
    process.env.CI = 'true';
    expect(() => assertDesktopAnnouncementSnapshot(nvda, options)).not.toThrow();
    expect(() => assertDesktopAnnouncementSnapshot({ ...narrator, phrases: [...narrator.phrases] }, options)).not.toThrow();
    expect(() => assertDesktopAnnouncementSnapshot({ ...voiceover, phrases: [...voiceover.phrases] }, options)).not.toThrow();
    expect(() => assertDesktopAnnouncementSnapshot({ ...nvda, endpoint: 'win32' }, options)).toThrow(/No announcement snapshot/);
    expect(() => assertDesktopAnnouncementSnapshot({ ...nvda, phrases: ['PRIVATE FIXTURE'] }, options)).toThrow(
      /^Announcement snapshot differs at phrase 1\.$/,
    );
    expect(() => assertDesktopAnnouncementSnapshot(nvda, { ...options, update: true })).toThrow(/cannot be updated in CI/);
  });

  test('a partial capture cannot replace a baseline or pass as silence', () => {
    const options = { specUrl: pathToFileURL(path.join(directory, 'checkbox.test.ts')), name: 'toggle' };
    expect(() =>
      assertDesktopAnnouncementSnapshot({ ...nvda, complete: false, phrases: [], truncation: 'gap' }, { ...options, update: true }),
    ).toThrow(/complete ordered capture/);
    expect(fs.readdirSync(directory)).toEqual([]);
  });
});
