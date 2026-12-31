import { getThemeState } from '../../flex/themeState';
import { resolveThemeAppearance } from '../../theming/appearance';
import { createFakeOfficeThemingModule, testOfficeToFlex, testOfficeToFluent } from '../../test';
import { flexTokensFromFluentTheme, officeSurfaceDefaults, officeToFlex, officeToFluent, tryCreateOfficeThemeSource } from '../index';
import { getNativeOfficeModule } from './nativeOfficeModule';
import type { OfficeHostSettings } from './nativeOfficeModule';

jest.mock('./nativeOfficeModule', () => ({ getNativeOfficeModule: jest.fn() }));

function installHost() {
  const data = createFakeOfficeThemingModule('Black');
  let dispatch: (settings: OfficeHostSettings) => void;
  const unsubscribe = jest.fn();
  const reader = {
    getConstants: jest.fn(() => data.getConstants()),
    getPalette: jest.fn((name: string): unknown => data.getPalette(name === 'TaskPaneCard_FluentSV' ? name : 'TaskPane_FluentSV')),
    subscribe: jest.fn((listener: typeof dispatch) => {
      dispatch = listener;
      return unsubscribe;
    }),
  };
  jest.mocked(getNativeOfficeModule).mockReturnValue(reader);
  return { data, reader, unsubscribe, emit: (settings: OfficeHostSettings) => dispatch(settings) };
}

afterEach(() => jest.resetAllMocks());

it('shares one subscription, refreshes same-scheme colors and retires an invalid snapshot', () => {
  const { data, reader, unsubscribe, emit } = installHost();
  const pane = tryCreateOfficeThemeSource({ surface: 'pane' })!;
  const card = tryCreateOfficeThemeSource({ surface: 'pane', card: true })!;
  expect(reader.getPalette.mock.calls).toEqual([['TaskPane_FluentSV'], ['TaskPaneCard_FluentSV']]);
  expect(reader.subscribe).not.toHaveBeenCalled();
  const listener = jest.fn();
  pane.addOnThemeChanged(listener);
  const remove = card.appearanceSource.subscribe(jest.fn());
  expect(reader.subscribe).toHaveBeenCalledTimes(1);
  const dark = resolveThemeAppearance(undefined, pane.appearanceSource.getSnapshot()).resolved;
  const plugins = { officeToFlex };
  const before = getThemeState(card, dark, plugins);
  expect(before.tokens.color.surfaceNeutralNearer.rest).toBe('#292929');
  data.setTheme('DarkGray');
  emit({ hostThemeSetting: 'DarkGray' });
  expect(listener).toHaveBeenCalledTimes(1);
  const after = getThemeState(card, dark, plugins);
  expect(after.themeStyles).not.toBe(before.themeStyles);
  expect(after.tokens.color.surfaceNeutralNearer.rest).toBe('#424242');
  expect(after.tokens).toEqual(flexTokensFromFluentTheme(officeToFluent.convert(card.snapshot, dark), dark));
  expect(getThemeState(card, dark, plugins)).toBe(after);
  expect(tryCreateOfficeThemeSource({ surface: 'pane' }).snapshot.themeName).toBe('DarkGray');
  emit({ hostThemeSetting: 'DarkGray', colorScheme: 'light', isHighContrast: true });
  expect(pane.appearanceSource.getSnapshot()).toMatchObject({ colorScheme: 'light', contrast: 'highContrast' });
  expect(getThemeState(card, dark, plugins)).not.toBe(after);
  reader.getPalette.mockReturnValueOnce({}).mockReturnValueOnce({});
  emit({ hostThemeSetting: 'DarkGray' });
  expect(card.snapshot).toBeUndefined();
  expect(() => getThemeState(card, dark, plugins)).toThrow('no longer provides');
  pane.removeOnThemeChanged(listener);
  expect(unsubscribe).not.toHaveBeenCalled();
  remove();
  expect(unsubscribe).toHaveBeenCalledTimes(1);
  card.addOnThemeChanged(listener);
  expect(card.snapshot.themeName).toBe('DarkGray');
  card.removeOnThemeChanged(listener);
  expect(unsubscribe).toHaveBeenCalledTimes(2);
});

it('selects only a live module for System, while auto can fall back and named previews never probe', () => {
  expect(testOfficeToFlex({ mode: 'system' })).toBeUndefined();
  expect(testOfficeToFluent().origin).toBe('fixture');
  const { reader } = installHost();
  const named = testOfficeToFlex({ mode: 'Colorful' });
  expect(named.origin).toBe('fixture');
  expect(reader.getPalette).not.toHaveBeenCalled();
  const live = testOfficeToFlex();
  expect(live.origin).toBe('native');
  expect(live.plugin).toBe(officeToFlex);
  expect(testOfficeToFluent({ theme: live.theme }).plugin).toBe(officeToFluent);
  expect(reader.getPalette).toHaveBeenCalledTimes(1);
  expect(officeToFlex.defaultSurfaces).toBe(officeSurfaceDefaults);
  const appearance = resolveThemeAppearance().resolved;
  expect(() => officeToFlex.convert(named.theme.snapshot, appearance)).toThrow('live source');
  expect(() => officeToFluent.convert({ ...named.theme.snapshot, origin: 'native' }, appearance)).toThrow('live source');
});

it('fails closed for missing or malformed palette data, including thrown host errors', () => {
  const { reader } = installHost();
  for (const invalid of [null, {}, { message: 'unavailable' }, { Bkg: 'black', Text: 'white' }]) {
    reader.getPalette.mockReturnValueOnce(invalid);
    expect(tryCreateOfficeThemeSource({ surface: 'content' })).toBeUndefined();
  }
  reader.getPalette.mockImplementationOnce(() => {
    throw new Error('unavailable');
  });
  expect(tryCreateOfficeThemeSource({ surface: 'pane' })).toBeUndefined();
  reader.getConstants.mockImplementationOnce(() => {
    throw new Error('unavailable');
  });
  expect(tryCreateOfficeThemeSource({ surface: 'pane' })).toBeUndefined();
  reader.getConstants.mockReturnValueOnce({ ...reader.getConstants(), rampNames: { App: ['AppPrimary'] } });
  expect(tryCreateOfficeThemeSource({ surface: 'pane' })).toBeUndefined();
  expect(reader.subscribe).not.toHaveBeenCalled();
});

it.each(['hcblack', 'hcwhite'] as const)('projects fixed %s colors through both Office adapters', (contrastProfile) => {
  const flex = testOfficeToFlex({ mode: 'HighContrast', contrastProfile });
  const fluent = testOfficeToFluent({ theme: flex.theme });
  const { snapshot, appearanceSource } = flex.theme;
  const appearance = resolveThemeAppearance(undefined, appearanceSource.getSnapshot()).resolved;
  const theme = fluent.plugin.convert(snapshot, appearance);
  const tokens = flex.plugin.convert(snapshot, appearance);
  expect(theme.host.appearance).toBe('highContrast');
  expect(theme.colors.neutralBackground1).toBe(snapshot.palette.Bkg);
  expect(theme.colors.neutralForeground1).toBe(snapshot.palette.Text);
  expect(theme.colors.neutralForegroundDisabled).toBe(snapshot.palette.TextDisabled);
  expect(tokens.color.surfaceNeutralNearer.rest).toBe(snapshot.palette.Bkg);
  expect(tokens.color.foregroundNeutralPrimary.hover).toBe(snapshot.palette.TextHover);
  expect(tokens).toEqual(flexTokensFromFluentTheme(theme, appearance));
});
