import path from 'node:path';
import { createRequire } from 'node:module';

import type {
  NativeDesktopApplicationDescriptor,
  NativeDriverBuildPolicy,
  NativeDriverConfiguration,
} from '@fluentui-react-native/desktop-driver';

import type { Platforms } from './platforms.ts';

export const desktopStorybookActions = ['server', 'build-driver', 'prep', 'bundle', 'run', 'build', 'smoke'] as const;

export type DesktopStorybookAction = (typeof desktopStorybookActions)[number];

export const desktopSmokeModes = ['stories', 'stories-and-tests'] as const;

export type DesktopSmokeMode = (typeof desktopSmokeModes)[number];

export type DesktopSmokeRunOptions = {
  /**
   * `stories` traverses the complete indexed catalog. `stories-and-tests` also
   * runs component-authored desktop-e2e plans after traversal.
   * @default "stories"
   */
  mode?: DesktopSmokeMode;
  /** Native render-only selection. Does not qualify full catalog traversal. */
  capturePlan?: string;
  input?: 'accessible' | 'physical';
};

export const STORYBOOK_SMOKE_MODE = 'STORYBOOK_SMOKE_MODE';

/**
 * A command launched from the consuming Storybook app.
 */
export type DesktopCommand = {
  command: string;
  args?: readonly string[];
  cwd?: string;
  env?: Readonly<Record<string, string>>;
};

export type DesktopCommandPlan = DesktopCommand | readonly DesktopCommand[];

export type DesktopNativeProjectOptions = {
  /**
   * Xcode workspace used by rnx-cli on macOS.
   * @default "macos/<appName>.xcworkspace"
   */
  workspace?: string;

  /**
   * Xcode scheme used by rnx-cli on macOS.
   * @default appName
   */
  scheme?: string;

  /**
   * Visual Studio solution used by rnx-cli on Windows.
   * @default "windows/<appName>.sln"
   */
  solution?: string;

  configuration?: 'Debug' | 'Release';
  destination?: 'device' | 'emulator' | 'simulator';
  device?: string;
};

export type DesktopNativeDriverOptions = {
  application?: Omit<NativeDesktopApplicationDescriptor, 'leaseNonce' | 'leasePath'>;
  buildPolicy?: NativeDriverBuildPolicy;
  cacheRoot?: string;
  configuration?: NativeDriverConfiguration;
  helperPath?: string;
  installRoot?: string;
  macosSigningIdentity?: string;
};

export type DesktopSmokeOptions = {
  /** Native smoke application retained by desktop-test's application owner in the supervised channel. */
  native?: { kind: 'macos' } | ({ kind: 'windows' } & WindowsSmokeCommandOptions) | ({ kind: 'win32' } & Win32SmokeCommandOptions);
  /**
   * A complete app-owned smoke command. When set, the reusable server, Metro, traversal, and cleanup lifecycle is skipped.
   */
  command?: DesktopCommandPlan;

  /**
   * Channel server to run while smoke testing.
   * @default storybook-server
   */
  server?: DesktopCommand | false;

  /**
   * Metro server to run while smoke testing.
   * @default rnx-cli start --no-interactive
   */
  metro?: DesktopCommand | false;

  /**
   * App-owned command that stops the launched native application. Required for the reusable smoke lifecycle.
   */
  stop?: DesktopCommandPlan;

  /**
   * Storybook channel server URL.
   * @default http://127.0.0.1:7007
   */
  serverUrl?: string;

  /**
   * Metro status URL.
   * @default http://127.0.0.1:8081/status
   */
  metroUrl?: string;

  /**
   * Maximum time to wait for the channel listener and Metro, excluding the retained app's initial render.
   * @default 120000
   */
  startupTimeoutMs?: number;

  /**
   * Maximum time to wait for the first story, including cold development bundling and runtime startup.
   * Retained channels fall back to STORYBOOK_INITIAL_RENDER_TIMEOUT_MS, then an explicitly configured startupTimeoutMs.
   * @default 300000
   */
  initialRenderTimeoutMs?: number;

  /**
   * Delay after selecting each story.
   * @default 0
   */
  settleMs?: number;
};

export type DesktopPlatformOptions = {
  /**
   * Native desktop helper selection and registered application identity.
   */
  nativeDriver?: DesktopNativeDriverOptions | false;

  nativeProject?: DesktopNativeProjectOptions;

  /**
   * Override an action's default command plan. Set an action to false when it is intentionally unsupported.
   */
  server?: DesktopCommand | false;
  prep?: DesktopCommandPlan | false;
  bundle?: DesktopCommandPlan | false;
  run?: DesktopCommandPlan | false;
  build?: DesktopCommandPlan | false;
  smoke?: DesktopSmokeOptions | false;
};

export type DesktopPlatformOptionsMap = Partial<Record<Platforms, DesktopPlatformOptions>>;

export type WindowsSmokeCommandOptions = {
  configuration?: 'Debug' | 'Release';
  windowTitle: string;
};

export type WindowsSmokeOptions = WindowsSmokeCommandOptions & {
  /**
   * React Native Test App's Windows Debug host reads Metro from this fixed port.
   * @default 8081
   */
  metroPort?: number;
};

export type Win32HostCommandOptions = {
  component: string;
  windowTitle: string;
};

export type Win32SmokeCommandOptions = Win32HostCommandOptions & {
  requiredStoryIds?: readonly string[];
  testIDPrefix: string;
};

/**
 * Creates the shared Windows Fabric smoke lifecycle and its native Metro-port constraint.
 */
export function createWindowsSmokeOptions({ configuration, metroPort = 8081, windowTitle }: WindowsSmokeOptions): DesktopSmokeOptions {
  if (!Number.isInteger(metroPort) || metroPort < 1 || metroPort > 65_535) {
    throw new RangeError(`Windows smoke Metro port must be an integer between 1 and 65535. Received "${metroPort}".`);
  }
  return {
    native: { kind: 'windows', configuration: configuration ?? 'Debug', windowTitle },
    // eslint-disable-next-line @microsoft/sdl/no-insecure-url -- React Native Test App connects to loopback Metro
    metroUrl: `http://127.0.0.1:${metroPort}/status`,
  };
}

/**
 * Creates the shared prebuilt REX Win32 host command.
 */
export function createWin32RunCommand({ component, windowTitle }: Win32HostCommandOptions): DesktopCommand {
  return {
    command: process.execPath,
    args: [resolveConfigScript('run-win32.cjs')],
    env: {
      STORYBOOK_WIN32_COMPONENT: component,
      STORYBOOK_WIN32_WINDOW_TITLE: windowTitle,
    },
  };
}

/**
 * Creates the shared Win32 bundle, native UX, and story traversal smoke plan.
 */
export function createWin32SmokeOptions({
  component,
  requiredStoryIds = [],
  testIDPrefix,
  windowTitle,
}: Win32SmokeCommandOptions): DesktopSmokeOptions {
  return {
    native: { kind: 'win32', component, requiredStoryIds: [...requiredStoryIds], testIDPrefix, windowTitle },
    metro: false,
    settleMs: 250,
  };
}

function resolveConfigScript(fileName: string): string {
  const workspaceRequire = createRequire(path.resolve(process.cwd(), 'package.json'));
  const packageJsonPath = workspaceRequire.resolve('@fluentui-react-native/storybook-desktop/package.json');
  return path.resolve(path.dirname(packageJsonPath), 'config', fileName);
}
