import { RootInputProvider, ThemeProvider, useCurrentSurface, useRootTheme } from '@fluentui-react-native/design';
import { renderThemedRoot_unstable } from './renderThemedRoot';
import type { ThemedRootProps, ThemedRootViewProps } from './themed-root.types';
import { useThemedRoot_unstable } from './useThemedRoot';
import { useThemedRootStyles_unstable } from './useThemedRootStyles';

// The View pipeline must read the new theme and input contexts, not the parent ones.
function ThemedRootView(props: ThemedRootViewProps) {
  const state = useThemedRoot_unstable(props);
  useThemedRootStyles_unstable(state);
  return renderThemedRoot_unstable(state);
}

export function ThemedRoot({ theme, plugins, appearance, appearanceSource, fallbackAppearance, surface, ...viewProps }: ThemedRootProps) {
  const provider = useRootTheme({ theme, plugins, appearance, appearanceSource, fallbackAppearance });
  const parentSurface = useCurrentSurface();
  return (
    <ThemeProvider {...provider}>
      <RootInputProvider>
        <ThemedRootView
          {...viewProps}
          surface={surface ?? (provider.theme.kind === 'flex' ? undefined : false)}
          inheritedSurface={theme === undefined ? parentSurface : undefined}
        />
      </RootInputProvider>
    </ThemeProvider>
  );
}
ThemedRoot.displayName = 'ThemedRoot';
