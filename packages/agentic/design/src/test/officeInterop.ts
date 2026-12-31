import { flexTokensFromFluentTheme } from '../interop/flex/flexTokensFromFluentTheme';
import { officeToFlex } from '../interop/flex/officeToFlex';
import { officeToFluent, projectOfficeTheme } from '../interop/fluent/fluentThemeFromOfficeTheme';
import { applyOfficePaletteOverrides, officeFluentSVPaletteNames, resolveOfficePaletteRequest } from '../interop/office/officePalettes';
import type { OfficePaletteRequest, OfficeThemeName } from '../interop/office/officePalettes';
import { officeAppearance, tryCreateOfficeThemeSource } from '../interop/office/officeThemeSource';
import type { OfficeThemeSourceOptions } from '../interop/office/officeThemeSource';
import type { OfficeToFlexAdapter, OfficeToFluentAdapter } from '../theming/themePlugins';
import type { OfficeThemeSource } from '../theming/themeSource';
import type { AliasColorTokens } from '../fluent/types/Color.types';
import { contrastRoles } from './fixtures/office/contrastRoles.generated';
import { hcblack, hcwhite } from './fixtures/office/highContrast';
import { createFakeOfficeThemingModule } from './officeTheming';
import type { OfficeFixtureOptions } from './officeTheming';

export type TestOfficeSetup<Plugin> = {
  theme: OfficeThemeSource;
  origin: 'native' | 'fixture';
  plugin: Plugin;
};

export type TestOfficeThemeOptions = OfficeThemeSourceOptions &
  OfficeFixtureOptions & {
    mode?: 'auto' | 'system' | OfficeThemeName;
    request?: OfficePaletteRequest;
  };

const fixtureToFluent: OfficeToFluentAdapter = {
  ...officeToFluent,
  convert(snapshot, appearance) {
    if (appearance.contrast !== 'highContrast') {
      return projectOfficeTheme(snapshot, appearance);
    }
    const profile = appearance.colorScheme === 'light' ? hcwhite : hcblack;
    const aliases = Object.fromEntries(
      Object.entries(contrastRoles).map(([token, value]) => [token, profile[value] ?? value]),
    ) as Required<AliasColorTokens>;
    return projectOfficeTheme(snapshot, appearance, aliases);
  },
};
const fixtureToFlex: OfficeToFlexAdapter = {
  ...officeToFlex,
  convert: (snapshot, appearance) => flexTokensFromFluentTheme(fixtureToFluent.convert(snapshot, appearance), appearance),
};

function selectOfficeTheme(options: TestOfficeThemeOptions | { theme: OfficeThemeSource }): OfficeThemeSource | undefined {
  if ('theme' in options) {
    return options.theme;
  }
  const { mode = 'auto', request = { surface: 'pane' }, surfaceOverrides, contrastProfile, variant } = options;
  if (mode === 'system' || mode === 'auto') {
    const native = tryCreateOfficeThemeSource(request, { surfaceOverrides });
    if (native || mode === 'system') {
      return native;
    }
  }
  const themeName = mode === 'auto' ? 'Colorful' : mode;
  const { paletteName, colors } = resolveOfficePaletteRequest(request, surfaceOverrides);
  const name = officeFluentSVPaletteNames.find((entry) => entry === paletteName);
  if (!name) {
    throw new Error(`No Office fixture for palette: ${paletteName}`);
  }
  const module = createFakeOfficeThemingModule(themeName, { contrastProfile, variant });
  const appearance = officeAppearance(themeName, {
    colorScheme: themeName === 'HighContrast' ? (contrastProfile === 'hcwhite' ? 'light' : 'dark') : undefined,
  });
  const palette = applyOfficePaletteOverrides(module.getPalette(name), colors, themeName === 'HighContrast');
  return {
    kind: 'office',
    family: 'office',
    revision: 0,
    snapshot: Object.freeze({
      origin: 'fixture',
      themeName,
      paletteName,
      palette: Object.freeze(palette),
      constants: module.getConstants(),
    }),
    appearanceSource: { getSnapshot: () => appearance, subscribe: () => () => undefined },
    addOnThemeChanged: () => undefined,
    removeOnThemeChanged: () => undefined,
  };
}

/** Named previews never try to change the host theme. System never substitutes fixture colors. */
export function testOfficeToFlex(
  options: TestOfficeThemeOptions | { theme: OfficeThemeSource } = {},
): TestOfficeSetup<OfficeToFlexAdapter> | undefined {
  const theme = selectOfficeTheme(options);
  const origin = theme?.snapshot?.origin;
  return origin ? { theme, origin, plugin: origin === 'native' ? officeToFlex : fixtureToFlex } : undefined;
}

export function testOfficeToFluent(
  options: TestOfficeThemeOptions | { theme: OfficeThemeSource } = {},
): TestOfficeSetup<OfficeToFluentAdapter> | undefined {
  const theme = selectOfficeTheme(options);
  const origin = theme?.snapshot?.origin;
  return origin ? { theme, origin, plugin: origin === 'native' ? officeToFluent : fixtureToFluent } : undefined;
}
