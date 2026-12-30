import { readdirSync } from 'node:fs';
import { URL as NodeURL } from 'node:url';

import {
  createWindowsSmokeOptions,
  createWin32RunCommand,
  createWin32SmokeOptions,
  storybook,
} from '@fluentui-react-native/storybook-desktop/config';
import { defineDesktopConfig } from '@fluentui-react-native/desktop-test/config';

import appManifest from './app.json' with { type: 'json' };

// RNSVG's WinMD must not target a newer SDK than the app. CI supplies the installed SDK.
const windowsSdkVersion = process.env.WindowsTargetPlatformVersion || '10.0.22621.0';
const windowsArgs = [
  'run-windows',
  '--sln',
  'windows/AgenticStorybook.sln',
  '--no-packager',
  '--msbuildprops',
  `WindowsTargetPlatformVersion=${windowsSdkVersion}`,
];

const win32Host = {
  component: 'AgenticStorybook',
  windowTitle: 'Agentic Components Storybook (Win32)',
} as const;

const reader = process.env.FURN_STORYBOOK_READER;
if (reader !== undefined && reader !== 'nvda' && reader !== 'narrator') {
  throw new Error('FURN_STORYBOOK_READER must be nvda or narrator.');
}
const screenReader =
  reader !== undefined
    ? ({
        provider: reader === 'nvda' ? 'nvda' : 'narrator',
        locale: 'en-US',
        profile: reader === 'nvda' ? 'furn-fixture-speech-viewer-v1' : 'furn-fixture-speech-recap-v1',
        allowAgent: process.env.FURN_STORYBOOK_ALLOW_READER_AGENT === '1',
      } as const)
    : undefined;
const ownership = screenReader ? { ownership: 'supervisor' as const } : {};

const componentDirectories = readdirSync(new NodeURL('../../packages/agentic/components/src/components/', import.meta.url), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => name)
  .sort();

function desktopComponentStories(excluded: readonly string[]): readonly string[] {
  // Metro's Storybook matcher treats a negated extglob as a prefix exclusion, unlike manifest extraction.
  const included = componentDirectories.filter((name) => !excluded.includes(name));
  return [
    'src/primitives/**/*.stories.?(ts|tsx)',
    `src/components/{${included.join(',')}}/**/*.stories.?(ts|tsx)`,
    'src/test/**/*.stories.?(ts|tsx)',
  ];
}

export default defineDesktopConfig({
  schemaVersion: 1,
  projectRoot: new URL('.', import.meta.url),
  targets: {
    macos: { host: { kind: 'react-native-test-app', renderer: 'fabric' } },
    windows: {
      host: { kind: 'react-native-test-app', renderer: 'fabric', ...ownership },
      ...(screenReader && { screenReader }),
      commands: {
        build: { command: 'rnc-cli', args: [...windowsArgs, '--no-deploy', '--no-launch'] },
        run: { command: 'rnc-cli', args: windowsArgs },
      },
    },
    win32: {
      host: { kind: 'rex', renderer: 'paper', ...win32Host, ...ownership },
      ...(screenReader && { screenReader }),
      commands: { run: createWin32RunCommand(win32Host) },
    },
  },
  reporting: { artifactsRoot: './artifacts/desktop' },
  suites: { stories: { kind: 'csf-wdio', agent: { lanes: ['accessible', 'physical'] } } },
  integration: storybook({
    storyPackages: [
      ...(screenReader ? [['.', { platforms: ['windows', 'win32'], storyPatterns: ['src/announcements.stories.tsx'] }] as const] : []),
      [
        '@fluentui-react-native/components',
        {
          // Keep the full theme gallery out of the first, cold story render.
          storyPatterns: desktopComponentStories([]),
          platformSettings: {
            windows: {
              storyPatterns: desktopComponentStories(['accordion', 'dialog', 'select', 'spin-button']),
            },
            win32: {
              storyPatterns: desktopComponentStories([
                'accordion',
                'dialog',
                'list',
                'list-item',
                'rating',
                'select',
                'slider',
                'spin-button',
              ]),
            },
          },
        },
      ],
      [
        '@fluentui-react-native/native-core',
        {
          platformSettings: {
            win32: {
              storyPatterns: ['src/legacy/**/*.stories.?(ts|tsx)'],
            },
          },
        },
      ],
    ],
    platformOptions: {
      macos: {
        nativeDriver: { application: { arguments: ['--storybook-disable-dev-loading-view'] } },
        // Native smoke builds an instance-specific bundle. Test that bundle rather than starting a second, cold Metro build at launch.
        smoke: { native: { kind: 'macos' }, metro: false },
      },
      windows: {
        smoke: createWindowsSmokeOptions({
          windowTitle: 'Agentic Components Storybook',
        }),
      },
      win32: {
        smoke: createWin32SmokeOptions({
          ...win32Host,
          testIDPrefix: appManifest.storybook.testIDPrefix,
          requiredStoryIds: ['native-callout--default', 'native-callout--placement', 'native-callout--window-commands'],
        }),
      },
    },
  }),
});
