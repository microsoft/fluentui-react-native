export { fluentToFlex } from './flex/fluentToFlex';
export { flexTokensFromOfficeTheme, officeToFlex } from './flex/officeToFlex';
export { flexTokensFromFluentTheme } from './flex/flexTokensFromFluentTheme';
/** @deprecated Use flexTokensFromFluentTheme. */
export { flexTokensFromFluentTheme as flexTokensFromTheme } from './flex/flexTokensFromFluentTheme';

export { flexToFluent } from './fluent/flexToFluent';
export { fluentThemeFromOfficeTheme, officeToFluent } from './fluent/fluentThemeFromOfficeTheme';
export { fluentBrandAliasesFromOffice } from './fluent/fluentBrandAliasesFromOffice';
export { fluentTypographyFromOffice } from './fluent/fluentTypographyFromOffice';
export { fluentThemeFromFlexTokens } from './fluent/fluentThemeFromFlexTokens';
export type { FlatFlexTokens, FluentThemeFromFlexTokensOptions } from './fluent/fluentThemeFromFlexTokens';
export { fluentPaletteFromOfficePalette } from './fluent/fluentPaletteFromOfficePalette';
export { fluentAliasesFromOfficePalette } from './fluent/fluentAliasesFromOfficePalette';
export { partialFluentThemeFromOfficePalette } from './fluent/partialFluentThemeFromOfficePalette';
export type { OfficeThemeConstants } from './fluent/partialFluentThemeFromOfficePalette';
export { tryCreateOfficeThemeSource } from './office/officeThemeSource';
export type { OfficeThemeSourceOptions } from './office/officeThemeSource';

export {
  applyOfficePaletteOverrides,
  officeFluentSVPaletteNames,
  officePaletteNameFromSurface,
  officePaletteNames,
  officeSurfaceDefaults,
  officeThemeNames,
  resolveOfficePaletteRequest,
} from './office/officePalettes';
export type {
  OfficeColorOverrides,
  OfficeFluentSVPaletteName,
  OfficePaletteName,
  OfficePaletteRequest,
  OfficePaletteSelection,
  OfficeSurfaceBinding,
  OfficeSurfaceOptions,
  OfficeSurfaceOverrides,
  OfficeThemeName,
} from './office/officePalettes';
