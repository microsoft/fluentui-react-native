import * as React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemePicker, useThemePicker } from '@fluentui-react-native/components/test';
import type { ThemePickerProps, ThemeSelection } from '@fluentui-react-native/components/test';
import { createDefaultTheme } from '@fluentui-react-native/default-theme';
import { FlexThemeReference, ThemedRoot, ThemeProvider, useThemeState } from '@fluentui-react-native/design';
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
};

const StoryThemeContext = React.createContext<StoryTheme | undefined>(undefined);

export function StorybookThemeHost({ children }: React.PropsWithChildren) {
  const { selection, onSelectionChange, appearance } = useThemePicker();
  const storyTheme = React.useMemo<StoryTheme>(
    () => ({ theme: themeSources[selection.source], appearance }),
    [selection.source, appearance],
  );
  const testID = useDesktopStorybookTestID('app-root');

  // The chrome always uses Flex at the selected appearance; only story content follows the selected source.
  return (
    <ThemedRoot appearance={appearance} plugins={themePlugins} style={styles.root} testID={testID} theme={themeSources.flex}>
      <StoryThemeContext.Provider value={storyTheme}>
        <StorybookThemeContent selection={selection} onSelectionChange={onSelectionChange}>
          {children}
        </StorybookThemeContent>
      </StoryThemeContext.Provider>
    </ThemedRoot>
  );
}

/** Applies the selected story theme inside the Flex chrome without adding a view or a second input root. */
export function StorybookStoryTheme({ children }: React.PropsWithChildren) {
  const storyTheme = React.useContext(StoryThemeContext);
  if (!storyTheme) {
    return <>{children}</>;
  }
  return (
    <ThemeProvider appearance={storyTheme.appearance} theme={storyTheme.theme}>
      {children}
    </ThemeProvider>
  );
}

function StorybookThemeContent({ children, ...picker }: React.PropsWithChildren<ThemePickerProps>) {
  const { tokens } = useThemeState();
  const testID = useDesktopStorybookTestID('theme');
  return (
    <View style={[styles.root, { backgroundColor: tokens.color.surfaceNeutralFar.rest }]}>
      <ThemePicker {...picker} testID={testID} />
      <View style={styles.root}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
