import * as React from 'react';

import type { FlexTokens } from '../flex/tokens.types';
import type { PartialTheme, Theme } from '../fluent/types/Theme.types';
import type { NormalizedThemeAppearance } from '../types/appearance.types';
import type { SurfaceDefaults } from '../types/surface.types';
import type { LegacyThemeSource } from './themeSource';

export interface ToFlexAdapter<Binding = unknown> {
  readonly from: NonNullable<LegacyThemeSource['family']>;
  readonly to: 'flex';
  readonly defaultSurfaces?: SurfaceDefaults<Binding>;
  readonly convert: (theme: Theme, appearance: Readonly<NormalizedThemeAppearance>) => FlexTokens;
}

export interface ToFluentAdapter {
  readonly from: 'flex';
  readonly to: 'fluent';
  readonly convert: (tokens: FlexTokens, appearance: Readonly<NormalizedThemeAppearance>, fallback?: Theme | PartialTheme) => Theme;
}

/** A pure conversion, invoked only when a hook requests the other model. */
export type ThemePlugin = ToFlexAdapter | ToFluentAdapter;

// Each family has exactly one cross-model destination.
export interface ThemePlugins {
  flex?: ToFluentAdapter;
  fluent?: ToFlexAdapter;
  office?: ToFlexAdapter;
}

const emptyPlugins: ThemePlugins = {};
export const ThemePluginContext = React.createContext<Readonly<ThemePlugins>>(emptyPlugins);

export function useThemePlugins(plugins?: readonly ThemePlugin[]): Readonly<ThemePlugins> {
  const parent = React.useContext(ThemePluginContext);
  return React.useMemo(() => {
    if (!plugins) {
      return parent;
    }
    if (!plugins.length) {
      return emptyPlugins;
    }
    const local: ThemePlugins = {};
    for (const plugin of plugins) {
      if (local[plugin.from]) {
        throw new Error(`Duplicate theme plugin for ${plugin.from} to ${plugin.to}.`);
      }
      if (plugin.to === 'flex') {
        local[plugin.from] = plugin;
      } else {
        local.flex = plugin;
      }
    }
    return { ...parent, ...local };
  }, [parent, plugins]);
}
