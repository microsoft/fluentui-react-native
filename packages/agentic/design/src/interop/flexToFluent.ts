import { themeFromFlexTokens } from '../fluent/compat/themeFromFlexTokens';
import type { ToFluentAdapter } from '../theming/themePlugins';

export const flexToFluent: ToFluentAdapter = {
  from: 'flex',
  to: 'fluent',
  convert: (tokens, appearance, fallback) => themeFromFlexTokens(tokens, appearance, { fallback }),
};
