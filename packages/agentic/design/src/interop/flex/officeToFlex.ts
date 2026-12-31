import type { FlexTokens } from '../../flex/tokens.types';
import type { OfficeToFlexAdapter } from '../../theming/themePlugins';
import type { OfficeThemeSnapshot } from '../../theming/themeSource';
import type { ResolvedThemeAppearance } from '../../types/appearance.types';
import { fluentThemeFromOfficeTheme } from '../fluent/fluentThemeFromOfficeTheme';
import { officeSurfaceDefaults } from '../office/officePalettes';
import { flexTokensFromFluentTheme } from './flexTokensFromFluentTheme';

/** Use the same Fluent projection as the Office legacy hook, not a second plugin lookup. */
export function flexTokensFromOfficeTheme(snapshot: OfficeThemeSnapshot, appearance: ResolvedThemeAppearance): FlexTokens {
  return flexTokensFromFluentTheme(fluentThemeFromOfficeTheme(snapshot, appearance), appearance);
}

export const officeToFlex = {
  input: 'office',
  from: 'office',
  to: 'flex',
  defaultSurfaces: officeSurfaceDefaults,
  convert: flexTokensFromOfficeTheme,
} as const satisfies OfficeToFlexAdapter;
