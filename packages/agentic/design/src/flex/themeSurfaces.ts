import type { ResolvedThemeSurfaces, ThemeSurface, ThemeSurfaces } from '../types/surface.types';

const nearer = { background: { flex: 'surfaceNeutralNearer' } } as const;

export const defaultThemeSurfaces: ResolvedThemeSurfaces = {
  defaultSurface: 'window',
  defaultCard: { flex: 'surfaceNeutralTranslucent' },
  regions: {
    window: { background: { flex: 'surfaceNeutralFar' } },
    content: { background: { flex: 'surfaceNeutralNear' } },
    pane: nearer,
    sidebar: nearer,
    menu: nearer,
    popover: nearer,
    tooltip: nearer,
  },
};

export function mergeThemeSurfaces(base: ResolvedThemeSurfaces, overrides?: ThemeSurfaces): ResolvedThemeSurfaces {
  if (!overrides || overrides === base) return base;

  const regions = { ...base.regions };
  for (const name of Object.keys(regions) as ThemeSurface[]) {
    const patch = overrides.regions?.[name];
    if (patch) {
      const previous = regions[name];
      regions[name] = {
        background: patch.background ?? previous.background,
        card: patch.card === undefined ? previous.card : (patch.card ?? undefined),
      };
    }
  }
  return {
    defaultSurface: overrides.defaultSurface ?? base.defaultSurface,
    defaultCard: overrides.defaultCard ?? base.defaultCard,
    regions,
  };
}
