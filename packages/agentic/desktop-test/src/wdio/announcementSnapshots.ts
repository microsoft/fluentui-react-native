import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import type { DesktopAnnouncementSnapshot, DesktopRenderer } from '@fluentui-react-native/desktop-driver';
import { resolveDesktopScreenReader } from '@fluentui-react-native/desktop-driver/authoring/screen-reader';

export type DesktopAnnouncementSnapshotOptions = {
  /** Set only if this renderer intentionally needs its own baseline. */
  renderer?: DesktopRenderer;
  specUrl: URL | string;
  name: string;
  /** Explicit review-only update for synthetic fixtures, never in CI. */
  update?: boolean;
};

/** Compares reader-reported text without exposing actual or expected phrases in test failure output. */
export function assertDesktopAnnouncementSnapshot(
  snapshot: DesktopAnnouncementSnapshot,
  options: DesktopAnnouncementSnapshotOptions,
): void {
  if (snapshot.mode !== 'ordered' || snapshot.complete !== true || snapshot.truncation !== null) {
    throw new Error('An announcement snapshot requires a complete ordered capture.');
  }
  const { endpoint } = snapshot;
  const { name, renderer, specUrl, update } = options;
  if (
    !['macos', 'windows', 'win32'].includes(endpoint) ||
    (renderer !== undefined && renderer !== 'paper' && renderer !== 'fabric') ||
    !/^[a-z0-9][a-z0-9-]{0,47}$/.test(name)
  ) {
    throw new TypeError('An announcement snapshot needs a valid endpoint, renderer, and lowercase case name.');
  }
  const { provider, profile, locale } = resolveDesktopScreenReader(
    { provider: snapshot.provider, profile: snapshot.profile, locale: snapshot.locale },
    endpoint,
  );
  const spec = fileURLToPath(specUrl);
  const filename = path.join(
    path.dirname(spec),
    '__snapshots__',
    'speech',
    endpoint,
    provider,
    `locale-${locale}`,
    `profile-${profile}`,
    ...(renderer === undefined ? [] : [renderer]),
    `${path.basename(spec)}.${name}.snap.json`,
  );
  if (update === true) {
    if (process.env.CI) throw new Error('Announcement snapshots cannot be updated in CI.');
    const staged = `${filename}.${randomUUID()}.tmp`;
    fs.mkdirSync(path.dirname(filename), { recursive: true });
    try {
      fs.writeFileSync(staged, `${JSON.stringify(snapshot.phrases, null, 2)}\n`, { flag: 'wx' });
      fs.renameSync(staged, filename);
    } finally {
      fs.rmSync(staged, { force: true });
    }
    return;
  }

  const expected = readBaseline(filename);
  const different = snapshot.phrases.findIndex((phrase, index) => phrase !== expected[index]);
  if (different !== -1 || snapshot.phrases.length !== expected.length) {
    throw new Error(`Announcement snapshot differs at phrase ${1 + (different === -1 ? snapshot.phrases.length : different)}.`);
  }
}

function readBaseline(filename: string): string[] {
  let value: unknown;
  try {
    value = JSON.parse(fs.readFileSync(filename, 'utf8'));
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      throw new Error('No announcement snapshot baseline exists for this endpoint, reader, and profile.');
    }
    throw new Error('The announcement snapshot baseline could not be read as JSON.');
  }
  if (!Array.isArray(value) || value.some((phrase) => typeof phrase !== 'string')) {
    throw new Error('An announcement snapshot baseline must contain only an array of phrases.');
  }
  return value;
}
