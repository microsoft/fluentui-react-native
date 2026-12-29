import { flexTokensFromTheme } from '../flex/adapters/flexTokensFromTheme';
import type { ToFlexAdapter } from '../theming/themePlugins';

export const fluentToFlex = {
  from: 'fluent',
  to: 'flex',
  convert: flexTokensFromTheme,
} as const satisfies ToFlexAdapter;
