import type { ToFlexAdapter } from '../../theming/themePlugins';
import { flexTokensFromFluentTheme } from './flexTokensFromFluentTheme';

export const fluentToFlex = {
  from: 'fluent',
  to: 'flex',
  convert: flexTokensFromFluentTheme,
} as const satisfies ToFlexAdapter;
