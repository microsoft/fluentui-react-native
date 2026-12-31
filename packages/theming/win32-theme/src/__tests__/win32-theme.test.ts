import { PlatformColor } from 'react-native';

import {
  fluentAliasesFromOfficePalette,
  fluentPaletteFromOfficePalette,
  flexTokensFromFluentTheme,
  partialFluentThemeFromOfficePalette,
} from '@fluentui-react-native/design/interop';
import { createFakeOfficeThemingModule, testOfficeToFlex, testOfficeToFluent } from '@fluentui-react-native/design/testing';
import { resolveThemeAppearance } from '@fluentui-react-native/design';

import { createBrandedThemeWithAlias, getCurrentBrandAliasTokens } from '../createBrandedThemeWithAlias';
import { createFontAliasTokens } from '../createFontAliasTokens';
import { createOfficeColorAliasTokens, createOfficeShadowAliasTokens } from '../createOfficeAliasTokens';
import { createOfficeTheme } from '../createOfficeTheme';
import { createPartialOfficeTheme, paletteFromOfficeColors } from '../index';
import { win32Typography } from '../getThemeTypography';
import { getCurrentHostThemeState, setCurrentHostThemeSetting, setCurrentHostThemeState } from '../NativeModule/hostThemeSetting';
import { fallbackGetPalette, fallbackOfficeModule, getThemingModule } from '../NativeModule/index';

const officeThemes = ['White', 'Colorful', 'DarkGray', 'Black', 'HighContrast'];
const appPrimaries = ['#185abd', '#107c41', '#d83b01', '#80397b', '#0078d4', '#c43e1c'];

it('win32Typography test', () => {
  expect(win32Typography).toMatchSnapshot();
});

it('fallbackOfficeModule test', () => {
  expect(fallbackOfficeModule).toMatchSnapshot();
  expect(fallbackOfficeModule.getConstants()).toMatchSnapshot();
});

it('getThemingModule test', () => {
  const themingModule = getThemingModule();
  expect(themingModule).toMatchSnapshot();
  expect(themingModule[0].getConstants()).toMatchSnapshot();
});

it('retains Office branding and typography when no region could be loaded', () => {
  const partial = createPartialOfficeTheme(fallbackOfficeModule);
  expect(partial.colors).toEqual({});
  expect(partial.host.palette).toEqual({});
  expect(partial.host.colors).toMatchObject({ FakeApp1: '#F8F8F8', App8: '#030C13', Gray2: '#797775' });
  expect(partial.typography).toEqual(fallbackOfficeModule.getConstants().fluentTypography);
  expect(partial).not.toHaveProperty('name');
});

it('shares the public Office projections and keeps native colors in the palette and named ramps', () => {
  const nativeColor = PlatformColor('Window');
  const fixture = createFakeOfficeThemingModule('Colorful', { fluentTypography: win32Typography() });
  // The legacy module contract additionally requires Android fields and non-app ramps.
  const palette = { ...fallbackGetPalette(), ...fixture.getPalette('TaskPane_FluentSV'), Bkg: nativeColor };
  const legacy = fallbackOfficeModule.getConstants();
  const current = fixture.getConstants();
  const constants = {
    ...legacy,
    ...current,
    rampNames: { ...legacy.rampNames, ...current.rampNames },
    ramps: { ...legacy.ramps, App: [nativeColor, ...current.ramps.App.slice(1)] },
  };
  const module = { ...fallbackOfficeModule, getConstants: jest.fn(() => constants) };
  const partial = createPartialOfficeTheme(module, 'Colorful', palette);

  expect(module.getConstants).toHaveBeenCalledTimes(1);
  expect(partial).toEqual(partialFluentThemeFromOfficePalette(palette, constants, 'Colorful'));
  expect(partial.name).toBe('Colorful');
  expect(partial.host.palette).toBe(palette);
  expect(partial.host.colors.App1).toBe(nativeColor);
  expect(partial.host.colors.AppPrimary).toBe('#464feb');
  expect(partial.colors.background).toBe(nativeColor);
  expect(paletteFromOfficeColors).toBe(fluentPaletteFromOfficePalette);
  expect(fluentAliasesFromOfficePalette(palette, false).neutralBackground1).toBe(nativeColor);
  expect(fluentAliasesFromOfficePalette(palette, true)).toEqual({});
});

it('applies regional aliases only for an explicit palette, even for WhiteColors', () => {
  const implicit = createOfficeTheme({ appearance: 'light' }).theme;
  const explicit = createOfficeTheme({ appearance: 'light', paletteName: 'WhiteColors' }).theme;
  expect(implicit.host.palette).toEqual(explicit.host.palette);
  expect(implicit.colors.neutralForeground1).not.toBe(explicit.host.palette.Text);
  expect(explicit.colors.neutralForeground1).toBe(explicit.host.palette.Text);
});

