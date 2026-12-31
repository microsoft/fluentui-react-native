import type { OfficePaletteColors } from '../../../fluent/types/officePalette.types';
import type { OfficeFluentSVPaletteName } from '../../../interop/office/officePalettes';

/** Fixtures must be complete even when live hosts can omit newer swatches. */
export type OfficeFixturePalette = Readonly<Record<keyof OfficePaletteColors, string>>;
export type OfficeFixturePalettes = Readonly<Record<OfficeFluentSVPaletteName, OfficeFixturePalette>>;
