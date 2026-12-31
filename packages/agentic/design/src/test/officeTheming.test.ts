import { officeFluentSVPaletteNames, officePaletteNameFromSurface, partialFluentThemeFromOfficePalette } from '../interop';
import { createFakeOfficeThemingModule, officePaletteFromThemeName } from './index';

it.each([
  ['Colorful', '#f5f5f5', '#ffffff'],
  ['Black', '#141414', '#292929'],
  ['DarkGray', '#525252', '#bdbdbd'],
] as const)('uses the %s Backstage pair for the main work area', (theme, base, card) => {
  const module = createFakeOfficeThemingModule(theme);
  expect(module.getPalette(officePaletteNameFromSurface({ surface: 'content' })).Bkg).toBe(base);
  expect(module.getPalette(officePaletteNameFromSurface({ surface: 'content', card: true })).Bkg).toBe(card);
});

it('distinguishes authored and bridge-effective DarkGray pane cards without changing their base', () => {
  const bridge = createFakeOfficeThemingModule('DarkGray');
  const authored = createFakeOfficeThemingModule('DarkGray', { variant: 'authored' });
  expect(bridge.getPalette('TaskPane_FluentSV').Bkg).toBe('#525252');
  expect(bridge.getPalette('TaskPaneCard_FluentSV')).toMatchObject({ Bkg: '#424242', Text: '#ffffff' });
  expect(authored.getPalette('TaskPaneCard_FluentSV')).toMatchObject({ Bkg: '#bdbdbd', Text: '#242424' });
  const partial = partialFluentThemeFromOfficePalette(bridge.getPalette('TaskPaneCard_FluentSV'), bridge.getConstants(), 'DarkGray');
  expect(partial.colors).toMatchObject({ background: '#424242', bodyText: '#ffffff' });
  expect(partial.host.colors.AppPrimary).toBe('#464feb');
});

it('preserves Windows role pairs and transparent overlays across contrast profiles', () => {
  const dark = officePaletteFromThemeName('HighContrast', 'TaskPane_FluentSV');
  const light = officePaletteFromThemeName('HighContrast', 'TaskPane_FluentSV', { contrastProfile: 'hcwhite' });
  expect(dark).toMatchObject({ Bkg: '#202020', Text: '#ffffff', BkgHover: '#8ee3f0', TextHover: '#263b50' });
  expect(light).toMatchObject({ Bkg: '#fffaef', Text: '#3d3d3d', TextCtl: '#202020', BkgHover: '#903909', TextHover: '#fff5e3' });
  for (const palette of [dark, light]) {
    expect(palette.StrokeOverRest).toBe('#00000000');
    expect(palette.BkgTextBoxSelectionHighlight).toBe(palette.BkgHover);
  }
});

it('isolates theme changes, keeps startup constants stable and removes listeners', () => {
  const first = createFakeOfficeThemingModule('Black');
  const second = createFakeOfficeThemingModule('Black');
  const previous = second.getPalette('TaskPaneCard_FluentSV');
  const observed: string[] = [];
  const listener = first.addListener('onPlatformDefaultsChanged', ({ hostThemeSetting }) => {
    observed.push(`${hostThemeSetting}:${first.getPalette('TaskPaneCard_FluentSV').Bkg}`);
  });
  first.setTheme('DarkGray');
  first.setTheme('HighContrast');
  first.setTheme('HighContrast', 'hcwhite');
  listener.remove();
  first.setTheme('Colorful');
  expect(observed).toEqual(['DarkGray:#424242', 'HighContrast:#202020', 'HighContrast:#fffaef']);
  expect(first.getConstants().initialHostThemeSetting).toBe('Black');
  expect(second.getPalette('TaskPaneCard_FluentSV')).toBe(previous);
});

it('does not silently substitute another theme, palette or profile', () => {
  // @ts-expect-error A fixed fixture requires a host theme name.
  expect(() => createFakeOfficeThemingModule('system')).toThrow('Unknown Office theme');
  // @ts-expect-error Classic requests are not FluentSV fixtures.
  expect(() => officePaletteFromThemeName('Black', 'TaskPane')).toThrow('No Office fixture');
  expect(() => createFakeOfficeThemingModule('Colorful', { contrastProfile: 'hcwhite' })).toThrow('Invalid contrast profile');
});

it.each(officeFluentSVPaletteNames)('provides a complete immutable %s palette for every profile', (name) => {
  const reference = Object.keys(officePaletteFromThemeName('Colorful', name)).sort();
  for (const variant of ['bridge', 'authored'] as const) {
    for (const theme of ['Colorful', 'Black', 'DarkGray', 'HighContrast'] as const) {
      const palette = officePaletteFromThemeName(theme, name, { variant });
      expect(Object.isFrozen(palette)).toBe(true);
      expect(Object.keys(palette).sort()).toEqual(reference);
      expect(Object.values(palette).every((color) => /^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(color))).toBe(true);
    }
  }
});
