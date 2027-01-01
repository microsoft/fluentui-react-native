import * as React from 'react';
import { StyleSheet } from 'react-native';

import { Surface, ThemedRoot } from '@fluentui-react-native/components';
import { ThemePicker, useThemePicker } from '@fluentui-react-native/components/test';
import type { SurfaceSelection, ThemeSelection } from '@fluentui-react-native/components/test';
import { createDefaultTheme } from '@fluentui-react-native/default-theme';
import { FlexThemeReference, ThemeProvider, useSurface } from '@fluentui-react-native/design';
import type { ThemeAppearanceOptions, ThemeSource } from '@fluentui-react-native/design';
import { flexToFluent, fluentToFlex } from '@fluentui-react-native/design/interop';

import { useDesktopStorybookTestID } from './DesktopStorybookConfig';

const themeSources: Record<ThemeSelection['source'], ThemeSource> = {
  flex: new FlexThemeReference(),
  fluent: createDefaultTheme({ appearance: 'dynamic' }),
};
const themePlugins = [fluentToFlex, flexToFluent];

type StoryTheme = {
  readonly theme: ThemeSource;
  readonly appearance: ThemeAppearanceOptions;
  readonly surface: SurfaceSelection;
};

const StoryThemeContext = React.createContext<StoryTheme | undefined>(undefined);

export function StorybookThemeHost({ children }: React.PropsWithChildren) {
  const { selection, onSelectionChange, appearance } = useThemePicker();
  const [surface, setSurface] = React.useState<SurfaceSelection>({ region: 'content' });
  const storyTheme = React.useMemo<StoryTheme>(
    () => ({ theme: themeSources[selection.source], appearance, surface }),
    [selection.source, appearance, surface],
  );
  const testID = useDesktopStorybookTestID('app-root');
  const pickerID = useDesktopStorybookTestID('theme');

  // The chrome always uses Flex at the selected appearance; only story content follows the selected source.
  return (
    <ThemedRoot
      appearance={appearance}
      plugins={themePlugins}
      surface="window"
      style={styles.root}
      testID={testID}
      theme={themeSources.flex}
    >
      <ThemePicker
        selection={selection}
        onSelectionChange={onSelectionChange}
        surface={{ selection: surface, onSelectionChange: setSurface }}
        testID={pickerID}
      />
      <Surface value="window" style={styles.root}>
        <StoryThemeContext.Provider value={storyTheme}>{children}</StoryThemeContext.Provider>
      </Surface>
    </ThemedRoot>
  );
}

export function StorybookStoryTheme({ children, background }: React.PropsWithChildren<{ background?: string }>) {
  const storyTheme = React.useContext(StoryThemeContext);
  if (!storyTheme) {
    return <>{children}</>;
  }
  return (
    <ThemeProvider appearance={storyTheme.appearance} theme={storyTheme.theme}>
      <StorySurface selection={storyTheme.surface} background={background}>
        {children}
      </StorySurface>
    </ThemeProvider>
  );
}

function StorySurface({ children, selection, background }: React.PropsWithChildren<{ selection: SurfaceSelection; background?: string }>) {
  const testID = useDesktopStorybookTestID('story-surface');
  // A direct fill would otherwise discard the selected region's Card policy.
  const region = useSurface(selection.region);
  return (
    <Surface
      value={typeof selection.background === 'string' ? { flex: selection.background } : (selection.background ?? selection.region)}
      card={typeof selection.card === 'string' ? { flex: selection.card } : (selection.card ?? region.card)}
      style={background === undefined ? styles.root : styles.unpainted}
      testID={testID}
    >
      {children}
    </Surface>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 }, unpainted: { flex: 1, backgroundColor: 'transparent' } });
