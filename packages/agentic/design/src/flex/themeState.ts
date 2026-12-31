import { Appearance } from 'react-native';

import { flexCoolTheme } from '../themes/flex/flexCoolTheme';
import { resolveFlexTokenDescription } from './colors/interactionPolicy';
import { resolveThemeAppearance } from '../theming/appearance';
import { getFlexSourceTokens, getOfficeSnapshot, getThemeAppearanceCache } from '../theming/themeRuntime';
import type { LegacyThemeSource, ThemeSource } from '../theming/themeSource';
import type { ThemePlugins, ToFlexAdapter } from '../theming/themePlugins';
import type { NormalizedThemeAppearance } from '../types/appearance.types';
import type { ThemeState } from './themeState.types';

export const getDefaultThemeState = (() => {
  let state: ThemeState | undefined;
  return (): ThemeState => {
    if (!state) {
      const { resolved: appearance } = resolveThemeAppearance(undefined, { colorScheme: Appearance.getColorScheme() });
      state = {
        tokens: resolveFlexTokenDescription(flexCoolTheme.tokens, appearance),
        appearance,
        highContrast: false,
        themeStyles: {},
      };
    }
    return state;
  };
})();

function getAdapter(source: LegacyThemeSource, plugins: Readonly<ThemePlugins>): ToFlexAdapter {
  const adapter = plugins[source.family ?? 'fluent'] ?? plugins.fluent;
  if (!adapter) {
    throw new Error(
      'useThemeState requires fluentToFlex from @fluentui-react-native/design/interop. Set plugins={[fluentToFlex]} on ThemedRoot or ThemeProvider.',
    );
  }
  return adapter;
}

/**
 * Return the shared theme state for one source revision and resolved
 * appearance. Every new state owns a fresh style registry.
 */
export function getThemeState(
  source: ThemeSource,
  appearance: Readonly<NormalizedThemeAppearance>,
  plugins: Readonly<ThemePlugins> = {},
): ThemeState {
  const legacy = source.kind === 'legacy' ? getAdapter(source, plugins) : undefined;
  const office = source.kind === 'office' ? plugins.officeToFlex : undefined;
  if (source.kind === 'office' && !office) {
    throw new Error('useThemeState requires officeToFlex from @fluentui-react-native/design/interop for an Office source.');
  }
  const cache = getThemeAppearanceCache(source, appearance, office ?? legacy);
  if (cache.themeState) {
    return cache.themeState;
  }
  const tokens =
    source.kind === 'office'
      ? office!.convert(getOfficeSnapshot(source), appearance)
      : source.kind === 'legacy'
        ? legacy!.convert(source.resolveTheme(appearance), appearance)
        : getFlexSourceTokens(source, appearance);
  cache.themeState = {
    isFluentFallback: source.kind !== 'flex',
    tokens,
    appearance,
    highContrast: appearance.contrast === 'highContrast',
    themeStyles: {},
    componentTokens: source.resolveComponentTokens?.(appearance),
  };
  return cache.themeState;
}
