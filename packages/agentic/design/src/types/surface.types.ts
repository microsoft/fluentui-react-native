import type { ColorValue } from 'react-native';
import type { ColorEntry, FlexColorInput, SemanticColors } from '../flex/tokens.types';

/** The role of a region, independent of the platform and the side it occupies. */
export type ThemeSurface = 'window' | 'content' | 'pane' | 'sidebar' | 'menu' | 'popover' | 'tooltip';

/** A card uses its region's base when the source has no separate card treatment. */
export type SurfacePair<T> = Readonly<{ base: T; card?: T }>;
export type SurfaceDefaults<T> = Readonly<Record<ThemeSurface, SurfacePair<T>>>;
export type SurfaceOverrides<T> = Readonly<Partial<Record<ThemeSurface, Partial<SurfacePair<T>>>>>;

/** Neutral surface tokens usable as region and Card fills. */
export type SurfaceFlexTokenKeys = Extract<
  keyof SemanticColors,
  'surfaceNeutralFar' | 'surfaceNeutralFarther' | 'surfaceNeutralNear' | 'surfaceNeutralNearer' | 'surfaceNeutralTranslucent'
>;
export type FlexSurface = { readonly flex: SurfaceFlexTokenKeys; readonly color?: never };
export type ColorSurface = { readonly color: ColorEntry; readonly flex?: never };
export type DiscreteSurface = FlexSurface | ColorSurface;

/** Region mappings are discrete, so looking up a role cannot recurse. */
export type SurfaceValue = ThemeSurface | DiscreteSurface;

/** Unlike a static region, a Card can supply explicit interaction colors. */
export type CardSurface = FlexSurface | { readonly color: FlexColorInput; readonly flex?: never };

export type SurfaceDefinition = {
  readonly background?: DiscreteSurface;
  /** Omit to inherit. Null clears an inherited override and follows defaultCard. */
  readonly card?: CardSurface | null;
};

export type ThemeSurfaces = {
  readonly defaultSurface?: SurfaceValue;
  readonly defaultCard?: CardSurface;
  readonly regions?: Readonly<Partial<Record<ThemeSurface, SurfaceDefinition>>>;
};

/** Complete authored policy, before choosing an appearance or reading any colors. */
export type ResolvedThemeSurfaces = {
  readonly defaultSurface: SurfaceValue;
  readonly defaultCard: CardSurface;
  readonly regions: Readonly<Record<ThemeSurface, { readonly background: DiscreteSurface; readonly card?: CardSurface }>>;
};

export type ResolvedSurface = {
  readonly value: SurfaceValue;
  readonly backgroundColor: ColorValue;
  readonly card: CardSurface;
};
