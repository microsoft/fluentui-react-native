import { themeAppearanceKey } from './appearance';
import type { FlexTokens } from '../flex/tokens.types';
import type { ResolvedThemeAppearance } from '../types/appearance.types';
import type { ThemeState } from '../flex/themeState.types';
import type { Theme } from '../fluent/types/Theme.types';
import type { ThemePlugin } from './themePlugins';
import type { FlexThemeSource, OfficeThemeSnapshot, OfficeThemeSource, ThemeSource } from './themeSource';

export function getOfficeSnapshot(source: OfficeThemeSource): OfficeThemeSnapshot {
  const snapshot = source.snapshot;
  if (!snapshot) {
    throw new Error('The Office host no longer provides the selected palette.');
  }
  return snapshot;
}

/**
 * Values derived from one source revision and one resolved appearance.
 */
export type ThemeAppearanceCache = {
  flexTokens?: FlexTokens;
  themeState?: ThemeState;
  legacyTheme?: Theme;
};

type AppearanceEntry = ThemeAppearanceCache & { byPlugin?: WeakMap<ThemePlugin, ThemeAppearanceCache> };

type SourceCache = {
  revision: number;
  byAppearance: Map<string, AppearanceEntry>;
};

const sourceCaches = new WeakMap<ThemeSource, SourceCache>();

/**
 * Return the revision-scoped cache for one source and appearance. A source
 * revision change replaces every entry for that source.
 */
export function getThemeAppearanceCache(
  source: ThemeSource,
  appearance: ResolvedThemeAppearance,
  plugin?: ThemePlugin,
): ThemeAppearanceCache {
  let sourceCache = sourceCaches.get(source);
  if (!sourceCache || sourceCache.revision !== source.revision) {
    sourceCache = { revision: source.revision, byAppearance: new Map() };
    sourceCaches.set(source, sourceCache);
  }

  const key = themeAppearanceKey(appearance);
  let appearanceCache = sourceCache.byAppearance.get(key);
  if (!appearanceCache) {
    appearanceCache = {};
    sourceCache.byAppearance.set(key, appearanceCache);
  }
  if (!plugin) {
    return appearanceCache;
  }
  // Roots can share an authored source but use different conversions for it.
  const byPlugin = (appearanceCache.byPlugin ??= new WeakMap<ThemePlugin, ThemeAppearanceCache>());
  let converted = byPlugin.get(plugin);
  if (!converted) {
    converted = {};
    byPlugin.set(plugin, converted);
  }
  return converted;
}

/**
 * Resolve Flex tokens from a Flex-authored source. This shared helper never
 * reaches the legacy forward adapter, so legacy-only graphs stay free of it.
 */
export function getFlexSourceTokens(source: FlexThemeSource, appearance: ResolvedThemeAppearance): FlexTokens {
  const cache = getThemeAppearanceCache(source, appearance);
  if (!cache.flexTokens) {
    cache.flexTokens = source.resolveFlexTokens(appearance);
  }
  return cache.flexTokens;
}
