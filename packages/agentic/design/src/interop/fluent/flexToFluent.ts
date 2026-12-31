import type { ToFluentAdapter } from '../../theming/themePlugins';
import { fluentThemeFromFlexTokens } from './fluentThemeFromFlexTokens';

export const flexToFluent: ToFluentAdapter = {
  from: 'flex',
  to: 'fluent',
  convert: (tokens, appearance, fallback) => fluentThemeFromFlexTokens(tokens, appearance, { fallback }),
};
