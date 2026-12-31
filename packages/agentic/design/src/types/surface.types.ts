/** The role of a region, independent of the platform and the side it occupies. */
export type ThemeSurface = 'window' | 'content' | 'pane' | 'sidebar' | 'menu' | 'popover' | 'tooltip';

/** A card uses its region's base when the source has no separate card treatment. */
export type SurfacePair<T> = Readonly<{ base: T; card?: T }>;
export type SurfaceDefaults<T> = Readonly<Record<ThemeSurface, SurfacePair<T>>>;
export type SurfaceOverrides<T> = Readonly<Partial<Record<ThemeSurface, Partial<SurfacePair<T>>>>>;
