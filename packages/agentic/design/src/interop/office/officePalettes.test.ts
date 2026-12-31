import type { ThemeSurface } from '../../types/surface.types';
import {
  applyOfficePaletteOverrides,
  fluentAliasesFromOfficePalette,
  officePaletteNameFromSurface,
  resolveOfficePaletteRequest,
} from '../index';
import type { OfficeFluentSVPaletteName, OfficeSurfaceOverrides } from '../index';
import { officePaletteFromThemeName } from '../../test';

const regions: [ThemeSurface, OfficeFluentSVPaletteName, OfficeFluentSVPaletteName][] = [
  ['window', 'ApplicationWindow_FluentSV', 'ApplicationWindow_FluentSV'],
  ['content', 'BackstageCanvas_FluentSV', 'BackstageCanvasCard_FluentSV'],
  ['sidebar', 'BackstageNavbar_FluentSV', 'BackstageNavbar_FluentSV'],
  ['pane', 'TaskPane_FluentSV', 'TaskPaneCard_FluentSV'],
  ['menu', 'Menus_FluentSV', 'Menus_FluentSV'],
  ['popover', 'Menus_FluentSV', 'Menus_FluentSV'],
  ['tooltip', 'Menus_FluentSV', 'Menus_FluentSV'],
];

it.each(regions)('selects the Office region and card for %s', (surface, base, card) => {
  expect(officePaletteNameFromSurface({ surface })).toBe(base);
  expect(officePaletteNameFromSurface({ surface, card: true })).toBe(card);
});

it('overrides each treatment independently and inherits the effective base when there is no card', () => {
  const overrides: OfficeSurfaceOverrides = {
    pane: { card: 'DialogCard_FluentSV' },
    popover: { base: 'Dialogs_FluentSV' },
  };
  expect(officePaletteNameFromSurface({ surface: 'pane' }, overrides)).toBe('TaskPane_FluentSV');
  expect(officePaletteNameFromSurface({ surface: 'pane', card: true }, overrides)).toBe('DialogCard_FluentSV');
  expect(officePaletteNameFromSurface({ surface: 'popover', card: true }, overrides)).toBe('Dialogs_FluentSV');
  expect(officePaletteNameFromSurface({ surface: 'menu' }, overrides)).toBe('Menus_FluentSV');
  expect(resolveOfficePaletteRequest({ paletteName: 'TaskPane' }, overrides)).toEqual({ paletteName: 'TaskPane' });
});

it('keeps page colors local to content, leaving cards, other themes and high contrast intact', () => {
  const colors = { Bkg: '#ffffff', Text: '#111111' };
  const overrides: OfficeSurfaceOverrides = { content: { base: { paletteName: 'BackstageCanvas_FluentSV', colors } } };
  const page = resolveOfficePaletteRequest({ surface: 'content' }, overrides);
  const original = officePaletteFromThemeName('Black', 'BackstageCanvas_FluentSV');
  const custom = applyOfficePaletteOverrides(original, page.colors, false);
  expect(fluentAliasesFromOfficePalette(custom, false)).toMatchObject({ neutralBackground1: colors.Bkg, neutralForeground1: colors.Text });
  expect(custom.TextHover).toBe(original.TextHover);
  expect(original.Bkg).toBe('#141414');
  expect(resolveOfficePaletteRequest({ surface: 'content', card: true }, overrides)).toEqual({
    paletteName: 'BackstageCanvasCard_FluentSV',
  });
  expect(resolveOfficePaletteRequest({ surface: 'content' })).toEqual({ paletteName: 'BackstageCanvas_FluentSV' });
  const hc = officePaletteFromThemeName('HighContrast', 'BackstageCanvas_FluentSV');
  expect(applyOfficePaletteOverrides(hc, page.colors, true)).toBe(hc);
});

it('rejects ambiguous, unrecognized or incomplete requests before native lookup', () => {
  // @ts-expect-error A request cannot include both a palette and a semantic surface.
  expect(() => resolveOfficePaletteRequest({ paletteName: 'TaskPane', surface: 'pane' })).toThrow('not both');
  // @ts-expect-error A card needs a parent surface.
  expect(() => resolveOfficePaletteRequest({ surface: 'card' })).toThrow('Unknown Office surface');
  // @ts-expect-error Menu is not a concrete Office palette request.
  expect(() => resolveOfficePaletteRequest({ paletteName: 'Menu' })).toThrow('Unknown Office palette');
  const content = { base: { paletteName: 'WhiteColors', colors: { Bkg: 'white' } } } as const;
  // @ts-expect-error A page fill must be paired with foreground text.
  expect(() => resolveOfficePaletteRequest({ surface: 'content' }, { content })).toThrow('Bkg and Text');
});
