import * as React from 'react';
import { StyleSheet, View } from 'react-native';

import { OfficeStoryThemeContext, ThemePicker, useThemePicker } from '@fluentui-react-native/components/test';
import type { OfficeScheme, OfficeStoryThemes, ThemePickerProps } from '@fluentui-react-native/components/test';
import { createDefaultTheme } from '@fluentui-react-native/default-theme';
import { FlexThemeReference, ThemedRoot, ThemeProvider, useThemeState } from '@fluentui-react-native/design';
import type { ThemeAppearanceOptions, ThemePlugin, ThemeSource } from '@fluentui-react-native/design';
import { flexToFluent, fluentToFlex } from '@fluentui-react-native/design/interop';

import { useDesktopStorybookTestID } from './DesktopStorybookConfig';

const themeSources = {
  flex: new FlexThemeReference(),
  fluent: createDefaultTheme({ appearance: 'dynamic' }),
};
const themePlugins = [fluentToFlex, flexToFluent];

type StoryTheme = {
  readonly theme: ThemeSource;
  readonly appearance: ThemeAppearanceOptions;
  readonly plugins?: readonly ThemePlugin[];
};

const StoryThemeContext = React.createContext<StoryTheme | undefined>(undefined);

export type OfficeStoryThemeFactory = (mode: OfficeScheme) => OfficeStoryThemes | undefined;

function useOfficeSystem(factory?: OfficeStoryThemeFactory) {
  const system = React.useMemo(() => factory?.('system'), [factory]);
  const subscribe = React.useCallback(
    (listener: () => void) => {
      system?.theme.addOnThemeChanged(listener);
      system?.cardTheme.addOnThemeChanged(listener);
      return () => {
        system?.theme.removeOnThemeChanged(listener);
        system?.cardTheme.removeOnThemeChanged(listener);
      };
    },
    [system],
  );
  const available = () => !!(system?.theme.snapshot && system.cardTheme.snapshot);
  return React.useSyncExternalStore(subscribe, available, available) ? system : undefined;
}

export function StorybookThemeHost({
  children,
  createOfficeTheme,
}: React.PropsWithChildren<{ createOfficeTheme?: OfficeStoryThemeFactory }>) {
  const system = useOfficeSystem(createOfficeTheme);
  const { selection, onSelectionChange, appearance, officeSystemAvailable } = useThemePicker(createOfficeTheme ? !!system : undefined);
  const { source, officeScheme } = selection;
  const office = React.useMemo(() => {
    if (source !== 'office') {
      return undefined;
    }
    const themes = officeScheme === 'system' ? system : createOfficeTheme?.(officeScheme ?? 'Colorful');
    if (!themes) {
      throw new Error(`Office preview unavailable: ${officeScheme}`);
    }
    return themes;
  }, [source, officeScheme, system, createOfficeTheme]);
  const storyTheme = React.useMemo<StoryTheme>(
    () => ({ theme: source === 'office' ? office!.theme : themeSources[source], appearance, plugins: office?.plugins }),
    [source, office, appearance],
  );
  const testID = useDesktopStorybookTestID('app-root');

  // The chrome always uses Flex at the selected appearance; only story content follows the selected source.
  return (
    <ThemedRoot
      appearance={appearance}
      appearanceSource={office?.theme.appearanceSource}
      plugins={themePlugins}
      style={styles.root}
      testID={testID}
      theme={themeSources.flex}
    >
      <StoryThemeContext.Provider value={storyTheme}>
        <OfficeStoryThemeContext.Provider value={office}>
          <StorybookThemeContent selection={selection} onSelectionChange={onSelectionChange} officeSystemAvailable={officeSystemAvailable}>
            {children}
          </StorybookThemeContent>
        </OfficeStoryThemeContext.Provider>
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
    <ThemeProvider appearance={storyTheme.appearance} theme={storyTheme.theme} plugins={storyTheme.plugins}>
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
