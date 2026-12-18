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
import { WebDriverError } from '../../protocol/errors.js';
import { createDesktopDriverServer } from '../../server/createDesktopDriverServer.js';
import { buildNativeDesktopDriver, resolveNativeDesktopDriver } from '../nativeDriver.js';
import { macOSBundleForExecutable, verifyMacOSFixtureVoiceProfiles } from './buildMacOSDriver.js';
import {
  FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP,
  macOSFixtureVoiceSigningEntitlements,
  readMacOSFixtureVoiceProfiles,
  resolveMacOSFixtureVoiceLocalGroup,
} from './fixtureVoiceProvisioning.js';

jest.setTimeout(300_000);

const fixtureVoice = 'FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE';
const localGroup = process.env[FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP] === '1';
const fixtureToken = 'FURN_DESKTOP_VOICEOVER_FIXTURE_TOKEN';
const macOS = process.platform === 'darwin' && process.env.FURN_NATIVE_DRIVER_TEST === '1';
const bundleTest = macOS && process.env[fixtureVoice] === '1' ? test : test.skip;
const liveTest = macOS && process.env.FURN_NATIVE_VOICEOVER_TEST === '1' ? test : test.skip;

test('requires both provisioning profiles for a signed fixture voice and rejects them with ad hoc signing', () => {
  expect(() => readMacOSFixtureVoiceProfiles(true, 'host.provisionprofile', '')).toThrow('requires an Apple signing identity and both');
  expect(() => readMacOSFixtureVoiceProfiles(false, 'host.provisionprofile', 'voice.provisionprofile')).toThrow(
    'requires an Apple signing identity and both',
  );
});

test('rejects a team-scoped fixture group without an Apple signing identity', async () => {
  await expect(resolveMacOSFixtureVoiceLocalGroup(undefined)).rejects.toMatchObject({ code: 'invalid-configuration' });
});

test('requires a profile for the exact App ID and App Group without copying unrelated entitlements', () => {
  const bundleId = 'com.microsoft.fluentui-react-native.desktop-driver.fixture-voice';
  const appId = `ABCD123456.${bundleId}`;
  const groups = 'com.apple.security.application-groups';
  const requested = { 'com.apple.security.app-sandbox': true, [groups]: ['group.com.microsoft.furn.desktop.speech'] };
  const allowed = {
    'com.apple.application-identifier': appId,
    'com.apple.developer.team-identifier': 'ABCD123456',
    'com.apple.security.get-task-allow': true,
    [groups]: requested[groups],
  };
  expect(macOSFixtureVoiceSigningEntitlements(bundleId, requested, allowed).values).toEqual({
    ...requested,
    'com.apple.application-identifier': appId,
    'com.apple.developer.team-identifier': 'ABCD123456',
  });
  expect(() => macOSFixtureVoiceSigningEntitlements(bundleId, requested, { ...allowed, [groups]: [] })).toThrow(
    'must authorize its App ID and fixture App Group',
  );
  expect(() => macOSFixtureVoiceSigningEntitlements(`${bundleId}.other`, requested, allowed)).toThrow(
    'must authorize its App ID and fixture App Group',
  );
});

test('rejects a cached fixture with the host and voice profiles exchanged', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-voiceover-profiles-'));
  try {
    const contents = path.join(root, 'FurnDesktopDriverHost.app', 'Contents');
    const voiceContents = path.join(contents, 'PlugIns', 'FurnFixtureVoice.appex', 'Contents');
    const profiles = { host: Buffer.from('host test bytes'), voice: Buffer.from('voice test bytes') };
    fs.mkdirSync(voiceContents, { recursive: true });
    fs.writeFileSync(path.join(contents, 'embedded.provisionprofile'), profiles.voice);
    fs.writeFileSync(path.join(voiceContents, 'embedded.provisionprofile'), profiles.host);
    const executable = path.join(contents, 'MacOS', 'furn-desktop-driver-host');
    expect(() => verifyMacOSFixtureVoiceProfiles(executable, profiles)).toThrow('does not contain the configured');
  } finally {
    fs.rmSync(root, { force: true, recursive: true });
  }
});

bundleTest('distinguishes cancellation before the final render from cleanup after it', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-voice-render-'));
  try {
    const executable = path.join(directory, 'FixtureVoiceTest');
    const build = spawnSync(
      'xcrun',
      [
        'swiftc',
        '-target',
        'arm64-apple-macos14.0',
        '-import-objc-header',
        'native/macos/SpeechVoice/FixtureRenderState.h',
        'native/macos/SpeechVoice/FixtureVoice.swift',
        'native/macos/Sources/DesktopDriverHost/VoiceCaptureChannel.swift',
        'native/macos/fixtures/FixtureVoiceTest.swift',
        '-o',
        executable,
      ],
      { encoding: 'utf8', timeout: 120_000 },
    );
    if (build.status !== 0) throw build.error ?? new Error(build.stderr);
    const run = spawnSync(executable, [], { encoding: 'utf8', timeout: 10_000 });
    if (run.status !== 0) throw run.error ?? new Error(run.stderr);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

bundleTest('builds and resolves the optional signed VoiceOver companion without registering it', async () => {
  const cacheRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-voiceover-artifact-'));
  try {
    const artifact = await buildNativeDesktopDriver({ cacheRoot, platform: 'macos' });
    expect(artifact.features).toContain('voiceoverFixtureVoice');
    const bundle = macOSBundleForExecutable(artifact.executablePath);
    const voice = path.join(bundle, 'Contents', 'PlugIns', 'FurnFixtureVoice.appex');
    expect(fs.existsSync(path.join(voice, 'Contents', 'MacOS', 'FurnFixtureVoice'))).toBe(true);
    const profiles = localGroup ? undefined : readMacOSFixtureVoiceProfiles(artifact.signing.mode === 'signed');
    if (profiles) verifyMacOSFixtureVoiceProfiles(artifact.executablePath, profiles);
    if (localGroup) {
      expect(Boolean(artifact.signing.teamId)).toBe(true);
      for (const signedBundle of [bundle, voice]) {
        const entitlements = spawnSync('codesign', ['--display', '--entitlements', '-', '--xml', signedBundle], {
          encoding: 'utf8',
          timeout: 15_000,
        });
        expect(entitlements.status).toBe(0);
        expect(entitlements.stdout.includes(`<string>${artifact.signing.teamId}.furn.desktop.speech</string>`)).toBe(true);
        expect(fs.existsSync(path.join(signedBundle, 'Contents', 'embedded.provisionprofile'))).toBe(false);
      }
    }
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
  if (artifact.signing.mode !== 'signed') throw new Error('Live VoiceOver testing requires a fixture voice signed by an Apple team.');
  const profiles = localGroup ? undefined : readMacOSFixtureVoiceProfiles(true);
  if (profiles) verifyMacOSFixtureVoiceProfiles(artifact.executablePath, profiles);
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
        const { result } = await session
          .operation<DesktopAnnouncementSnapshot>('announcements', { action: 'read', mark: mark.mark, waitMs: 4000 })
          .catch((error: unknown) => {
            if (error instanceof WebDriverError && typeof error.data?.reason === 'string') {
              throw new Error(`VoiceOver fixture read unavailable: ${error.data.reason}`);
            }
            throw error;
          });
        // Do not print a raw transcript even when the real reader fails qualification.
        expect({
          complete: result.complete,
          truncation: result.truncation,
          requests: result.phrases.length,
          matches: result.phrases.every((phrase) => phrase === 'FURN checkbox checked.'),
        }).toEqual({ complete: true, truncation: null, requests: 2, matches: true });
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
