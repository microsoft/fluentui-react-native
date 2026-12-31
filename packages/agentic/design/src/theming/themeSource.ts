import type { FlexTokens } from '../flex/tokens.types';
import type { ResolvedThemeAppearance, ThemeAppearanceOptions, ThemeAppearanceSource } from '../types/appearance.types';
import type { PartialTheme, Theme } from '../fluent/types/Theme.types';
import type { ComponentTokenLayer } from '../styling/componentTokens.types';
import type { ResolvedThemeSurfaces } from '../types/surface.types';

export type OnThemeChange = () => void;

/** Theme origin, independent of its runtime representation and appearance. */
export type ThemeSourceFamily = 'flex' | 'fluent' | 'office';

export interface ThemeSourceBase {
  readonly revision: number;
  readonly appearanceOptions?: ThemeAppearanceOptions;
  readonly fallbackAppearance?: Partial<ResolvedThemeAppearance>;
  readonly appearanceSource?: ThemeAppearanceSource;
  resolveComponentTokens?(appearance: ResolvedThemeAppearance): readonly ComponentTokenLayer[];
  addOnThemeChanged(listener: OnThemeChange): void;
  removeOnThemeChanged(listener: OnThemeChange): void;
}

export interface LegacyThemeSource extends ThemeSourceBase {
  readonly kind: 'legacy';
  readonly family?: Exclude<ThemeSourceFamily, 'flex'>;
  resolveTheme(appearance: ResolvedThemeAppearance): Theme;
}

export interface FlexThemeSource extends ThemeSourceBase {
  readonly kind: 'flex';
  readonly family?: 'flex';
  resolveFlexTokens(appearance: ResolvedThemeAppearance): FlexTokens;
  resolveSurfaces?(): ResolvedThemeSurfaces;
  resolveLegacyFallback?(appearance: ResolvedThemeAppearance): Theme | PartialTheme | undefined;
}

export type ThemeSource = LegacyThemeSource | FlexThemeSource;

export function isThemeSource(value: unknown): value is ThemeSource {
  return (
    typeof value === 'object' &&
    value !== null &&
    ((value as { kind?: unknown }).kind === 'legacy' || (value as { kind?: unknown }).kind === 'flex')
  );
}

const rawThemeSources = new WeakMap<Theme, LegacyThemeSource>();

export function legacyThemeSourceFromTheme(theme: Theme): LegacyThemeSource {
  let source = rawThemeSources.get(theme);
  if (!source) {
    source = {
      kind: 'legacy',
      family: 'fluent',
      revision: 0,
      appearanceOptions: undefined,
      fallbackAppearance: undefined,
      appearanceSource: undefined,
      resolveTheme: () => theme,
      addOnThemeChanged: () => undefined,
      removeOnThemeChanged: () => undefined,
    };
    rawThemeSources.set(theme, source);
  }
  return source;
}
