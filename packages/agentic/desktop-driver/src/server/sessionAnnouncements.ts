import { resolveDesktopScreenReader } from '../authoring/screenReader.js';
import { announcementModes, announcementUnavailableReasons } from '../host/announcements.js';
import type { DesktopAnnouncementCapture, DesktopAnnouncementIdentity } from '../host/announcements.js';
import type { ApplicationLease, DesktopTarget } from '../host/types.js';
import { withCommandTimeout } from '../protocol/timeouts.js';

export type SessionAnnouncements =
  | { available: true; identity: DesktopAnnouncementIdentity; capture: DesktopAnnouncementCapture }
  | { available: false; reason: string };

export async function prepareSessionAnnouncements(
  target: DesktopTarget,
  lease: ApplicationLease,
  allowed: boolean,
  signal?: AbortSignal,
): Promise<SessionAnnouncements | undefined> {
  if (!target.screenReader) return undefined;
  if (!allowed) return { available: false, reason: 'announcements-not-authorized' };
  if (!target.host.openAnnouncements) return { available: false, reason: 'announcements-unsupported' };
  const { provider, profile, locale } = resolveDesktopScreenReader(target.screenReader, target.endpoint);
  const reader = { provider, profile, locale };
  try {
    const result = await withCommandTimeout(
      (signal) => target.host.openAnnouncements!(lease, reader, signal),
      5000,
      'Probing screen reader announcement capture',
      { signal },
    );
    if (result.available === false && announcementUnavailableReasons.includes(result.reason)) {
      return { available: false, reason: result.reason };
    }
    if (
      result.available === true &&
      Array.isArray(result.capture.modes) &&
      result.capture.modes.length > 0 &&
      result.capture.modes.length === new Set(result.capture.modes).size &&
      result.capture.modes.every((mode) => announcementModes.includes(mode))
    ) {
      return { ...result, identity: { ...reader, endpoint: target.endpoint, maturity: provider === 'narrator' ? 'beta' : 'primary' } };
    }
  } catch {
    signal?.throwIfAborted();
  }
  return { available: false, reason: 'announcement-probe-failed' };
}
