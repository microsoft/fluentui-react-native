import { randomUUID } from 'node:crypto';

import { z } from 'zod';

import { announcementLimits } from '../host/announcements.js';
import type { AnnouncementMode, AnnouncementReadBudget, AnnouncementSample, DesktopAnnouncementCapture } from '../host/announcements.js';
import {
  announcementIdentityFields,
  announcementModeSchema,
  announcementProviderMarkSchema,
  announcementProviderReadSchema,
  announcementSampleFields,
} from '../protocol/announcements.js';
import { operationError } from './envelope.js';
import type { OperationRuntime } from './runtime.js';
import { registerOperation } from './runtime.js';

const markSchema = z.uuid();

const identityFields = {
  ...announcementIdentityFields,
  mode: announcementModeSchema,
};

const input = z.discriminatedUnion('action', [
  z.strictObject({ action: z.literal('mark'), mode: announcementModeSchema }),
  z.strictObject({
    action: z.literal('read'),
    mark: markSchema,
    maxBytes: z.int().min(1).max(announcementLimits.bytes).default(announcementLimits.bytes),
    maxEntries: z.int().min(1).max(announcementLimits.entries).default(announcementLimits.entries),
    waitMs: z.int().min(0).max(announcementLimits.waitMs).default(1500),
  }),
]);

export type IssuedAnnouncementMark = {
  id: string;
  cursor: string;
  mode: AnnouncementMode;
  windowId: string;
  generation: number;
  expiresAt: number;
};

export const announcementsOperation = registerOperation({
  name: 'announcements',
  effect: 'read',
  summary: 'Mark or read bounded text reported by the selected screen reader.',
  availability: ({ announcements }) => announcements ?? { available: false, reason: 'announcements-unsupported' },
  input,
  output: z.union([
    z.strictObject({ ...identityFields, mark: markSchema, complete: z.literal(true), truncation: z.null() }),
    z.strictObject({ ...identityFields, ...announcementSampleFields }),
  ]),
  async run(request, runtime) {
    const source = runtime.announcementCapture;
    const windowId = runtime.currentWindowId();
    if (!source || !windowId) throw unavailable('announcements-unsupported');
    if (runtime.quarantined()) throw unavailable('screen-reader-context-lost');
    const { state } = runtime;
    if (request.action === 'mark') {
      if (!source.capture.modes.includes(request.mode)) throw unavailable('announcement-mode-unsupported');
      state.announcementMark = undefined;
      const expiresAt = performance.now() + announcementLimits.markAgeMs;
      const result = announcementProviderMarkSchema.safeParse(
        await captureCommand(runtime, source.capture, (signal) => source.capture.mark(windowId, request.mode, signal)),
      );
      if (!result.success) throw invalidProviderResult();
      if (result.data.available === false) throw unavailable(result.data.reason);
      const mark: IssuedAnnouncementMark = {
        id: randomUUID(),
        cursor: result.data.cursor,
        mode: request.mode,
        windowId,
        generation: runtime.previewGeneration(),
        expiresAt,
      };
      state.announcementMark = mark;
      return { ...source.identity, mode: mark.mode, mark: mark.id, complete: true as const, truncation: null };
    }

    const mark = state.announcementMark;
    if (
      !mark ||
      mark.id !== request.mark ||
      mark.expiresAt <= performance.now() ||
      mark.windowId !== windowId ||
      mark.generation !== runtime.previewGeneration()
    ) {
      throw unavailable('announcement-mark-expired');
    }
    state.announcementMark = undefined;
    const { maxEntries, maxBytes, waitMs } = request;
    const budget = { maxEntries, maxBytes, waitMs };
    const result = announcementProviderReadSchema.safeParse(
      await captureCommand(runtime, source.capture, (signal) => source.capture.read(windowId, mark.cursor, mark.mode, budget, signal)),
    );
    if (!result.success) throw invalidProviderResult();
    if (result.data.available === false) throw unavailable(result.data.reason);
    const { phrases, complete, truncation } = result.data;
    validateSample({ phrases, complete, truncation }, mark.mode, budget);
    return { ...source.identity, mode: mark.mode, phrases, complete, truncation };
  },
  summarize: () => ({}),
});

function unavailable(reason: string) {
  return operationError('unsupported operation', reason, 'The requested announcement capture is unavailable.');
}

function invalidProviderResult() {
  return operationError('unknown error', 'invalid-announcement-result', 'The screen reader provider returned an invalid result.');
}

async function captureCommand<T>(
  runtime: OperationRuntime,
  capture: DesktopAnnouncementCapture,
  run: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
  try {
    return await runtime.command('Capturing screen reader announcements', run);
  } catch {
    // A cancelled command can settle after the helper acquired the desktop, without returning its cursor.
    try {
      await runtime.cleanup('Closing screen reader capture', (signal) => capture.close(signal));
    } catch {
      throw operationError('unknown error', 'announcement-cleanup-failed', 'Screen reader capture cleanup did not settle.');
    }
    if (runtime.signal.aborted) {
      throw operationError('unknown error', 'cancelled', 'The screen reader capture was cancelled.');
    }
    throw operationError('unknown error', 'announcement-capture-failed', 'The screen reader capture did not settle successfully.');
  }
}

function validateSample(sample: AnnouncementSample, mode: AnnouncementMode, budget: AnnouncementReadBudget): void {
  if (
    sample.phrases.length > budget.maxEntries ||
    sample.phrases.reduce((count, phrase) => count + Buffer.byteLength(phrase, 'utf8'), 0) > budget.maxBytes ||
    sample.complete !== (sample.truncation === null) ||
    (mode === 'latest' && (sample.complete || sample.phrases.length > 1)) ||
    (mode === 'ordered' && sample.truncation === 'sampled')
  ) {
    throw invalidProviderResult();
  }
}
