import { fluentBrandAliasesFromOffice } from '@fluentui-react-native/design/interop';
import type { Theme, PartialTheme } from '@fluentui-react-native/design/theming';

export { fluentBrandAliasesFromOffice as getCurrentBrandAliasTokens };

export function createBrandedThemeWithAlias(themeName: string, theme: Theme): PartialTheme {
  if (themeName === 'HighContrast' || !theme.host.colors) {
    return {};
  }
  return { colors: fluentBrandAliasesFromOffice(themeName, theme.host.colors.AppPrimary) };
}
