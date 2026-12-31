import type { Typography } from '../fluent/types/Typography.types';
import { officeFluentSVPaletteNames, officeThemeNames } from '../interop/office/officePalettes';
import type { OfficeFluentSVPaletteName, OfficeThemeName } from '../interop/office/officePalettes';
import { mockTheme } from './fixtures/mockTheme';
import { officeAppRamp } from './fixtures/office/appRamp';
import { blackPalettes } from './fixtures/office/black';
import { colorfulPalettes } from './fixtures/office/colorful';
import { authoredDarkGrayPalettes, darkGrayPalettes } from './fixtures/office/darkGray';
import { hcblack, hcwhite, highContrastPalette } from './fixtures/office/highContrast';
import type { OfficeFixturePalette } from './fixtures/office/officeFixture.types';

const standardPalettes = { Black: blackPalettes, Colorful: colorfulPalettes, DarkGray: darkGrayPalettes };
const contrastPalettes = { hcblack: highContrastPalette(hcblack), hcwhite: highContrastPalette(hcwhite) };

export type OfficeContrastProfile = keyof typeof contrastPalettes;
export type OfficeFixtureOptions = {
  /** The default follows the Win32 bridge. Authored colors precede its compatibility overrides. */
  variant?: 'bridge' | 'authored';
  /** Only valid for HighContrast. Defaults to the stock dark profile. */
  contrastProfile?: OfficeContrastProfile;
};

function validateSelection(themeName: OfficeThemeName, { variant, contrastProfile }: OfficeFixtureOptions) {
  if (!officeThemeNames.includes(themeName)) {
    throw new Error(`Unknown Office theme: ${themeName}`);
  }
  if (variant !== undefined && variant !== 'bridge' && variant !== 'authored') {
    throw new Error(`Unknown Office fixture variant: ${variant}`);
  }
  if (contrastProfile !== undefined && (themeName !== 'HighContrast' || (contrastProfile !== 'hcblack' && contrastProfile !== 'hcwhite'))) {
    throw new Error(`Invalid contrast profile for ${themeName}: ${contrastProfile}`);
  }
}

/** Look up a fixed modern Office region without reading native or platform appearance. */
export function officePaletteFromThemeName(
  themeName: OfficeThemeName,
  paletteName: OfficeFluentSVPaletteName,
  options: OfficeFixtureOptions = {},
): OfficeFixturePalette {
  validateSelection(themeName, options);
  if (!officeFluentSVPaletteNames.includes(paletteName)) {
    throw new Error(`No Office fixture for palette: ${paletteName}`);
  }
  if (themeName === 'HighContrast') {
    return contrastPalettes[options.contrastProfile ?? 'hcblack'];
  }
  if (themeName === 'DarkGray' && options.variant === 'authored') {
    return authoredDarkGrayPalettes[paletteName];
  }
  return standardPalettes[themeName][paletteName];
}

type OfficeThemeChanged = (event: { hostThemeSetting: OfficeThemeName }) => void;

/** A synchronous test double. As on the host, constants describe startup, not subsequent events. */
export function createFakeOfficeThemingModule(
  initialHostThemeSetting: OfficeThemeName,
  { fluentTypography = mockTheme.typography, variant, contrastProfile }: OfficeFixtureOptions & { fluentTypography?: Typography } = {},
) {
  validateSelection(initialHostThemeSetting, { variant, contrastProfile });
  const listeners = new Set<OfficeThemeChanged>();
  const constants = {
    initialHostThemeSetting,
    fluentTypography,
    rampNames: { App: Object.keys(officeAppRamp) },
    ramps: { App: Object.values(officeAppRamp) },
  };
  let theme = initialHostThemeSetting;
  let profile = contrastProfile;
  return {
    getConstants: () => constants,
    getPalette: (name: OfficeFluentSVPaletteName) => officePaletteFromThemeName(theme, name, { variant, contrastProfile: profile }),
    addListener(event: 'onPlatformDefaultsChanged', listener: OfficeThemeChanged) {
      if (event !== 'onPlatformDefaultsChanged') {
        throw new Error(`Unknown Office theme event: ${event}`);
      }
      listeners.add(listener);
      return {
        remove: () => {
          listeners.delete(listener);
        },
      };
    },
    setTheme(next: OfficeThemeName, nextProfile?: OfficeContrastProfile) {
      validateSelection(next, { variant, contrastProfile: nextProfile });
      theme = next;
      profile = nextProfile;
      for (const listener of listeners) {
        listener({ hostThemeSetting: next });
      }
    },
  };
}
