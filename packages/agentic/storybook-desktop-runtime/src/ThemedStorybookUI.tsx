import type { SBUI } from '@storybook/react-native-ui-common';
import { View } from 'react-native';

import { useDesktopStorybookConfig } from './DesktopStorybookConfig';
import { StorybookStoryTheme } from './StorybookTheme';
import { StorybookUIComponent } from './StorybookUI';
import { useStorybookTheme } from './useStorybookTheme';

export const ThemedStorybookUI: SBUI = ({ children, ...props }) => {
  const theme = useStorybookTheme();
  const { runtimeInstance, selection } = useDesktopStorybookConfig();
  // Keep startup chrome for native readiness. Only an owned capture selection needs the whole canvas.
  if (runtimeInstance?.capturePreview && selection && !selection.cancelled) {
    return (
      <View
        key={`${selection.runId}:${selection.previewGeneration}`}
        style={{ flex: 1, backgroundColor: props.storyBackgroundColor ?? theme.background.preview }}
      >
        <StorybookStoryTheme>{children}</StorybookStoryTheme>
      </View>
    );
  }
  return (
    <StorybookUIComponent {...props} theme={theme}>
      <StorybookStoryTheme>{children}</StorybookStoryTheme>
    </StorybookUIComponent>
  );
};
