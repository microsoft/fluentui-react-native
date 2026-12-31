export { createOfficeTheme } from './createOfficeTheme';
export { createPartialOfficeTheme } from './createPartialOfficeTheme';
export { fallbackGetPalette, fallbackOfficeModule, getThemingModule } from './NativeModule/index';
export type {
  CxxException,
  IEventEmitter,
  NativeColorNames,
  NativeColorRamps,
  OfficeThemingModule,
  PlatformDefaultsChangedArgs,
  PlatformDefaultsChangedCallback,
} from './NativeModule/index';
/** @deprecated Use fluentPaletteFromOfficePalette from @fluentui-react-native/design/interop. */
export { fluentPaletteFromOfficePalette as paletteFromOfficeColors } from '@fluentui-react-native/design/interop';
export { createOfficeColorAliasTokens as createOfficeAliasTokens } from './createOfficeAliasTokens';
export { createFontAliasTokens } from './createFontAliasTokens';
export { createBrandedThemeWithAlias, getCurrentBrandAliasTokens } from './createBrandedThemeWithAlias';
export { win32Typography } from './getThemeTypography';
