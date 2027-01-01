export type {
  AliasColorTokens,
  Color,
  FabricWebPalette,
  Palette,
  PaletteBackgroundColors,
  PaletteTextColors,
  PartialPalette,
  ThemeColorDefinition,
} from '../fluent/types/Color.types';
export type {
  ShadowValue,
  ShadowToken,
  BaseShadowAliasTokens,
  ThemeShadowDefinition,
  PartialShadowDefinition,
} from '../fluent/types/Shadow.types';
export type { AppearanceOptions, PartialTheme, Spacing, Theme, ThemeOptions } from '../fluent/types/Theme.types';
export type {
  ColorTone,
  NormalizedThemeAppearance,
  ResolvedThemeAppearance,
  ThemeAppearanceOptions,
  ThemeAppearanceRequest,
  ThemeAppearanceSource,
  ThemeAppearanceSourceSnapshot,
  ThemeAppearanceStore,
  ThemeAppearanceState,
  ThemeColorScheme,
  ThemeContrast,
  ThemeInterfaceLevel,
} from '../types/appearance.types';
export {
  appearanceOptionFromResolved,
  appearanceOptionsFromLegacy,
  normalizeThemeAppearanceRequest,
  resolveThemeAppearance,
  themeAppearanceKey,
} from './appearance';
export { createThemeAppearanceSource } from './appearanceSource';
export type {
  FontDynamicTypeRamp,
  FontFamilies,
  FontFamily,
  FontFamilyValue,
  FontSize,
  FontSizeValuePoints,
  FontSizes,
  FontWeight,
  FontWeightValue,
  FontWeights,
  PartialTypography,
  TextStyling,
  Typography,
  Variant,
  VariantValue,
  Variants,
} from '../fluent/types/Typography.types';
export { ThemeContext } from './context';
export { useTheme } from '../fluent/useTheme';
export type { OfficePalette, OfficePaletteColors } from '../fluent/types/officePalette.types';
export { ThemeProvider } from './ThemeProvider';
export type { ThemeProviderProps } from './ThemeProvider';
export { useRootTheme } from './useRootTheme';
export type { RootThemeOptions } from './useRootTheme';
export { RootInputProvider } from './RootInputProvider';
export { useRootInputProps } from './useRootInputProps';
export type { RootInputViewProps } from './useRootInputProps';
export { SurfaceScope, useCardSurface, useCurrentSurface, useSurface } from './surface';
export type {
  CardSurface,
  ColorSurface,
  DiscreteSurface,
  FlexSurface,
  ResolvedSurface,
  ResolvedThemeSurfaces,
  SurfaceDefaults,
  SurfaceDefinition,
  SurfaceFlexTokenKeys,
  SurfaceOverrides,
  SurfacePair,
  SurfaceValue,
  ThemeSurface,
  ThemeSurfaces,
} from '../types/surface.types';
export { RootContext, useRootSettings } from './rootContext';
export { RootInputBoundary } from './RootInputBoundary';
export { useRootInputModality } from './useRootInputModality';
export type { InputModality, RootSettings } from './rootContext';
export { FlexThemeReference } from '../flex/flexThemeReference';
export type { FlexThemeInput, FlexThemeRecipe, FlexThemeReferenceOptions, LegacyThemeFallback } from '../flex/flexThemeReference';
export type { FlexThemeDescription } from '../flex/themeState.types';
export { flexColor, selectColorEntry } from '../flex/colors/flexColor';
export type { ColorSchemeSelector } from '../flex/colors/flexColor';
export { selectShadowEntry } from '../flex/flexShadow';
export type { FlexTokenDescription, PartialFlexTokens } from '../flex/tokens.types';
export { ThemeReference } from '../fluent/themeReference';
export type { OnThemeChange, ThemeRecipe, ThemeReferenceOptions, ThemeTransform } from '../fluent/themeReference';
export type { FlexThemeSource, LegacyThemeSource, ThemeSource, ThemeSourceBase, ThemeSourceFamily } from './themeSource';
export type { ThemePlugin, ToFlexAdapter, ToFluentAdapter } from './themePlugins';
export { getCurrentAppearance, isHighContrast, setIsHighContrast } from '../fluent/platformUtils';
