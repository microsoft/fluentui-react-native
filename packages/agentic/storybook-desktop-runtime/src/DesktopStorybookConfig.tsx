import * as React from 'react';
import { AccessibilityInfo } from 'react-native';

export type DesktopRuntimeSelection = {
  cancelled?: boolean;
  connectionEpoch: string;
  previewGeneration: number;
  requestId: string;
  runId: string;
  selectionSequence: number;
  storyId: string;
};

export type DesktopStorybookRuntimeInstance = {
  bridgeNonce?: string;
  capturePreview?: boolean;
  endpoint?: 'macos' | 'windows' | 'win32';
  instanceId?: string;
  platformManifestDigest?: string;
  portablePlanDigest?: string;
  storybookPort?: number;
  targetId?: string;
  testIDPrefix?: string;
};

type DesktopStorybookConfig = {
  cancelStory(requestId?: string): void;
  connectBridge(epoch: string): void;
  isCurrentSelection(selection: DesktopRuntimeSelection): boolean;
  prepareStory(selection: Omit<DesktopRuntimeSelection, 'previewGeneration'>, windowsFixtureToken?: string): void;
  announceFixture?(phrase: string): void;
  runtimeInstance?: DesktopStorybookRuntimeInstance;
  selection?: DesktopRuntimeSelection;
  testIDPrefix: string;
};

const defaultConfig: DesktopStorybookConfig = {
  cancelStory: () => undefined,
  connectBridge: () => undefined,
  isCurrentSelection: () => false,
  prepareStory: () => undefined,
  testIDPrefix: 'storybook-desktop',
};

const DesktopStorybookConfigContext = React.createContext<DesktopStorybookConfig>(defaultConfig);

export function DesktopStorybookConfigProvider({
  children,
  runtimeInstance,
  testIDPrefix,
}: React.PropsWithChildren<Pick<DesktopStorybookConfig, 'runtimeInstance' | 'testIDPrefix'>>) {
  const [selection, setSelection] = React.useState<DesktopRuntimeSelection>();
  const currentSelection = React.useRef<DesktopRuntimeSelection | undefined>(undefined);
  const [announceFixture, setAnnounceFixture] = React.useState<DesktopStorybookConfig['announceFixture']>();
  const connectionEpoch = React.useRef<string | undefined>(undefined);
  const connectBridge = React.useCallback((epoch: string) => {
    if (connectionEpoch.current !== epoch) {
      connectionEpoch.current = epoch;
      currentSelection.current = undefined;
      setAnnounceFixture(undefined);
      setSelection(undefined);
    }
  }, []);
  const prepareStory = React.useCallback((next: Omit<DesktopRuntimeSelection, 'previewGeneration'>, token?: string) => {
    if (next.connectionEpoch !== connectionEpoch.current || next.selectionSequence <= (currentSelection.current?.selectionSequence ?? 0)) {
      return;
    }
    const current = { ...next, previewGeneration: (currentSelection.current?.previewGeneration ?? 0) + 1 };
    currentSelection.current = current;
    setAnnounceFixture(() =>
      token
        ? (phrase: string) => {
            if (currentSelection.current === current) {
              AccessibilityInfo.announceForAccessibility(`furnfixture ${token} phrase ${phrase}`);
            }
          }
        : undefined,
    );
    setSelection(current);
  }, []);
  const cancelStory = React.useCallback((requestId?: string) => {
    const current = currentSelection.current;
    if (current && (requestId === undefined || current.requestId === requestId)) {
      currentSelection.current = { ...current, cancelled: true };
      setAnnounceFixture(undefined);
      setSelection(currentSelection.current);
    }
  }, []);
  const isCurrentSelection = React.useCallback(
    (candidate: DesktopRuntimeSelection) => currentSelection.current === candidate && !candidate.cancelled,
    [],
  );
  const value = React.useMemo(
    () => ({ announceFixture, cancelStory, connectBridge, isCurrentSelection, prepareStory, runtimeInstance, selection, testIDPrefix }),
    [announceFixture, cancelStory, connectBridge, isCurrentSelection, prepareStory, runtimeInstance, selection, testIDPrefix],
  );
  return <DesktopStorybookConfigContext.Provider value={value}>{children}</DesktopStorybookConfigContext.Provider>;
}

/** Available only for a protected Windows announcement fixture selection. */
export function useDesktopFixtureAnnouncement(): ((phrase: string) => void) | undefined {
  return useDesktopStorybookConfig().announceFixture;
}

export function useDesktopStorybookConfig(): DesktopStorybookConfig {
  return React.useContext(DesktopStorybookConfigContext);
}

export function useDesktopStorybookTestID(suffix: string): string {
  const { testIDPrefix } = useDesktopStorybookConfig();
  return `${testIDPrefix}-${suffix}`;
}
