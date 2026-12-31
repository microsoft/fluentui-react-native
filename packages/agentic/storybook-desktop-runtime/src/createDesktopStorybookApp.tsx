import type { View } from '@storybook/react-native';
import generatedRuntimeInstance from '../config/runtime-instance.cjs';

import { DesktopDriverBridge } from './DesktopDriverBridge';
import { DesktopStorybookConfigProvider } from './DesktopStorybookConfig';
import type { DesktopStorybookRuntimeInstance } from './DesktopStorybookConfig';
import { StorybookThemeHost } from './StorybookTheme';
import type { OfficeStoryThemeFactory } from './StorybookTheme';
import { ThemedStorybookUI } from './ThemedStorybookUI';

export type DesktopStorybookOptions = {
  enableWebsockets?: boolean;
  host?: string;
  port?: number;
  testIDPrefix?: string;
  /** Opt in to Office previews without bundling test data in the runtime. */
  createOfficeTheme?: OfficeStoryThemeFactory;
};

export function createDesktopStorybookApp(
  view: Pick<View, 'getStorybookUI'>,
  {
    enableWebsockets = true,
    host = '127.0.0.1',
    port,
    testIDPrefix = 'storybook-desktop',
    createOfficeTheme,
  }: DesktopStorybookOptions = {},
) {
  const generated: DesktopStorybookRuntimeInstance = generatedRuntimeInstance;
  const runtimeInstance: DesktopStorybookRuntimeInstance = Object.freeze(
    generated.bridgeNonce
      ? generated
      : ((globalThis as typeof globalThis & { __FURN_DESKTOP_STORYBOOK_INSTANCE__?: DesktopStorybookRuntimeInstance })
          .__FURN_DESKTOP_STORYBOOK_INSTANCE__ ?? generated),
  );
  const memoryStore: Record<string, string> = {};
  const storage = {
    getItem: async (key: string) => (key in memoryStore ? memoryStore[key] : null),
    setItem: async (key: string, value: string) => {
      memoryStore[key] = value;
    },
  };
  const StorybookUI = view.getStorybookUI({
    enableWebsockets,
    host,
    port: port ?? runtimeInstance?.storybookPort ?? 7007,
    CustomUIComponent: ThemedStorybookUI,
    storage,
  });

  function DesktopStorybookApp() {
    const resolvedTestIDPrefix = runtimeInstance?.testIDPrefix ?? testIDPrefix;
    return (
      <DesktopStorybookConfigProvider runtimeInstance={runtimeInstance} testIDPrefix={resolvedTestIDPrefix}>
        <StorybookThemeHost createOfficeTheme={createOfficeTheme}>
          <DesktopDriverBridge />
          <StorybookUI />
        </StorybookThemeHost>
      </DesktopStorybookConfigProvider>
    );
  }

  return DesktopStorybookApp;
}
