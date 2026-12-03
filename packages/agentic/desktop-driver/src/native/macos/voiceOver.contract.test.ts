import { spawn, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

import { DesktopAuthority } from '../../authority/grants.js';
import { createDesktopDriverClient } from '../../client/DesktopDriverClient.js';
import type { DesktopAnnouncementMark, DesktopAnnouncementSnapshot } from '../../host/announcements.js';
import { NativeDesktopHost } from '../../hosts/native/NativeDesktopHost.js';
import { NativeHostProcess } from '../../hosts/native/NativeHostProcess.js';
import { createDesktopDriverServer } from '../../server/createDesktopDriverServer.js';
import { buildNativeDesktopDriver, resolveNativeDesktopDriver } from '../nativeDriver.js';
import { macOSBundleForExecutable } from './buildMacOSDriver.js';

jest.setTimeout(300_000);

const fixtureVoice = 'FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE';
const fixtureToken = 'FURN_DESKTOP_VOICEOVER_FIXTURE_TOKEN';
const macOS = process.platform === 'darwin' && process.env.FURN_NATIVE_DRIVER_TEST === '1';
const bundleTest = macOS && process.env[fixtureVoice] === '1' ? test : test.skip;
const liveTest = macOS && process.env.FURN_NATIVE_VOICEOVER_TEST === '1' ? test : test.skip;

bundleTest('builds and resolves the optional signed VoiceOver companion without registering it', async () => {
  const cacheRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-voiceover-artifact-'));
  try {
    const artifact = await buildNativeDesktopDriver({ cacheRoot, platform: 'macos' });
    expect(artifact.features).toContain('voiceoverFixtureVoice');
    const bundle = macOSBundleForExecutable(artifact.executablePath);
    const voice = path.join(bundle, 'Contents', 'PlugIns', 'FurnFixtureVoice.appex');
    expect(fs.existsSync(path.join(voice, 'Contents', 'MacOS', 'FurnFixtureVoice'))).toBe(true);
    const check = spawnSync('codesign', ['--verify', '--deep', '--strict', bundle], { encoding: 'utf8', timeout: 15_000 });
    if (check.status !== 0) throw check.error ?? new Error(check.stderr);
    await expect(resolveNativeDesktopDriver({ cacheRoot, platform: 'macos', buildPolicy: 'never' })).resolves.toMatchObject({
      artifactId: artifact.artifactId,
    });
    const process = await NativeHostProcess.start({ artifact });
    try {
      await expect(process.request('probe', { endpoint: 'macos' })).resolves.toMatchObject({
        result: { features: { announcementProviders: ['voiceover'] } },
      });
      const screenReader = { provider: 'voiceover', locale: 'en-US', profile: 'furn-fixture-voice-v1' };
      await expect(process.request('announcementProbe', { screenReader, leaseId: 'foreign' })).resolves.toMatchObject({
        result: { available: false },
      });
      await expect(process.request('announcementProbe', { screenReader, leaseId: 'foreign', untrusted: true })).rejects.toMatchObject({
        code: 'invalid-params',
      });
    } finally {
      await process.dispose();
    }
  } finally {
    fs.rmSync(cacheRoot, { recursive: true, force: true });
  }
});

liveTest('captures two identical requests from the operator-provisioned VoiceOver test voice', async () => {
  if (process.env[fixtureVoice] !== '1')
    throw new Error('Set FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE=1 to select the registered artifact.');
  const artifact = await resolveNativeDesktopDriver({ platform: 'macos', buildPolicy: 'never' });
  const original = process.env[fixtureToken];
  process.env[fixtureToken] = randomBytes(16).toString('hex');
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-voiceover-fixture-'));
  try {
    const script = path.resolve('native/macos/fixtures/build.cjs');
    const built = spawnSync(process.execPath, [script, directory], { encoding: 'utf8', timeout: 120_000 });
    if (built.status !== 0) throw built.error ?? new Error(built.stderr);
    const { executable, bundleIdentifier } = JSON.parse(built.stdout) as {
      executable: string;
      bundleIdentifier: string;
    };
    const windowTitle = `FURN VoiceOver Fixture ${randomBytes(4).toString('hex')}`;
    const ready = path.join(directory, 'ready');
    const fixture = spawn(executable, ['--ready-file', ready, '--title', windowTitle], {
      env: process.env,
      stdio: 'ignore',
    });
    const fixtureExited = once(fixture, 'exit');
    void fixtureExited.catch(() => undefined);
    const host = new NativeDesktopHost({
      artifact,
      application: { executablePath: executable, bundleIdentifier, windowTitle },
      endpoint: 'macos',
    });
    const authority = new DesktopAuthority();
    const grant = authority.issue({ label: 'fixture', targets: ['voiceover-fixture'], readAnnouncements: true });
    try {
      for (let attempt = 0; attempt < 100 && !fs.existsSync(ready); attempt++) {
        await Promise.race([delay(50), fixtureExited]);
        if (fixture.exitCode !== null || fixture.signalCode !== null) break;
      }
      if (!fs.existsSync(ready)) throw new Error('The AppKit VoiceOver fixture did not open its window.');
      const server = await createDesktopDriverServer({
        authority,
        targets: [
          {
            endpoint: 'macos',
            host,
            id: 'voiceover-fixture',
            platformName: 'macos',
            launchModes: ['attach'],
            screenReader: { locale: 'en-US', profile: 'furn-fixture-voice-v1' },
          },
        ],
      });
      try {
        const driver = createDesktopDriverClient({ url: server.url, grant: grant.token });
        const session = await driver.newSession({
          alwaysMatch: { 'furn:target': 'voiceover-fixture', 'furn:launchMode': 'attach', 'furn:clickMode': 'accessibility' },
        });
        expect(session.capabilities['furn:announcements']).toMatchObject({ provider: 'voiceover', modes: ['ordered'] });
        await session.switchToWindow(await session.getWindowHandle());
        const button = await session.findElement('accessibility id', 'voiceover-fixture-announce');
        const { result: mark } = await session.operation<DesktopAnnouncementMark>('announcements', { action: 'mark', mode: 'ordered' });
        await button.click();
        const { result } = await session.operation<DesktopAnnouncementSnapshot>('announcements', {
          action: 'read',
          mark: mark.mark,
          waitMs: 4000,
        });
        // Do not print a raw transcript even when the real reader fails qualification.
        expect(
          result.complete && result.phrases.length === 2 && result.phrases.every((phrase) => phrase === 'FURN checkbox checked.'),
        ).toBe(true);
        await session.delete();
      } finally {
        await server.close();
      }
    } finally {
      if (fixture.pid !== undefined && fixture.exitCode === null && fixture.signalCode === null) {
        fixture.kill();
        await fixtureExited;
      }
    }
  } finally {
    if (original === undefined) delete process.env[fixtureToken];
    else process.env[fixtureToken] = original;
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
