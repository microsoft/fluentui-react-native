import type { DesktopEndpoint } from '../protocol/types.js';

export const desktopScreenReaderProviders = ['nvda', 'narrator', 'voiceover'] as const;
export type DesktopScreenReaderProvider = (typeof desktopScreenReaderProviders)[number];

export type DesktopScreenReaderOptions = {
  /** Omit to use NVDA on Windows/Win32 or VoiceOver on macOS. Narrator is an explicit beta opt-in. */
  provider?: DesktopScreenReaderProvider;
  locale: string;
  /** Name of an operator-provisioned settings profile. */
  profile: string;
  /** Allow raw announcement data on the agent descriptor, not just protected WDIO workers. */
  allowAgent?: boolean;
};

export type DesktopScreenReaderProfile = Required<Pick<DesktopScreenReaderOptions, 'provider' | 'locale' | 'profile'>>;

export function resolveDesktopScreenReader(
  value: unknown,
  endpoint: DesktopEndpoint,
): DesktopScreenReaderProfile & Pick<DesktopScreenReaderOptions, 'allowAgent'> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('screenReader must be an object.');
  }
  const { provider, profile, locale, allowAgent } = value as Record<string, unknown>;
  if (Object.keys(value).some((key) => !['provider', 'locale', 'profile', 'allowAgent'].includes(key))) {
    throw new TypeError('screenReader has an unknown option.');
  }
  const reader = provider === undefined ? (endpoint === 'macos' ? 'voiceover' : 'nvda') : provider;
  if (endpoint === 'macos' ? reader !== 'voiceover' : reader !== 'nvda' && reader !== 'narrator') {
    throw new TypeError('screenReader provider is not supported on this endpoint.');
  }
  if (typeof profile !== 'string' || !/^[a-z0-9][a-z0-9-]{0,47}$/.test(profile)) {
    throw new TypeError('screenReader profile must be a lowercase ASCII name of 1 to 48 characters.');
  }
  if (typeof locale !== 'string' || !/^[a-zA-Z0-9-]{2,35}$/.test(locale)) {
    throw new TypeError('screenReader locale must be a BCP 47 language tag.');
  }
  if (allowAgent !== undefined && typeof allowAgent !== 'boolean') {
    throw new TypeError('screenReader allowAgent must be boolean.');
  }
  const [canonicalLocale] = Intl.getCanonicalLocales(locale);
  return {
    provider: reader as DesktopScreenReaderProvider,
    locale: canonicalLocale,
    profile,
    ...(typeof allowAgent === 'boolean' ? { allowAgent } : {}),
  };
}
