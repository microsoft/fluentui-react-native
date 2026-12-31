import * as React from 'react';

import type { FlexTokens } from '../flex/tokens.types';
import type { PartialTheme, Theme } from '../fluent/types/Theme.types';
import type { NormalizedThemeAppearance } from '../types/appearance.types';
import type { SurfaceDefaults } from '../types/surface.types';
import type { OfficePaletteName } from '../interop/office/officePalettes';
import type { LegacyThemeSource, OfficeThemeSnapshot } from './themeSource';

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

export interface OfficeToFlexAdapter {
  readonly input: 'office';
  readonly from: 'office';
  readonly to: 'flex';
  readonly defaultSurfaces?: SurfaceDefaults<OfficePaletteName>;
  readonly convert: (snapshot: OfficeThemeSnapshot, appearance: Readonly<NormalizedThemeAppearance>) => FlexTokens;
}

export interface OfficeToFluentAdapter {
  readonly input: 'office';
  readonly from: 'office';
  readonly to: 'fluent';
  readonly convert: (snapshot: OfficeThemeSnapshot, appearance: Readonly<NormalizedThemeAppearance>) => Theme;
}

/** A pure conversion, invoked only when a hook requests a different model. */
export type ThemePlugin = ToFlexAdapter | ToFluentAdapter | OfficeToFlexAdapter | OfficeToFluentAdapter;

export interface ThemePlugins {
  flex?: ToFluentAdapter;
  fluent?: ToFlexAdapter;
  /** A legacy ThemeReference with Office family still supplies a finished Fluent Theme. */
  office?: ToFlexAdapter;
  officeToFlex?: OfficeToFlexAdapter;
  officeToFluent?: OfficeToFluentAdapter;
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
    function register<Key extends keyof ThemePlugins>(key: Key, plugin: ThemePlugins[Key]) {
      if (local[key]) {
        throw new Error(`Duplicate theme plugin for ${plugin.from} to ${plugin.to}.`);
      }
      local[key] = plugin;
    }
    for (const plugin of plugins) {
      if ('input' in plugin) {
        if (plugin.to === 'flex') {
          register('officeToFlex', plugin);
        } else {
          register('officeToFluent', plugin);
        }
      } else if (plugin.to === 'flex') {
        register(plugin.from, plugin);
      } else {
        register('flex', plugin);
      }
    }
    return { ...parent, ...local };
  }, [parent, plugins]);
}
