export type { FontSize, FontWeight } from './tokens/textAttributes';
export { fontSize, fontWeight } from './tokens/textAttributes';
export type {
  ColorEntry,
  ColorTuple,
  FlexColorDescription,
  FlexColorInput,
  FlexEasing,
  FlexShadow,
  FlexShadowEntry,
  FlexShadowLayer,
  FlexTokenDescription,
  FlexTokens,
  InteractiveColor,
  InteractiveColorOptions,
  InteractiveColorType,
  PartialSemanticColors,
  SemanticBorderRadii,
  SemanticColorDescriptions,
  SemanticColorName,
  SemanticColors,
  SemanticColorTokenValues,
  SemanticFontFamilies,
  SemanticFontSizes,
  SemanticFontWeights,
  SemanticLineHeights,
  SemanticMotion,
  SemanticShadowEntries,
  SemanticShadows,
  SemanticSpacing,
  SemanticStrokeWidths,
  SemanticTokens,
  UnsupportedFlexTokens,
} from './flex/tokens.types';
export { INTERACTIVE_COLOR_TOKENS, isInteractiveColorToken, isInverseInteractionToken } from './flex/colors/interactiveTokens';
export { flexColor, selectColorEntry } from './flex/colors/flexColor';
export type { ColorSchemeSelector } from './flex/colors/flexColor';
export { selectShadowEntry } from './flex/flexShadow';
export type { InteractiveColorToken } from './flex/colors/interactiveTokens';
export {
  createThemeAppearanceSource,
  FlexThemeReference,
  normalizeThemeAppearanceRequest,
  resolveThemeAppearance,
  RootContext,
  RootInputBoundary,
  ThemedRoot,
  ThemeProvider,
  useRootSettings,
  useRootInputModality,
} from './theming/modern';
export type {
  ColorTone,
  FlexThemeDescription,
  FlexThemeInput,
  FlexThemeRecipe,
  FlexThemeReferenceOptions,
  FlexThemeSource,
  InputModality,
  LegacyThemeFallback,
  LegacyThemeSource,
  NormalizedThemeAppearance,
  OfficeThemeSnapshot,
  OfficeThemeSource,
  OfficeToFlexAdapter,
  OfficeToFluentAdapter,
  PartialFlexTokens,
  ResolvedThemeAppearance,
  RootSettings,
  ThemeAppearanceOptions,
  ThemeAppearanceRequest,
  ThemeAppearanceSource,
  ThemeAppearanceSourceSnapshot,
  ThemeAppearanceStore,
  ThemeAppearanceState,
  ThemeColorScheme,
  ThemeContrast,
  ThemeInterfaceLevel,
  ThemePlugin,
  ThemedRootProps,
  ThemeProviderProps,
  ThemeSource,
  ThemeSourceBase,
  ThemeSourceFamily,
  ToFlexAdapter,
  ToFluentAdapter,
} from './theming/modern';
export type { ThemeStyleSheet } from './flex/useThemeState';
export type { SurfaceDefaults, SurfaceOverrides, SurfacePair, ThemeSurface } from './types/surface.types';
export type { ThemeState } from './flex/themeState.types';
export type { ComponentTokenContext, ComponentTokenLayer, ComponentTokenRegistry } from './styling/componentTokens.types';
export { themedStyleSheetFactory, useThemeAppearance, useThemeState } from './flex/useThemeState';
