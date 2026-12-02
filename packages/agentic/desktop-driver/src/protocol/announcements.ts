import { z } from 'zod';

import { desktopScreenReaderProviders } from '../authoring/screenReader.js';
import {
  announcementLimits,
  announcementModes,
  announcementTruncationReasons,
  announcementUnavailableReasons,
} from '../host/announcements.js';

export const announcementModeSchema = z.enum(announcementModes);
export const announcementIdentityFields = {
  endpoint: z.enum(['macos', 'windows', 'win32']),
  provider: z.enum(desktopScreenReaderProviders),
  maturity: z.enum(['primary', 'beta']),
  locale: z.string().regex(/^[a-zA-Z0-9-]{2,35}$/),
  profile: z.string().regex(/^[a-z0-9][a-z0-9-]{0,47}$/),
};
const modes = z.array(announcementModeSchema).min(1).max(announcementModes.length);
export const announcementCapabilitySchema = z.strictObject({ ...announcementIdentityFields, modes });
export type AnnouncementCapability = z.output<typeof announcementCapabilitySchema>;
export const announcementSampleFields = {
  complete: z.boolean(),
  phrases: z.array(z.string().min(1).max(announcementLimits.bytes)).max(announcementLimits.entries),
  truncation: z.enum(announcementTruncationReasons).nullable(),
};

const unavailable = z.strictObject({ available: z.literal(false), reason: z.enum(announcementUnavailableReasons) });
export const announcementProbeSchema = z.union([z.strictObject({ available: z.literal(true), modes }), unavailable]);
export const announcementProviderMarkSchema = z.union([
  z.strictObject({
    available: z.literal(true),
    cursor: z
      .string()
      .min(1)
      .max(128)
      .regex(/^[A-Za-z0-9._:-]+$/),
  }),
  unavailable,
]);
export const announcementProviderReadSchema = z.union([
  z.strictObject({ available: z.literal(true), ...announcementSampleFields }),
  unavailable,
]);
