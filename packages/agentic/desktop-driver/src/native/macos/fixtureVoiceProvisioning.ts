import { X509Certificate } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import { runBoundedCommand } from '../boundedCommand.js';
import { NativeDriverError } from '../NativeDriverError.js';
import type { MacOSSigningIdentity } from './buildMacOSDriver.js';

export type MacOSFixtureVoiceProfiles = { host: Buffer; voice: Buffer };

export const FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP = 'FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP';
const hostProfile = 'FURN_DESKTOP_DRIVER_MACOS_FIXTURE_HOST_PROFILE';
const voiceProfile = 'FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE_PROFILE';
const embeddedProfile = 'embedded.provisionprofile';
const applicationIdentifier = 'com.apple.application-identifier';
const teamIdentifier = 'com.apple.developer.team-identifier';
const applicationGroups = 'com.apple.security.application-groups';
const profileSizeLimit = 16 * 1024 * 1024;
const teamPattern = /^[A-Z0-9]{10}$/;

export async function resolveMacOSFixtureVoiceLocalGroup(
  identity: MacOSSigningIdentity | undefined,
  signal?: AbortSignal,
): Promise<string> {
  if (!identity || process.env[hostProfile] || process.env[voiceProfile]) {
    throw new NativeDriverError(
      'invalid-configuration',
      'A team-scoped macOS fixture voice requires an Apple signing identity and cannot use provisioning profiles.',
    );
  }
  const certificates = await runBoundedCommand('security', ['find-certificate', '-a', '-p', '-c', identity.name], {
    maxOutputBytes: 1024 * 1024,
    signal,
    timeoutMs: 15_000,
  });
  if (certificates.code === 0 && !certificates.stdoutTruncated) {
    const begin = '-----BEGIN CERTIFICATE-----';
    const end = '-----END CERTIFICATE-----';
    for (const body of certificates.stdout.split(begin).slice(1)) {
      const endIndex = body.indexOf(end);
      if (endIndex === -1) continue;
      const cert = new X509Certificate(`${begin}${body.slice(0, endIndex)}${end}`);
      if (cert.fingerprint.replaceAll(':', '') !== identity.hash) continue;
      const team = cert.subject
        .split('\n')
        .find((line) => line.startsWith('OU='))
        ?.slice(3);
      if (team && teamPattern.test(team)) return `${team}.furn.desktop.speech`;
    }
  }
  throw new NativeDriverError(
    'invalid-configuration',
    'The macOS fixture voice signing certificate does not identify a usable Apple team.',
  );
}

export function readMacOSFixtureVoiceProfiles(
  signed: boolean,
  hostPath = process.env[hostProfile],
  voicePath = process.env[voiceProfile],
): MacOSFixtureVoiceProfiles | undefined {
  if (!signed && !hostPath && !voicePath) return undefined;
  if (!signed || !hostPath || !voicePath) {
    throw new NativeDriverError(
      'invalid-configuration',
      'Provisioning the macOS fixture voice requires an Apple signing identity and both FURN_DESKTOP_DRIVER_MACOS_FIXTURE_HOST_PROFILE and FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE_PROFILE.',
    );
  }
  const read = (file: string, role: string) => {
    try {
      const stat = fs.statSync(file);
      if (stat.isFile() && stat.size > 0 && stat.size <= profileSizeLimit) {
        const bytes = fs.readFileSync(file);
        if (bytes.length > 0 && bytes.length <= profileSizeLimit) return bytes;
      }
    } catch {
      // Do not surface local profile paths or contents in build diagnostics.
    }
    throw new NativeDriverError('invalid-configuration', `The macOS fixture ${role} provisioning profile is not a readable profile file.`);
  };
  return { host: read(hostPath, 'host'), voice: read(voicePath, 'voice') };
}

export function hasEmbeddedMacOSFixtureVoiceProfile(contents: string, profile: Buffer): boolean {
  try {
    const file = path.join(contents, embeddedProfile);
    const stat = fs.lstatSync(file);
    return stat.isFile() && stat.size === profile.length && fs.readFileSync(file).equals(profile);
  } catch {
    return false;
  }
}

