import type { OfficePaletteColors } from '../../fluent/types/officePalette.types';
import type { SurfaceDefaults, SurfaceOverrides, ThemeSurface } from '../../types/surface.types';

export const officeThemeNames = Object.freeze(['Colorful', 'Black', 'DarkGray', 'HighContrast'] as const);
export type OfficeThemeName = (typeof officeThemeNames)[number];

export const officeFluentSVPaletteNames = Object.freeze([
  'ApplicationWindow_FluentSV',
  'BackstageCanvas_FluentSV',
  'BackstageCanvasCard_FluentSV',
  'BackstageNavbar_FluentSV',
  'TaskPane_FluentSV',
  'TaskPaneCard_FluentSV',
  'Menus_FluentSV',
  'Dialogs_FluentSV',
  'DialogCard_FluentSV',
] as const);
export type OfficeFluentSVPaletteName = (typeof officeFluentSVPaletteNames)[number];

export const officePaletteNames = Object.freeze([
  ...officeFluentSVPaletteNames,
  'WhiteColors',
  'TaskPane',
  'TaskPaneCard',
  'Dialog',
] as const);
export type OfficePaletteName = (typeof officePaletteNames)[number];

const menu = Object.freeze({ base: 'Menus_FluentSV' });

/** Use concrete Office request names. A bare TaskPane request does not select the modern palette. */
export const officeSurfaceDefaults: SurfaceDefaults<OfficeFluentSVPaletteName> = Object.freeze({
  window: Object.freeze({ base: 'ApplicationWindow_FluentSV' }),
  content: Object.freeze({ base: 'BackstageCanvas_FluentSV', card: 'BackstageCanvasCard_FluentSV' }),
  sidebar: Object.freeze({ base: 'BackstageNavbar_FluentSV' }),
  pane: Object.freeze({ base: 'TaskPane_FluentSV', card: 'TaskPaneCard_FluentSV' }),
  menu,
  popover: menu,
  tooltip: menu,
});

export type OfficeColorOverrides = Readonly<Pick<OfficePaletteColors, 'Bkg' | 'Text'> & Partial<OfficePaletteColors>>;
export type OfficeSurfaceBinding = OfficePaletteName | Readonly<{ paletteName: OfficePaletteName; colors: OfficeColorOverrides }>;
export type OfficeSurfaceOverrides = SurfaceOverrides<OfficeSurfaceBinding>;
export type OfficeSurfaceOptions = { surface: ThemeSurface; card?: boolean; paletteName?: never };
export type OfficePaletteRequest = OfficeSurfaceOptions | { paletteName: OfficePaletteName; surface?: never; card?: never };
export type OfficePaletteSelection = Readonly<{ paletteName: OfficePaletteName; colors?: OfficeColorOverrides }>;

/** Resolve the region before reading a palette so both conversion directions use the same selection. */
export function resolveOfficePaletteRequest(request: OfficePaletteRequest, overrides?: OfficeSurfaceOverrides): OfficePaletteSelection {
  let binding: OfficeSurfaceBinding;
  if ('paletteName' in request) {
    if ('surface' in request || 'card' in request) {
      throw new Error('Specify an Office palette name or a surface, not both.');
    }
    binding = request.paletteName;
  } else {
    const { surface, card } = request;
    const defaults = officeSurfaceDefaults[surface];
    if (!defaults) {
      throw new Error('Unknown Office surface.');
    }
    const override = overrides?.[surface];
    const base = override?.base ?? defaults.base;
    binding = card ? (override?.card ?? defaults.card ?? base) : base;
  }

  const selection: OfficePaletteSelection = typeof binding === 'string' ? { paletteName: binding } : binding;
  if (!officePaletteNames.includes(selection.paletteName)) {
    throw new Error('Unknown Office palette name.');
  }
  if (selection.colors && (selection.colors.Bkg == null || selection.colors.Text == null)) {
    throw new Error('Office color overrides require both Bkg and Text.');
  }
  return selection;
}

export function officePaletteNameFromSurface(options: OfficeSurfaceOptions): OfficeFluentSVPaletteName;
export function officePaletteNameFromSurface(options: OfficeSurfaceOptions, overrides: OfficeSurfaceOverrides): OfficePaletteName;
export function officePaletteNameFromSurface(options: OfficeSurfaceOptions, overrides?: OfficeSurfaceOverrides): OfficePaletteName {
  return resolveOfficePaletteRequest(options, overrides).paletteName;
}

/** Apply document colors only after reading the region. System high contrast always wins. */
export function applyOfficePaletteOverrides(
  palette: OfficePaletteColors,
  colors: OfficeColorOverrides | undefined,
  isHighContrast: boolean,
): OfficePaletteColors {
  return colors && !isHighContrast ? { ...palette, ...colors } : palette;
}
