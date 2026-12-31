import type { ColorValue } from 'react-native';
import type { OfficePaletteColors } from '../../fluent/types/officePalette.types';
import type { OfficeThemeSnapshot, OfficeThemeSource, OnThemeChange } from '../../theming/themeSource';
import type { ThemeAppearanceSourceSnapshot } from '../../types/appearance.types';
import { getNativeOfficeModule, officeSystemScheme } from './nativeOfficeModule';
import type { NativeOfficeModule, OfficeHostSettings } from './nativeOfficeModule';
import { applyOfficePaletteOverrides, officeThemeNames, resolveOfficePaletteRequest } from './officePalettes';
import type { OfficePaletteRequest, OfficeSurfaceOverrides, OfficeThemeName } from './officePalettes';

// Only require swatches consumed by the two Office projections. Older hosts omit newer fields.
const projectedSwatches: readonly (keyof OfficePaletteColors)[] = [
  'AccentEmphasis',
  'AccentLight',
  'AccentOutline',
  'Bkg',
  'BkgCtl',
  'BkgCtlDisabled',
  'BkgCtlEmphasis',
  'BkgCtlEmphasisDisabled',
  'BkgCtlEmphasisHover',
  'BkgCtlEmphasisPressed',
  'BkgCtlHover',
  'BkgCtlPressed',
  'BkgCtlSelected',
  'BkgCtlSubtle',
  'BkgCtlSubtleDisabled',
  'BkgHeader',
  'BkgHover',
  'BkgPressed',
  'BkgSelected',
  'BkgSelectionHighlight',
  'BkgSubtle',
  'BkgToggleSwitchOff',
  'BkgToggleSwitchOffHover',
  'BkgToggleSwitchOffPressed',
  'BkgToggleSwitchOn',
  'BkgToggleSwitchOnHover',
  'BkgToggleSwitchOnPressed',
  'SliderBuffer',
  'StrokeCtl',
  'StrokeCtlDisabled',
  'StrokeCtlEmphasis',
  'StrokeCtlEmphasisDisabled',
  'StrokeCtlEmphasisKeyboard',
  'StrokeCtlHover',
  'StrokeCtlKeyboard',
  'StrokeCtlPressed',
  'StrokeCtlSubtle',
  'StrokeCtlSubtleKeyboard',
  'StrokeKeyboard',
  'StrokeOnlyHover',
  'StrokeOnlyPressed',
  'StrokeOnlySelected',
  'StrokeOverPressed',
  'StrokeSelectedHover',
  'StrokeToggleSwitchOn',
  'StrokeToggleSwitchOnHover',
  'StrokeToggleSwitchOnPressed',
  'Text',
  'TextActive',
  'TextCtl',
  'TextCtlDisabled',
  'TextCtlEmphasis',
  'TextCtlEmphasisDisabled',
  'TextCtlEmphasisHover',
  'TextCtlEmphasisPressed',
  'TextCtlHover',
  'TextCtlPressed',
  'TextCtlSelected',
  'TextCtlSubtle',
  'TextCtlSubtleDisabled',
  'TextDisabled',
  'TextEmphasis',
  'TextEmphasisHover',
  'TextEmphasisPressed',
  'TextError',
  'TextHover',
  'TextHyperlink',
  'TextHyperlinkHover',
  'TextHyperlinkPressed',
  'TextPressed',
  'TextSecondary',
  'TextSecondaryHover',
  'TextSecondaryPressed',
  'TextSecondarySelected',
  'TextSelected',
  'TextTextBoxPlaceholder',
];

function validColor(color: unknown): color is ColorValue {
  return typeof color === 'string' ? color.length > 0 : color != null && typeof color === 'object' && !Array.isArray(color);
}

function validPalette(value: unknown): value is OfficePaletteColors {
  if (!value || typeof value !== 'object' || 'message' in value) {
    return false;
  }
  return projectedSwatches.every((key) => validColor((value as Partial<OfficePaletteColors>)[key]));
}

function readConstants(module: NativeOfficeModule) {
  const constants = module.getConstants();
  if (
    !constants?.fluentTypography ||
    typeof constants.fluentTypography !== 'object' ||
    !constants.ramps?.App?.length ||
    !constants.rampNames?.App?.includes('AppPrimary')
  ) {
    return undefined;
  }
  for (const [name, ramp] of Object.entries(constants.ramps)) {
    const names = constants.rampNames[name];
    if (
      !Array.isArray(ramp) ||
      !Array.isArray(names) ||
      names.length !== ramp.length ||
      !ramp.every(validColor) ||
      !names.every((entry) => typeof entry === 'string' && entry.length > 0)
    ) {
      return undefined;
    }
  }
  return constants;
}

type HostState = {
  settings: OfficeHostSettings;
  listeners: Set<OnThemeChange>;
  unsubscribe?: () => void;
};