export async function provisionMacOSFixtureVoiceBundle(
  contents: string,
  bundleId: string,
  template: string,
  profile: Buffer,
  signal?: AbortSignal,
): Promise<{ entitlements: string; team: string }> {
  const embedded = path.join(contents, embeddedProfile);
  const decoded = `${template}.profile.plist`;
  const entitlements = `${template}.provisioned.plist`;
  fs.writeFileSync(embedded, profile, { flag: 'wx', mode: 0o600 });
  await runSigningInputTool(bundleId, 'security', ['cms', '-D', '-i', embedded, '-o', decoded], signal);
  // Inspect the fields needed to construct the signature; macOS authorizes the profile at runtime.
  const allowed = await readPlist(bundleId, ['-extract', 'Entitlements', 'json', '-o', '-', decoded], signal);
  const requested = await readPlist(bundleId, ['-convert', 'json', '-o', '-', template], signal);
  const { values, team } = macOSFixtureVoiceSigningEntitlements(bundleId, requested, allowed);
  fs.writeFileSync(entitlements, JSON.stringify(values), { mode: 0o600 });
  await runSigningInputTool(bundleId, 'plutil', ['-convert', 'xml1', entitlements], signal);
  return { entitlements, team };
}

export async function configureMacOSFixtureVoiceLocalEntitlements(
  bundleId: string,
  template: string,
  group: string,
  signal?: AbortSignal,
): Promise<{ entitlements: string; team: string }> {
  const entitlements = `${template}.local.plist`;
  const requested = await readPlist(bundleId, ['-convert', 'json', '-o', '-', template], signal);
  fs.writeFileSync(entitlements, JSON.stringify({ ...requested, [applicationGroups]: [group] }), { mode: 0o600 });
  await runSigningInputTool(bundleId, 'plutil', ['-convert', 'xml1', entitlements], signal);
  return { entitlements, team: group.slice(0, 10) };
}

async function runSigningInputTool(bundleId: string, command: string, args: string[], signal?: AbortSignal): Promise<string> {
  const result = await runBoundedCommand(command, args, { maxOutputBytes: 1024 * 1024, signal, timeoutMs: 15_000 });
  if (result.code !== 0 || result.stdoutTruncated) {
    throw new NativeDriverError('signing-failed', `Cannot prepare macOS signing inputs for "${bundleId}".`);
  }
  return result.stdout;
}

async function readPlist(bundleId: string, args: string[], signal?: AbortSignal): Promise<Record<string, unknown>> {
  const json = await runSigningInputTool(bundleId, 'plutil', args, signal);
  try {
    const value: unknown = JSON.parse(json);
    if (value && typeof value === 'object' && !Array.isArray(value)) return value as Record<string, unknown>;
  } catch {
    // A malformed plist is not a signing input.
  }
  throw new NativeDriverError('signing-failed', `Invalid macOS signing entitlements for "${bundleId}".`);
}

export function macOSFixtureVoiceSigningEntitlements(
  bundleId: string,
  requested: Record<string, unknown>,
  allowed: Record<string, unknown>,
): { values: Record<string, unknown>; team: string } {
  const app = allowed[applicationIdentifier];
  const team = allowed[teamIdentifier];
  const groups = allowed[applicationGroups];
  const requestedGroups = requested[applicationGroups];
  const suffix = `.${bundleId}`;
  if (
    typeof app !== 'string' ||
    !app.endsWith(suffix) ||
    !teamPattern.test(app.slice(0, -suffix.length)) ||
    typeof team !== 'string' ||
    !teamPattern.test(team) ||
    !Array.isArray(requestedGroups) ||
    requestedGroups.length === 0 ||
    !Array.isArray(groups) ||
    !requestedGroups.every((group: unknown) => typeof group === 'string' && groups.includes(group))
  ) {
    throw new NativeDriverError(
      'signing-failed',
      `The macOS provisioning profile for "${bundleId}" must authorize its App ID and fixture App Group.`,
    );
  }
  return { values: { ...requested, [applicationIdentifier]: app, [teamIdentifier]: team }, team };
}
