import { testOfficeToFlex, testOfficeToFluent } from '@fluentui-react-native/design/testing';
import { createDesktopStorybookApp } from '@fluentui-react-native/storybook-desktop-runtime';

import appManifest from '../app.json';
import { view } from './storybook.requires';

const StorybookApp = createDesktopStorybookApp(view, {
  testIDPrefix: appManifest.storybook.testIDPrefix,
  createOfficeTheme(mode) {
    const pane = testOfficeToFlex({ mode, request: { surface: 'pane' } });
    const card = testOfficeToFlex({ mode, request: { surface: 'pane', card: true } });
    if (!pane || !card) {
      return undefined;
    }
    const fluent = testOfficeToFluent({ theme: pane.theme });
    return { theme: pane.theme, cardTheme: card.theme, plugins: [pane.plugin, fluent.plugin] };
  },
});

export default StorybookApp;
