import * as React from 'react';

import { normalizeFlexColor, selectColorEntry } from '../flex/colors/flexColor';
import { resolveFlexColor } from '../flex/colors/interactionPolicy';
import { getDefaultThemeState, getThemeState } from '../flex/themeState';
import type { ThemeState } from '../flex/themeState.types';
import { defaultThemeSurfaces } from '../flex/themeSurfaces';
import type { InteractiveColor } from '../flex/tokens.types';
import type { CardSurface, ResolvedSurface, SurfaceValue } from '../types/surface.types';
import { ThemeContext, ThemeSourceContext, useThemeBoundary } from './context';
import { ThemePluginContext } from './themePlugins';
import type { ThemeSource } from './themeSource';

function surfacesFor(source?: ThemeSource) {
  return source?.kind === 'flex' ? (source.resolveSurfaces?.() ?? defaultThemeSurfaces) : defaultThemeSurfaces;
}

/** Resolve paint without making a region part of the theme or its component cache key. */
export function useSurface(value?: SurfaceValue, card?: CardSurface): ResolvedSurface;
export function useSurface(value: SurfaceValue | false | undefined, card?: CardSurface): ResolvedSurface | undefined;
export function useSurface(value?: SurfaceValue | false, card?: CardSurface): ResolvedSurface | undefined {
  const boundary = useThemeBoundary();
  const plugins = React.useContext(ThemePluginContext);
  return React.useMemo(() => {
    if (value === false) return undefined;
    const policy = surfacesFor(boundary?.source);
    const selected = value ?? policy.defaultSurface;
    const region = typeof selected === 'string' ? policy.regions[selected] : undefined;
    const background = typeof selected === 'string' ? policy.regions[selected].background : selected;
    const appearance = boundary?.appearance.resolved ?? getDefaultThemeState().appearance;
    const backgroundColor =
      background.flex !== undefined
        ? (boundary ? getThemeState(boundary.source, appearance, plugins) : getDefaultThemeState()).tokens.color[background.flex].rest
        : selectColorEntry(background.color, appearance);
    return { value: selected, backgroundColor, card: card ?? region?.card ?? policy.defaultCard };
  }, [boundary, plugins, value, card]);
}

type Scope = {
  provider: React.ContextType<typeof ThemeSourceContext>;
  raw: React.ContextType<typeof ThemeContext>;
  surface?: ResolvedSurface;
};
const SurfaceContext = React.createContext<Scope | undefined>(undefined);

/** Apply a resolved policy to an existing host without inserting another native View. */
export function SurfaceScope({ value, children }: React.PropsWithChildren<{ value: ResolvedSurface | undefined }>) {
  const provider = React.useContext(ThemeSourceContext);
  const raw = React.useContext(ThemeContext);
  const scope = React.useMemo(() => ({ provider, raw, surface: value }), [provider, raw, value]);
  return <SurfaceContext.Provider value={scope}>{children}</SurfaceContext.Provider>;
}

/** Both an explicit provider and a nearer raw legacy theme start a new policy. */
export function useCurrentSurface(): ResolvedSurface | undefined {
  const scope = React.useContext(SurfaceContext);
  const provider = React.useContext(ThemeSourceContext);
  const raw = React.useContext(ThemeContext);
  return scope && scope.provider === provider && scope.raw === raw ? scope.surface : undefined;
}

const cardColors = new WeakMap<ThemeState, WeakMap<CardSurface, InteractiveColor>>();

/** Resolve the authored Card fill against the Card's own appearance, including inside a nested root. */
export function useCardSurface(theme: ThemeState): InteractiveColor {
  const surface = useCurrentSurface();
  const boundary = useThemeBoundary();
  const card = surface?.card ?? surfacesFor(boundary?.source).defaultCard;
  if (card.flex !== undefined) return theme.tokens.color[card.flex];

  let colors = cardColors.get(theme);
  if (!colors) {
    colors = new WeakMap();
    cardColors.set(theme, colors);
  }
  let color = colors.get(card);
  if (!color) {
    color = resolveFlexColor('surfaceNeutralTranslucent', normalizeFlexColor(card.color), theme.appearance);
    colors.set(card, color);
  }
  return color;
}