const hosts = new WeakMap<NativeOfficeModule, HostState>();
const nativeSnapshots = new WeakSet<OfficeThemeSnapshot>();

export function requireNativeOfficeSnapshot(snapshot: OfficeThemeSnapshot): void {
  if (!nativeSnapshots.has(snapshot)) {
    throw new Error('Office conversion requires a live source from tryCreateOfficeThemeSource.');
  }
}

function subscribeHost(module: NativeOfficeModule, host: HostState, listener: OnThemeChange) {
  if (!host.listeners.size) {
    host.unsubscribe = module.subscribe((settings) => {
      host.settings = settings ?? {};
      for (const update of host.listeners) {
        update();
      }
    });
  }
  host.listeners.add(listener);
  return () => {
    host.listeners.delete(listener);
    if (!host.listeners.size) {
      host.unsubscribe?.();
      host.unsubscribe = undefined;
    }
  };
}

export function officeAppearance(themeName: OfficeThemeName, settings: OfficeHostSettings): ThemeAppearanceSourceSnapshot {
  const highContrast = settings.isHighContrast ?? themeName === 'HighContrast';
  const colorScheme =
    settings.colorScheme ??
    (themeName === 'HighContrast' ? (officeSystemScheme() ?? 'light') : themeName === 'Colorful' ? 'light' : 'dark');
  return Object.freeze({
    colorScheme,
    contrast: highContrast ? 'highContrast' : 'standard',
    interfaceLevel: 'base',
  });
}

export interface OfficeThemeSourceOptions {
  surfaceOverrides?: OfficeSurfaceOverrides;
}

/** Read a native Office region without installing listeners until a consumer subscribes. */
export function tryCreateOfficeThemeSource(
  request: OfficePaletteRequest,
  options: OfficeThemeSourceOptions = {},
): OfficeThemeSource | undefined {
  const { paletteName, colors } = resolveOfficePaletteRequest(request, options.surfaceOverrides);
  try {
    const module = getNativeOfficeModule();
    if (!module) {
      return undefined;
    }
    const constants = readConstants(module);
    if (!constants) {
      return undefined;
    }
    const host: HostState = hosts.get(module) ?? {
      settings: {
        hostThemeSetting: constants.initialHostThemeSetting,
        colorScheme: constants.initialColorScheme,
        isHighContrast: constants.initialIsHighContrast,
      },
      listeners: new Set(),
    };
    const listeners = new Set<OnThemeChange>();
    let revision = 0;
    let detach: (() => void) | undefined;
    let lastSettings = host.settings;
    let appearance: ThemeAppearanceSourceSnapshot = {};
    const read = (): OfficeThemeSnapshot | undefined => {
      const settings = host.settings;
      const themeName = officeThemeNames.find((name) => name === settings.hostThemeSetting);
      if (
        !themeName ||
        (settings.colorScheme !== undefined && settings.colorScheme !== 'dark' && settings.colorScheme !== 'light') ||
        (settings.isHighContrast !== undefined && typeof settings.isHighContrast !== 'boolean')
      ) {
        return undefined;
      }
      const palette = module.getPalette(paletteName);
      if (!validPalette(palette)) {
        return undefined;
      }
      appearance = officeAppearance(themeName, settings);
      const snapshot: OfficeThemeSnapshot = Object.freeze({
        origin: 'native',
        themeName,
        paletteName,
        palette: Object.freeze({ ...applyOfficePaletteOverrides(palette, colors, appearance.contrast === 'highContrast') }),
        constants,
      });
      nativeSnapshots.add(snapshot);
      return snapshot;
    };
    let snapshot = read();
    if (!snapshot) {
      return undefined;
    }
    hosts.set(module, host);
    let previouslyAttached = false;
    const refresh = () => {
      lastSettings = host.settings;
      try {
        snapshot = read();
      } catch {
        snapshot = undefined;
      }
      revision++;
      for (const listener of listeners) {
        listener();
      }
    };
    const remove = (listener: OnThemeChange) => {
      listeners.delete(listener);
      if (!listeners.size) {
        detach?.();
        detach = undefined;
      }
    };
    const add = (listener: OnThemeChange) => {
      listeners.add(listener);
      if (!detach) {
        try {
          detach = subscribeHost(module, host, refresh);
        } catch {
          snapshot = undefined;
          revision++;
          listener();
          return;
        }
        if (previouslyAttached || host.settings !== lastSettings) {
          refresh();
        }
        previouslyAttached = true;
      }
    };
    return {
      kind: 'office',
      family: 'office',
      get revision() {
        return revision;
      },
      get snapshot() {
        return snapshot;
      },
      addOnThemeChanged: add,
      removeOnThemeChanged: remove,
      appearanceSource: {
        getSnapshot: () => appearance,
        subscribe(listener) {
          add(listener);
          return () => remove(listener);
        },
      },
    };
  } catch {
    return undefined;
  }
}
