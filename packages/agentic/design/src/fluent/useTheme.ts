import * as React from 'react';

import type { Theme } from './types/Theme.types';
import { useThemeBoundary } from '../theming/context';
import { ThemePluginContext } from '../theming/themePlugins';
import { getFlexSourceTokens, getOfficeSnapshot, getThemeAppearanceCache } from '../theming/themeRuntime';

/**
 * Access the current Fluent Theme, converting a Flex or Office source only on demand.
 */
export function useTheme(): Theme {
  const boundary = useThemeBoundary();
  const plugins = React.useContext(ThemePluginContext);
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
  if (source.kind === 'office') {
    const adapter = plugins.officeToFluent;
    if (!adapter) {
      throw new Error('useTheme requires officeToFluent from @fluentui-react-native/design/interop for an Office source.');
    }
    const cache = getThemeAppearanceCache(source, resolved, adapter);
    return (cache.legacyTheme ??= adapter.convert(getOfficeSnapshot(source), resolved));
  }
  const adapter = plugins.flex;
  if (!adapter) {
    throw new Error(
      'useTheme requires flexToFluent from @fluentui-react-native/design/interop. Set plugins={[flexToFluent]} on ThemedRoot or ThemeProvider.',
    );
  }
  const cache = getThemeAppearanceCache(source, resolved, adapter);
  return (cache.legacyTheme ??= adapter.convert(getFlexSourceTokens(source, resolved), resolved, source.resolveLegacyFallback?.(resolved)));
}
