import type { ColorValue } from 'react-native';

import type { OfficePaletteColors } from '../../fluent/types/officePalette.types';
import type { PartialTheme } from '../../fluent/types/Theme.types';
import type { Typography } from '../../fluent/types/Typography.types';
import { fluentPaletteFromOfficePalette } from './fluentPaletteFromOfficePalette';

/** A snapshot of the Office constants needed to project a region, without a native module dependency. */
export interface OfficeThemeConstants<Ramp extends string = string> {
  readonly fluentTypography: Typography;
  readonly ramps: Readonly<Record<NoInfer<Ramp>, readonly ColorValue[]>>;
  readonly rampNames: Readonly<Record<Ramp, readonly string[]>>;
}

/** Build the legacy palette and host metadata before applying brand and regional alias overrides. */
export function partialFluentThemeFromOfficePalette<Ramp extends string>(
  palette: OfficePaletteColors | undefined,
  { fluentTypography, ramps, rampNames }: OfficeThemeConstants<Ramp>,
  themeName?: string,
): PartialTheme {
  const colors: Record<string, ColorValue> = {};
  for (const ramp of Object.keys(ramps) as Ramp[]) {
    rampNames[ramp].forEach((name, index) => {
      colors[name] = ramps[ramp][index];
    });
  }

  return {
    colors: { ...(palette && fluentPaletteFromOfficePalette(palette)) },
    typography: fluentTypography,
    host: { palette: palette ?? {}, colors },
    ...(themeName && { name: themeName }),
  };
}
