import { useMemo } from 'react';
import { View } from 'react-native';

import type { SBUI } from '@storybook/react-native-ui-common';
import { ThemeProvider } from '@storybook/react-native-theming';

import { useDesktopStorybookConfig } from './DesktopStorybookConfig';
import { StorybookStoryTheme } from './StorybookTheme';
import { StorybookUIComponent } from './StorybookUI';
import { useStorybookTheme } from './useStorybookTheme';

export const ThemedStorybookUI: SBUI = ({ children, ...props }) => {
  const theme = useStorybookTheme();
  const { runtimeInstance, selection } = useDesktopStorybookConfig();
  // LiteUI uses content for both its sidebar and StoryView. Only StoryView should reveal our Surface.
  const storyViewTheme = useMemo(() => ({ ...theme, background: { ...theme.background, content: 'transparent' } }), [theme]);
  const story = (
    <StorybookStoryTheme background={props.storyBackgroundColor}>
      <ThemeProvider theme={storyViewTheme}>{children}</ThemeProvider>
    </StorybookStoryTheme>
  );
  // Keep startup chrome for native readiness. Only an owned capture selection needs the whole canvas.
  if (runtimeInstance?.capturePreview && selection && !selection.cancelled) {
    return (
      <View
        key={`${selection.runId}:${selection.previewGeneration}`}
        style={{ flex: 1, backgroundColor: props.storyBackgroundColor ?? theme.background.preview }}
      >
        {story}
      </View>
    );
  }
  return (
    <StorybookUIComponent {...props} theme={theme} storyBackgroundColor={props.storyBackgroundColor ?? theme.background.preview}>
      {story}
    </StorybookUIComponent>
  );
};
