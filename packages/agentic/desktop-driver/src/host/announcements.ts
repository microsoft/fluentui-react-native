import type { DesktopScreenReaderProfile } from '../authoring/screenReader.js';
import type { DesktopEndpoint } from '../protocol/types.js';

export const announcementModes = ['latest', 'ordered'] as const;
export type AnnouncementMode = (typeof announcementModes)[number];

export const announcementUnavailableReasons = [
  'announcements-unsupported',
  'screen-reader-not-running',
  'screen-reader-permission',
  'screen-reader-busy',
  'screen-reader-context-lost',
  'screen-reader-profile-mismatch',
  'announcement-mark-expired',
] as const;
export type AnnouncementUnavailable = { available: false; reason: (typeof announcementUnavailableReasons)[number] };

export const announcementTruncationReasons = ['sampled', 'overflow', 'gap', 'deadline'] as const;
export type AnnouncementReadBudget = { maxEntries: number; maxBytes: number; waitMs: number };
export const announcementLimits = { entries: 32, bytes: 8192, waitMs: 4000, markAgeMs: 15_000 } as const;

export type AnnouncementSample = {
  phrases: string[];
  complete: boolean;
  truncation: (typeof announcementTruncationReasons)[number] | null;
};

/** A session-scoped, passive read of reader-reported text, never an input or settings operation. */
export interface DesktopAnnouncementCapture {
  readonly modes: readonly AnnouncementMode[];
  mark(
    windowId: string,
    mode: AnnouncementMode,
    signal: AbortSignal,
  ): Promise<{ available: true; cursor: string } | AnnouncementUnavailable>;
  read(
    windowId: string,
    cursor: string,
    mode: AnnouncementMode,
    budget: AnnouncementReadBudget,
    signal: AbortSignal,
  ): Promise<({ available: true } & AnnouncementSample) | AnnouncementUnavailable>;
  /** Idempotent. Retires only this session's capture and settles before the application lease is released. */
  close(signal: AbortSignal): Promise<void>;
}

export type OpenDesktopAnnouncements = { available: true; capture: DesktopAnnouncementCapture } | AnnouncementUnavailable;

export type DesktopAnnouncementIdentity = DesktopScreenReaderProfile & { endpoint: DesktopEndpoint; maturity: 'primary' | 'beta' };
export type DesktopAnnouncementMark = DesktopAnnouncementIdentity & {
  mode: AnnouncementMode;
  mark: string;
  complete: true;
  truncation: null;
};
export type DesktopAnnouncementSnapshot = DesktopAnnouncementIdentity & AnnouncementSample & { mode: AnnouncementMode };
