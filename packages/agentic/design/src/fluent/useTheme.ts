import * as React from 'react';

import type { Theme } from './types/Theme.types';
import { useThemeBoundary } from '../theming/context';
import { ThemePluginContext } from '../theming/themePlugins';
import { getFlexSourceTokens, getThemeAppearanceCache } from '../theming/themeRuntime';

/**
 * Access the current legacy Fluent Theme. A Flex-authored source is converted
 * lazily through the registered flexToFluent plugin.
 */
export function useTheme(): Theme {
  const boundary = useThemeBoundary();
  const { flex: adapter } = React.useContext(ThemePluginContext);
  if (!boundary) {
    return undefined;
  }

  const {
    source,
    appearance: { resolved },
  } = boundary;
  if (source.kind === 'legacy') {
    return source.resolveTheme(resolved);
  }
  if (!adapter) {
    throw new Error(
      'useTheme requires flexToFluent from @fluentui-react-native/design/interop. Set plugins={[flexToFluent]} on ThemedRoot or ThemeProvider.',
    );
  }
  const cache = getThemeAppearanceCache(source, resolved, adapter);
  return (cache.legacyTheme ??= adapter.convert(getFlexSourceTokens(source, resolved), resolved, source.resolveLegacyFallback?.(resolved)));
}
