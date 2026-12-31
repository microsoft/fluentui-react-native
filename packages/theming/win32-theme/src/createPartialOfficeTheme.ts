import { partialFluentThemeFromOfficePalette } from '@fluentui-react-native/design/interop';
import type { OfficePalette, PartialTheme } from '@fluentui-react-native/design/theming';

import type { OfficeThemingModule } from './NativeModule/officeThemingModule';

/** @deprecated Use partialFluentThemeFromOfficePalette from @fluentui-react-native/design/interop with module.getConstants(). */
export function createPartialOfficeTheme(module: OfficeThemingModule, themeName?: string, palette?: OfficePalette): PartialTheme {
  return partialFluentThemeFromOfficePalette(palette, module.getConstants(), themeName);
}
