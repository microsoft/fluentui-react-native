export { defaultResolvedThemeAppearance } from '../theming/appearance';
export { defaultFlexTokens } from '../flex/defaults/defaultTokens';
export type {
  ContrastColorDiagnostic,
  ContrastColorToken,
  ContrastPairing,
  ContrastPairResult,
  ContrastTokenReference,
  ResolvedContrastPairResult,
  UnresolvableContrastPairResult,
} from './color-validation/types';
export { MODE_SURFACE, WCAG } from './color-validation/constants';
export { PAIRINGS } from './color-validation/pairings';
export { getContrastFailures, getUnresolvableContrastPairs, validateContrastPairs } from './color-validation/validation';
export { mockTheme } from './fixtures/mockTheme';
export { createFakeOfficeThemingModule, officePaletteFromThemeName } from './officeTheming';
export type { OfficeContrastProfile, OfficeFixtureOptions } from './officeTheming';
export type { OfficeFixturePalette } from './fixtures/office/officeFixture.types';
export { testOfficeToFlex, testOfficeToFluent } from './officeInterop';
export type { TestOfficeSetup, TestOfficeThemeOptions } from './officeInterop';
