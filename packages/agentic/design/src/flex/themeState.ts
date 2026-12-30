import { Appearance } from 'react-native';

import { flexCoolTheme } from '../themes/flex/flexCoolTheme';
import { resolveFlexTokenDescription } from './colors/interactionPolicy';
import { resolveThemeAppearance } from '../theming/appearance';
import { getFlexSourceTokens, getThemeAppearanceCache } from '../theming/themeRuntime';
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
  const adapter = source.kind === 'legacy' ? getAdapter(source, plugins) : undefined;
  const cache = getThemeAppearanceCache(source, appearance, adapter);
  if (!cache.themeState) {
    cache.themeState = {
      isFluentFallback: source.kind === 'legacy',
      tokens:
        source.kind === 'flex' ? getFlexSourceTokens(source, appearance) : adapter!.convert(source.resolveTheme(appearance), appearance),
      appearance,
      highContrast: appearance.contrast === 'highContrast',
      themeStyles: {},
      componentTokens: source.resolveComponentTokens?.(appearance),
    };
  }
  return cache.themeState;
}
