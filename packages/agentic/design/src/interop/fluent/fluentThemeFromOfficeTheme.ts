import {
  darkAliasColors,
  darkShadows,
  darkElevatedAliasColors,
  darkElevatedShadows,
  fontAliasTokens,
  hcDarkShadows,
  lightAliasColors,
  lightShadows,
} from '../../fluent/defaults/fluentTokens.generated.office';
import { mergeTheme } from '../../fluent/mergeTheme';
import type { AliasColorTokens } from '../../fluent/types/Color.types';
import type { Theme } from '../../fluent/types/Theme.types';
import { createFluentTheme } from '../../themes/fluent/createFluentTheme';
import { appearanceOptionFromResolved } from '../../theming/appearance';
import type { OfficeToFluentAdapter } from '../../theming/themePlugins';
import type { OfficeThemeSnapshot } from '../../theming/themeSource';
import type { ResolvedThemeAppearance } from '../../types/appearance.types';
import { requireNativeOfficeSnapshot } from '../office/officeThemeSource';
import { officeContrastColors } from '../office/nativeOfficeModule';
import { fluentAliasesFromOfficePalette } from './fluentAliasesFromOfficePalette';
import { fluentBrandAliasesFromOffice } from './fluentBrandAliasesFromOffice';
import { fluentTypographyFromOffice } from './fluentTypographyFromOffice';
import { inheritedOfficeAliases, unsetOfficeAliases } from './officeBrands.generated';
import { partialFluentThemeFromOfficePalette } from './partialFluentThemeFromOfficePalette';

export function projectOfficeTheme(
  snapshot: OfficeThemeSnapshot,
  appearance: ResolvedThemeAppearance,
  contrastColors: Required<AliasColorTokens> | undefined = officeContrastColors,
): Theme {
  const { palette, constants, themeName } = snapshot;
  const hc = appearance.contrast === 'highContrast';
  if (hc && !contrastColors) {
    throw new Error('Office high contrast requires system colors or a fixed contrast profile.');
  }
  const dark = appearance.colorScheme === 'dark';
  const hostAppearance = appearanceOptionFromResolved(appearance);
  const base = createFluentTheme(
    hostAppearance,
    hc ? contrastColors : dark ? darkAliasColors : lightAliasColors,
    hc ? hcDarkShadows : dark ? darkShadows : lightShadows,
    fontAliasTokens,
  );
  const partial = partialFluentThemeFromOfficePalette(palette, constants, themeName);
  const theme = mergeTheme(base, partial);
  const aliases: AliasColorTokens = {
    ...(hc
      ? contrastColors
      : themeName === 'DarkGray'
        ? darkElevatedAliasColors
        : themeName === 'Black'
          ? darkAliasColors
          : lightAliasColors),
  };
  for (const key of inheritedOfficeAliases) {
    delete aliases[key];
  }
  for (const key of unsetOfficeAliases) {
    aliases[key] = undefined;
  }
  const shadows = themeName === 'DarkGray' ? darkElevatedShadows : themeName === 'Black' ? darkShadows : lightShadows;
  return mergeTheme(theme, {
    colors: hc
      ? { ...aliases }
      : {
          ...aliases,
          ...fluentBrandAliasesFromOffice(themeName, theme.host.colors?.AppPrimary),
          ...fluentAliasesFromOfficePalette(palette, false),
        },
    shadows: { ...(hc ? hcDarkShadows : shadows) },
    typography: fluentTypographyFromOffice(),
    host: { appearance: hostAppearance },
  });
}

/** Project a validated snapshot from tryCreateOfficeThemeSource, without reading the host again. */
export function fluentThemeFromOfficeTheme(snapshot: OfficeThemeSnapshot, appearance: ResolvedThemeAppearance): Theme {
  requireNativeOfficeSnapshot(snapshot);
  return projectOfficeTheme(snapshot, appearance);
}

export const officeToFluent = {
  input: 'office',
  from: 'office',
  to: 'fluent',
  convert: fluentThemeFromOfficeTheme,
} as const satisfies OfficeToFluentAdapter;
