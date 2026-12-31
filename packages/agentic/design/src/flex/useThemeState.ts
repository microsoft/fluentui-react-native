import * as React from 'react';
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';

import { resolveThemeAppearance } from '../theming/appearance';
import { useThemeBoundary } from '../theming/context';
import { ThemePluginContext } from '../theming/themePlugins';
import { getDefaultThemeState, getThemeState } from './themeState';
import type { ThemeAppearanceState } from '../types/appearance.types';
import type { ThemeState } from './themeState.types';

export type ThemeStyleSheet = Record<string, ViewStyle | TextStyle | ImageStyle>;

/**
 * Access the current theme state. Fluent and raw Office sources need their corresponding to-Flex adapters.
 * Consumers sharing a source, revision, resolved appearance and adapter share one state and style registry.
 *
 * @returns The current theme state, including flex tokens, high contrast mode status, and shared theme style sheets.
 */
export function useThemeState(): ThemeState {
  const boundary = useThemeBoundary();
  const plugins = React.useContext(ThemePluginContext);
  return boundary ? getThemeState(boundary.source, boundary.appearance.resolved, plugins) : getDefaultThemeState();
}

/**
 * Access both the requested appearance and its concrete resolution.
 */
export function useThemeAppearance(): Readonly<ThemeAppearanceState> {
  const boundary = useThemeBoundary();
  return boundary?.appearance ?? resolveThemeAppearance(undefined, getDefaultThemeState().appearance);
}

/**
 * Creates a themed style sheet factory for a component. This provides a function which will return a style sheet from
 * the theme state and ensure it is only created once per instance of the ThemeState object.
 *
 * @param symbolName A unique name for the component, used to create a symbol key.
 * @param factory A function that creates the theme style sheet for the component.
 * @returns A function that retrieves the cached theme style sheet for the component, creating it if necessary.
 */
export function themedStyleSheetFactory<TStyles extends ThemeStyleSheet>(
  symbolName: string,
  factory: (themeState: ThemeState) => TStyles,
): (themeState: ThemeState) => TStyles {
  // key should be unique per component, stored with the closure so that the same key is used for every instance of the component
  const key = Symbol(symbolName);
  return (themeState: ThemeState) => {
    const cachedStyles = themeState.themeStyles[key] as TStyles | undefined;
    if (cachedStyles) {
      return cachedStyles;
    }

    const styles = factory(themeState);
    themeState.themeStyles[key] = styles;
    return styles;
  };
}
