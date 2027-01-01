import { FlexThemeReference } from '../flex/flexThemeReference';
import { flexCoolTheme } from '../themes/flex/flexCoolTheme';
import { useThemeBoundary } from './context';
import type { ThemeProviderProps } from './ThemeProvider';

const defaultTheme = new FlexThemeReference({ base: flexCoolTheme });

export type RootThemeOptions = Partial<
  Pick<ThemeProviderProps, 'theme' | 'plugins' | 'appearance' | 'appearanceSource' | 'fallbackAppearance'>
>;

/** Resolve a scene's provider options before entering the new boundary. */
export function useRootTheme({
  theme,
  plugins,
  appearance,
  appearanceSource,
  fallbackAppearance,
}: RootThemeOptions = {}): ThemeProviderProps {
  const parent = useThemeBoundary();
  const inherited = theme === undefined ? parent : undefined;
  return {
    theme: theme ?? inherited?.source ?? defaultTheme,
    plugins,
    appearance: { ...inherited?.appearance.requested, ...appearance },
    appearanceSource: appearanceSource ?? inherited?.appearanceSource,
    fallbackAppearance: { ...inherited?.fallbackAppearance, ...fallbackAppearance },
  };
}