it.each(['Colorful', 'DarkGray', 'Black'] as const)('matches the full legacy %s recipe and its Flex projection', (mode) => {
  const flex = testOfficeToFlex({ mode, request: { surface: 'pane', card: true } });
  const fluent = testOfficeToFluent({ theme: flex.theme });
  const { snapshot, appearanceSource } = flex.theme;
  const appearance = resolveThemeAppearance(undefined, appearanceSource.getSnapshot()).resolved;
  const previous = getCurrentHostThemeState();
  const [module] = getThemingModule();
  const constants = module.getConstants();
  const palette = { ...fallbackGetPalette(), ...snapshot.palette };
  const getPalette = jest.spyOn(module, 'getPalette').mockReturnValue(palette);
  const getConstants = jest.spyOn(module, 'getConstants').mockReturnValue({
    ...constants,
    ramps: { ...constants.ramps, App: [...snapshot.constants.ramps.App] },
    rampNames: { ...constants.rampNames, App: [...snapshot.constants.rampNames.App] },
    fluentTypography: snapshot.constants.fluentTypography,
  });
  try {
    setCurrentHostThemeSetting(mode);
    const legacy = createOfficeTheme({ paletteName: snapshot.paletteName }).resolveTheme(appearance);
    const projected = fluent.plugin.convert(snapshot, appearance);
    // The fixture intentionally omits old Android swatches and the three non-app ramps.
    expect(legacy.host.palette).toMatchObject(projected.host.palette);
    expect(legacy.host.colors).toMatchObject(projected.host.colors);
    expect(projected).toEqual({ ...legacy, host: { ...projected.host, appearance: legacy.host.appearance } });
    expect(flex.plugin.convert(snapshot, appearance)).toEqual(flexTokensFromFluentTheme(legacy, appearance));
  } finally {
    getPalette.mockRestore();
    getConstants.mockRestore();
    setCurrentHostThemeState(previous);
  }
});

it('createFontAliasTokens test', () => {
  const fontAliasToken = createFontAliasTokens();
  expect(fontAliasToken).toMatchSnapshot();
});

it('createOfficeTheme test', () => {
  const reference = createOfficeTheme({ paletteName: 'TaskPane', appearance: 'light' });
  expect(reference.family).toBe('office');
  expect(reference.theme).toMatchSnapshot();
});

it('preserves high contrast identity on the direct legacy theme path', () => {
  expect(createOfficeTheme({ paletteName: 'TaskPane', appearance: 'highContrast' }).theme.host.appearance).toBe('highContrast');
});

it.concurrent.each(officeThemes)('createBrandedThemeWithAlias test themeName: %s', async (themeName: string) => {
  setCurrentHostThemeSetting('Colorful');
  const officeTheme = createOfficeTheme({ paletteName: 'TaskPane', appearance: 'light' }).theme;
  const brandedTheme = createBrandedThemeWithAlias(themeName, officeTheme);
  expect(brandedTheme).toMatchSnapshot();
});

it.concurrent.each(officeThemes)('createOfficeColorAliasTokens test officeTheme: %s', async (themeName: string) => {
  const colorAliasToken = createOfficeColorAliasTokens(themeName);
  expect(colorAliasToken).toMatchSnapshot();
});

it.concurrent.each(officeThemes)('createOfficeShadowAliasTokens test officeTheme: %s', async (themeName: string) => {
  const shadowAliasToken = createOfficeShadowAliasTokens(themeName);
  expect(shadowAliasToken).toMatchSnapshot();
});

describe('fallbackGetPalette test', () => {
  it('TaskPane palette', () => {
    const fallbackPalette = fallbackGetPalette('TaskPane');
    expect(fallbackPalette).toMatchSnapshot();
  });

  it('Random palette', () => {
    /**
     * RedColors is just a random pallette, we're just testing to see what happens
     * if we use anything other than the TaskPane palette.
     * */
    const fallbackPalette = fallbackGetPalette('RedColors');
    expect(fallbackPalette).toMatchSnapshot();
  });
});

describe('getCurrentBrandAliasTokens test', () => {
  it.concurrent.each(appPrimaries)('themeName: White, appPrimary: %s', async (appPrimary: string) => {
    const brandAliasTokens = getCurrentBrandAliasTokens('White', appPrimary);
    expect(brandAliasTokens).toMatchSnapshot();
  });

  it.concurrent.each(appPrimaries)('themeName: Colorful, appPrimary: %s', async (appPrimary: string) => {
    const brandAliasTokens = getCurrentBrandAliasTokens('Colorful', appPrimary);
    expect(brandAliasTokens).toMatchSnapshot();
  });

  // Tests the variation of the alias tokens for when isWhiteOrColorfulTheme is not true
  it.concurrent.each(appPrimaries)('themeName: null, appPrimary: %s', async (appPrimary: string) => {
    const brandAliasTokens = getCurrentBrandAliasTokens(null, appPrimary);
    expect(brandAliasTokens).toMatchSnapshot();
  });
});
