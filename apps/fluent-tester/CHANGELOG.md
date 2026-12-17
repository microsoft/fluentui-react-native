# Change Log - @fluentui-react-native/tester

## 0.170.67

### Patch Changes

- 6a3ac91: Update the repository's macOS hosts to React Native macOS 0.81.12 and remove local patch code for fixes shipped in that release.
- Updated dependencies [cbb2b4b]
- Updated dependencies [cbb2b4b]
- Updated dependencies [6a3ac91]
  - @fluentui-react-native/native-core@0.3.0

## 0.170.66

### Patch Changes

- 60ebabf: Update React Native Test App to restore CocoaPods installation with Ruby JSON 3.x and preserve macOS Tab navigation.
- @fluentui-react-native/native-core@0.2.6

## 0.170.65

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/native-core@0.2.6

## 0.170.64

### Patch Changes

- @fluentui-react-native/native-core@0.2.5

## 0.170.63

### Patch Changes

- Updated dependencies [25b6af6]
  - @fluentui-react-native/native-core@0.2.4

## 0.170.62

### Patch Changes

- Updated dependencies [24d3972]
- Updated dependencies [c10baa5]
  - @fluentui-react-native/native-core@0.2.3

## 0.170.61

### Patch Changes

- @fluentui-react-native/native-core@0.2.2

## 0.170.60

### Patch Changes

- Updated dependencies [8574d22]
  - @fluentui-react-native/native-core@0.2.1

## 0.170.59

### Patch Changes

- fe236bf: FluentTester runs its macOS and Windows end-to-end tests through `desktop-test`: `yarn e2eprep:<platform>` prepares
  the app and `yarn e2etest:<platform>` runs the `legacy` suite from `apps/E2E`. The Windows build also registers the
  Debug package with `scripts/register-windows-app.ps1`. The Appium and WinAppDriver lanes are removed.
- e8f017c: FluentTester now hosts only macOS and Windows. Its iOS and Android host,
  native projects, and assets move to the private `legacy-mobile` app, and the
  mobile Appium E2E configurations are retired.
- fe236bf: Expose authoritative Windows accessibility help text for legacy desktop tests
  and align the FluentTester Windows SDK and launch title across native dependencies
  and the desktop harness.
- 5681dd6: Point the `react-native` export condition at `./src/index.tsx`; it referenced `./src/index.ts`, which does not exist.
- @fluentui-react-native/native-core@0.2.0

## 0.170.58

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- d690e1c: Add an application-neutral desktop-test harness with canonical app/suite
  configuration, native lifecycle ownership, standalone WDIO/Jasmine execution,
  and shared event, JSON, JUnit, console, and GitHub Actions reporting.
  
  Make Storybook an optional integration while preserving isolated callbacks,
  authenticated readiness, platform exclusions, and owned PowerShell services.
  Bind native visibility/focus to existing WDIO browsers, retain delayed-render
  waits, strengthen Windows attach identity, and forward trusted launch timeouts
  and unpackaged working directories.
  
  Expose authoritative UI Automation required-form state, preserving unsupported
  results on other providers. Adapt native checkbox/switch reads to checked state
  without changing selected semantics or legacy Appium behavior.
  
  Expose the FluentTester application's canonical desktop targets for referenced
  standalone suites without importing test or Storybook tooling into the app.
  
  Legacy desktop Appium and mobile lanes remain until native semantic parity and
  multi-day reliability qualification are complete.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [f550cfb]
- Updated dependencies [f550cfb]
- Updated dependencies [60121de]
- Updated dependencies [60121de]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
- Updated dependencies [60121de]
- Updated dependencies [f550cfb]
- Updated dependencies [27dc8eb]
- Updated dependencies [60121de]
- Updated dependencies [60121de]
  - @fluentui-react-native/native-core@0.2.0

## 0.170.57

### Patch Changes

- c547395: Move Callout and FocusZone implementations into native-core and retain the existing packages as JS-only compatibility shims under packages/shim. Native applications must directly depend on native-core and regenerate native autolinking/Pods; macOS now uses the shared FRNNativeCore pod and Windows uses one Fabric library for both components. Public APIs and native registration names are unchanged.
- Updated dependencies [c547395]
- Updated dependencies [c547395]
- Updated dependencies [c547395]
  - @fluentui-react-native/native-core@0.1.0

## 0.170.56

### Patch Changes

- 11a8381: Avoid CocoaPods Specs rate limits when installing FluentTester Apple dependencies.
- 34bdf23: Version updates for security

## 0.170.55

### Patch Changes

- 853f1fd: Moved the location of callout, with links to new location
- cbd319c: Bump package to publish via ESRP (no changes)

## 0.170.54

### Patch Changes

- 801d8b1: Switch to the released typescript 7
- 1b45589: Update dependency and tool versions
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes

## 0.170.53

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references

## 0.170.52

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- 51ee2fe: Bump win32 to 0.81
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings

## 0.170.51

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint

<!-- This log was last generated on Tue, 16 Sep 2025 18:24:03 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.170.43

Tue, 16 Sep 2025 18:24:03 GMT

### Patches

- Fix custom callout example (krsiler@microsoft.com)

## 0.170.42

Thu, 11 Sep 2025 23:57:37 GMT

### Patches

- Fix some accessibility issues in the fluent tester contextual menu section (rofang@microsoft.com)

## 0.170.41

Wed, 10 Sep 2025 22:35:57 GMT

### Patches

- Temporarily remove Dropdown test page (krsiler@microsoft.com)

## 0.170.40

Thu, 21 Aug 2025 23:55:10 GMT

### Patches

- Swap chevron to balloon to avoid icon confusion (rofang@microsoft.com)

## 0.170.38

Tue, 05 Aug 2025 18:50:41 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.170.37

Tue, 29 Jul 2025 06:35:19 GMT

### Patches

- rework jsx helpers for both new and old runtimes (jasonmo@microsoft.com)

## 0.170.31

Wed, 16 Jul 2025 20:06:46 GMT

### Patches

- create common framework-base package to share common utiltities more broadly (jasonmo@microsoft.com)

## 0.170.30

Tue, 15 Jul 2025 23:26:58 GMT

### Patches

- remove caterpillar theme (gulnazsayed@microsoft.com)
- fix repo linting with new configs and version, fixing linting errors as well (jasonmo@microsoft.com)
- fix narrator bug (gulnazsayed@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- speed up bundling and reduce bundling errors (jasonmo@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- added accessibility to icon button (gulnazsayed@microsoft.com)

## 0.170.27

Thu, 10 Jul 2025 19:20:17 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.170.26

Mon, 10 Mar 2025 20:26:46 GMT

### Patches

- Updating some rnx=kit packages (ruaraki@microsoft.com)

## 0.170.23

Mon, 10 Mar 2025 16:20:48 GMT

### Patches

- fix: Add Callout as a dependency to Fluent Tester (sanajmi@microsoft.com)

## 0.170.22

Fri, 07 Mar 2025 17:23:29 GMT

### Patches

- Expand defaultTabbableElement to accept a string corresponding a child element's nativeID (patboyd@microsoft.com)

## 0.170.21

Wed, 05 Mar 2025 01:28:08 GMT

### Patches

- update E2E test for win32 (krsiler@microsoft.com)

## 0.170.19

Tue, 11 Feb 2025 00:34:01 GMT

### Patches

- add LinkV1 to macOS test pages (krsiler@microsoft.com)

## 0.170.18

Wed, 29 Jan 2025 23:43:54 GMT

### Patches

- Add TextInput inside FocusZone case (nakambo@microsoft.com)

## 0.170.15

Thu, 16 Jan 2025 19:12:09 GMT

### Patches

- Split up checkbox tests into their own files (ruaraki@microsoft.com)
- Update type import (ruaraki@microsoft.com)
- Add new Checkbox test (ruaraki@microsoft.com)

## 0.170.10

Thu, 17 Oct 2024 23:38:00 GMT

### Patches

- Fixup Sidebar tabs in High Contrast (sanajmi@microsoft.com)

## 0.170.9

Fri, 27 Sep 2024 05:53:19 GMT

### Patches

- Callout test page additions to test new focusWindow/blurWindow APIs on MacOS (ppatboyd@outlook.com)

## 0.170.8

Thu, 26 Sep 2024 20:45:54 GMT

### Patches

- Update just-scripts, jsdom. Align wdio versions across repo (ruaraki@microsoft.com)

## 0.170.7

Tue, 24 Sep 2024 20:45:59 GMT

### Patches

- Fix build (ruaraki@microsoft.com)

## 0.170.6

Tue, 24 Sep 2024 02:12:18 GMT

### Patches

- Screenreader compatability for svg icon package test (warleu@microsoft.com)

## 0.170.3

Fri, 26 Jul 2024 16:00:07 GMT

### Patches

- Add FocusZone Grid test case (nakambo@microsoft.com)

## 0.170.1

Tue, 23 Jul 2024 16:56:54 GMT

### Patches

- Minor tweaks for Mac behavior (nakambo@microsoft.com)

## 0.170.0

Mon, 15 Jul 2024 20:20:33 GMT

### Minor changes

- Enable inline link support for win32 (ruaraki@microsoft.com)

## 0.169.7

Fri, 12 Jul 2024 17:42:46 GMT

### Patches

- Add support for text variants and LinkV1 on windows (30809111+acoates-ms@users.noreply.github.com)

## 0.169.0

Tue, 21 May 2024 20:54:23 GMT

### Minor changes

- Remove unnecessary code in tsconfig (safreibe@microsoft.com)

## 0.168.7

Wed, 08 May 2024 16:21:26 GMT

### Patches

- added accessibilityDescription to test (gulnazsayed@microsoft.com)

## 0.168.4

Thu, 25 Apr 2024 17:25:56 GMT

### Patches

- added accessiblity labels on icons (gulnazsayed@microsoft.com)

## 0.168.1

Fri, 12 Apr 2024 21:02:39 GMT

### Patches

- chore: Update react-native-svg to 15.1.0 (sanajmi@microsoft.com)

## 0.168.0

Thu, 11 Apr 2024 18:08:39 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.167.32

Fri, 29 Mar 2024 18:07:00 GMT

### Patches

- Use codegenNativeComponent so JS View configs can be generated for all native components (30809111+acoates-ms@users.noreply.github.com)

## 0.167.31

Fri, 29 Mar 2024 00:57:12 GMT

### Patches

- Add new Overflow example for dynamic addition / removal of items. (winlarry@microsoft.com)

## 0.167.30

Wed, 27 Mar 2024 00:51:04 GMT

### Patches

- Update used versions of packages and yarn dedupe (ruaraki@microsoft.com)

## 0.167.28

Tue, 26 Mar 2024 01:03:36 GMT

### Patches

- Remove use of findNodeHandle (30809111+acoates-ms@users.noreply.github.com)

## 0.167.26

Wed, 20 Mar 2024 22:58:12 GMT

### Patches

- Add Overflow E2E test section. (winlarry@microsoft.com)

## 0.167.21

Fri, 15 Mar 2024 20:38:11 GMT

### Patches

- set directionalHint on MenuPopover from user props (krsiler@microsoft.com)

## 0.167.20

Fri, 15 Mar 2024 16:26:21 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.167.19

Thu, 14 Mar 2024 22:02:05 GMT

### Patches

- Add Overflow page (winlarry@microsoft.com)

## 0.167.14

Fri, 01 Mar 2024 20:39:12 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.167.13

Fri, 01 Mar 2024 01:04:36 GMT

### Patches

- fix menu group accessibility (krsiler@microsoft.com)
- Bump @fluentui-react-native/menu to v1.12.20

## 0.167.12

Fri, 23 Feb 2024 23:29:38 GMT

### Patches

- change dependencies (ruaraki@microsoft.com)

## 0.167.11

Fri, 23 Feb 2024 03:22:29 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.11.10
- Bump @fluentui-react-native/badge to v0.8.10
- Bump @fluentui-react-native/button to v0.36.12
- Bump @fluentui-react-native/chip to v0.3.10
- Bump @fluentui-react-native/divider to v0.6.10
- Bump @fluentui-react-native/drawer to v0.3.9
- Bump @fluentui-react-native/dropdown to v0.9.13
- Bump @fluentui-react-native/experimental-checkbox to v0.16.9
- Bump @fluentui-react-native/experimental-menu-button to v0.9.14
- Bump @fluentui-react-native/experimental-shadow to v0.5.9
- Bump @fluentui-react-native/experimental-text to v0.14.9
- Bump @fluentui-react-native/icon to v0.20.10
- Bump @fluentui-react-native/input to v0.6.0
- Bump @fluentui-react-native/interactive-hooks to v0.26.0
- Bump @fluentui-react-native/menu to v1.12.19
- Bump @fluentui-react-native/notification to v0.24.12
- Bump @fluentui-react-native/radio-group to v0.20.11
- Bump @fluentui-react-native/spinner to v0.8.9
- Bump @fluentui-react-native/stack to v0.9.9
- Bump @fluentui-react-native/switch to v0.12.9
- Bump @fluentui-react-native/tablist to v0.5.16
- Bump @fluentui-react-native/text to v0.22.9
- Bump @fluentui-react-native/tooltip to v0.2.12
- Bump @fluentui/react-native to v0.40.4
- Bump @fluentui-react-native/focus-zone to v0.16.9

## 0.167.10

Thu, 22 Feb 2024 23:27:43 GMT

### Patches

- Rework package json version notation (rofang@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.24.2
- Bump @fluentui-react-native/apple-theme to v0.27.2
- Bump @fluentui-react-native/avatar to v1.11.9
- Bump @fluentui-react-native/badge to v0.8.9
- Bump @fluentui-react-native/button to v0.36.11
- Bump @fluentui-react-native/chip to v0.3.9
- Bump @fluentui-react-native/default-theme to v0.25.2
- Bump @fluentui-react-native/divider to v0.6.9
- Bump @fluentui-react-native/drawer to v0.3.8
- Bump @fluentui-react-native/dropdown to v0.9.12
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.8
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.8
- Bump @fluentui-react-native/experimental-avatar to v0.20.8
- Bump @fluentui-react-native/experimental-checkbox to v0.16.8
- Bump @fluentui-react-native/experimental-expander to v0.7.8
- Bump @fluentui-react-native/experimental-menu-button to v0.9.13
- Bump @fluentui-react-native/experimental-shadow to v0.5.8
- Bump @fluentui-react-native/experimental-shimmer to v0.12.10
- Bump @fluentui-react-native/experimental-text to v0.14.8
- Bump @fluentui-react-native/framework to v0.13.7
- Bump @fluentui-react-native/icon to v0.20.9
- Bump @fluentui-react-native/input to v0.5.9
- Bump @fluentui-react-native/interactive-hooks to v0.25.8
- Bump @fluentui-react-native/menu to v1.12.18
- Bump @fluentui-react-native/notification to v0.24.11
- Bump @fluentui-react-native/radio-group to v0.20.10
- Bump @fluentui-react-native/separator to v0.17.8
- Bump @fluentui-react-native/spinner to v0.8.8
- Bump @fluentui-react-native/stack to v0.9.8
- Bump @fluentui-react-native/switch to v0.12.8
- Bump @fluentui-react-native/tablist to v0.5.15
- Bump @fluentui-react-native/text to v0.22.8
- Bump @fluentui-react-native/theme to v0.10.7
- Bump @fluentui-react-native/theme-tokens to v0.26.6
- Bump @fluentui-react-native/theming-utils to v0.25.6
- Bump @fluentui-react-native/tooltip to v0.2.11
- Bump @fluentui-react-native/vibrancy-view to v0.1.1
- Bump @fluentui-react-native/win32-theme to v0.33.2
- Bump @fluentui/react-native to v0.40.3
- Bump @fluentui-react-native/focus-zone to v0.16.8

## 0.167.9

Wed, 21 Feb 2024 22:10:45 GMT

### Patches

- exclude dividers from n of m in MenuGroup (krsiler@microsoft.com)
- Bump @fluentui-react-native/menu to v1.12.17

## 0.167.8

Tue, 20 Feb 2024 22:24:35 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.12.16

## 0.167.7

Thu, 15 Feb 2024 23:41:23 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.12.15

## 0.167.6

Sat, 03 Feb 2024 02:29:49 GMT

### Patches

- Use Correct checkmarkPadding for MenuItemCheckbox (julio.rocha@microsoft.com)
- Bump @fluentui-react-native/menu to v1.12.14

## 0.167.5

Fri, 02 Feb 2024 20:10:50 GMT

### Patches

- [CI] Fix react-native-test-app and react-native-macos not upgrading (sanajmi@microsoft.com)

## 0.167.4

Thu, 01 Feb 2024 20:54:31 GMT

### Patches

- fix rtl bug in macos callout/menu controls going offscreen (7664112+FalseLobster@users.noreply.github.com)
- Bump @fluentui-react-native/dropdown to v0.9.11
- Bump @fluentui-react-native/experimental-menu-button to v0.9.12
- Bump @fluentui-react-native/menu to v1.12.13
- Bump @fluentui-react-native/tooltip to v0.2.10
- Bump @fluentui/react-native to v0.40.2

## 0.167.3

Fri, 26 Jan 2024 19:34:00 GMT

### Patches

- Update statuses for components (ruaraki@microsoft.com)

## 0.167.2

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.24.1
- Bump @fluentui-react-native/apple-theme to v0.27.1
- Bump @fluentui-react-native/avatar to v1.11.8
- Bump @fluentui-react-native/badge to v0.8.8
- Bump @fluentui-react-native/button to v0.36.10
- Bump @fluentui-react-native/chip to v0.3.8
- Bump @fluentui-react-native/default-theme to v0.25.1
- Bump @fluentui-react-native/divider to v0.6.8
- Bump @fluentui-react-native/drawer to v0.3.7
- Bump @fluentui-react-native/dropdown to v0.9.10
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.7
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.7
- Bump @fluentui-react-native/experimental-avatar to v0.20.7
- Bump @fluentui-react-native/experimental-checkbox to v0.16.7
- Bump @fluentui-react-native/experimental-expander to v0.7.7
- Bump @fluentui-react-native/experimental-menu-button to v0.9.11
- Bump @fluentui-react-native/experimental-shadow to v0.5.7
- Bump @fluentui-react-native/experimental-shimmer to v0.12.9
- Bump @fluentui-react-native/experimental-text to v0.14.7
- Bump @fluentui-react-native/framework to v0.13.6
- Bump @fluentui-react-native/icon to v0.20.8
- Bump @fluentui-react-native/input to v0.5.8
- Bump @fluentui-react-native/interactive-hooks to v0.25.7
- Bump @fluentui-react-native/menu to v1.12.12
- Bump @fluentui-react-native/notification to v0.24.10
- Bump @fluentui-react-native/radio-group to v0.20.9
- Bump @fluentui-react-native/separator to v0.17.7
- Bump @fluentui-react-native/spinner to v0.8.7
- Bump @fluentui-react-native/stack to v0.9.7
- Bump @fluentui-react-native/switch to v0.12.7
- Bump @fluentui-react-native/tablist to v0.5.14
- Bump @fluentui-react-native/text to v0.22.7
- Bump @fluentui-react-native/theme to v0.10.6
- Bump @fluentui-react-native/tooltip to v0.2.9
- Bump @fluentui-react-native/win32-theme to v0.33.1
- Bump @fluentui/react-native to v0.40.1
- Bump @fluentui-react-native/focus-zone to v0.16.7

## 0.167.1

Fri, 19 Jan 2024 16:18:22 GMT

### Patches

- use themed colors for FocusTrapZone test (krsiler@microsoft.com)

## 0.167.0

Wed, 17 Jan 2024 01:26:39 GMT

### Minor changes

- Remove Tabs and Experimental Tabs test pages (winlarry@microsoft.com)
- Bump @fluentui/react-native to v0.40.0

## 0.166.0

Wed, 10 Jan 2024 20:27:23 GMT

### Minor changes

- Update to react-native-test-app 3.0.0 (sanajmi@microsoft.com)

## 0.165.2

Wed, 10 Jan 2024 19:28:16 GMT

### Patches

- Bump @fluentui-react-native/radio-group to v0.20.8
- Bump @fluentui/react-native to v0.39.13

## 0.165.1

Tue, 09 Jan 2024 20:05:27 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.5.13

## 0.165.0

Thu, 04 Jan 2024 21:06:26 GMT

### Minor changes

- Remove unused colors (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.24.0
- Bump @fluentui-react-native/apple-theme to v0.27.0
- Bump @fluentui-react-native/avatar to v1.11.7
- Bump @fluentui-react-native/badge to v0.8.7
- Bump @fluentui-react-native/button to v0.36.9
- Bump @fluentui-react-native/chip to v0.3.7
- Bump @fluentui-react-native/default-theme to v0.25.0
- Bump @fluentui-react-native/divider to v0.6.7
- Bump @fluentui-react-native/drawer to v0.3.6
- Bump @fluentui-react-native/dropdown to v0.9.9
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.6
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.6
- Bump @fluentui-react-native/experimental-avatar to v0.20.6
- Bump @fluentui-react-native/experimental-checkbox to v0.16.6
- Bump @fluentui-react-native/experimental-expander to v0.7.6
- Bump @fluentui-react-native/experimental-menu-button to v0.9.10
- Bump @fluentui-react-native/experimental-shadow to v0.5.6
- Bump @fluentui-react-native/experimental-shimmer to v0.12.8
- Bump @fluentui-react-native/experimental-tabs to v0.10.7
- Bump @fluentui-react-native/experimental-text to v0.14.6
- Bump @fluentui-react-native/framework to v0.13.5
- Bump @fluentui-react-native/icon to v0.20.7
- Bump @fluentui-react-native/input to v0.5.7
- Bump @fluentui-react-native/interactive-hooks to v0.25.6
- Bump @fluentui-react-native/menu to v1.12.11
- Bump @fluentui-react-native/notification to v0.24.9
- Bump @fluentui-react-native/radio-group to v0.20.7
- Bump @fluentui-react-native/separator to v0.17.6
- Bump @fluentui-react-native/spinner to v0.8.6
- Bump @fluentui-react-native/stack to v0.9.6
- Bump @fluentui-react-native/switch to v0.12.6
- Bump @fluentui-react-native/tablist to v0.5.12
- Bump @fluentui-react-native/text to v0.22.6
- Bump @fluentui-react-native/theme to v0.10.5
- Bump @fluentui-react-native/theme-tokens to v0.26.5
- Bump @fluentui-react-native/theme-types to v0.38.0
- Bump @fluentui-react-native/theming-utils to v0.25.5
- Bump @fluentui-react-native/tooltip to v0.2.8
- Bump @fluentui-react-native/win32-theme to v0.33.0
- Bump @fluentui/react-native to v0.39.12
- Bump @fluentui-react-native/focus-zone to v0.16.6

## 0.164.0

Thu, 04 Jan 2024 01:35:42 GMT

### Minor changes

- Delete unused colors (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.23.0
- Bump @fluentui-react-native/apple-theme to v0.26.0
- Bump @fluentui-react-native/avatar to v1.11.6
- Bump @fluentui-react-native/badge to v0.8.6
- Bump @fluentui-react-native/button to v0.36.8
- Bump @fluentui-react-native/chip to v0.3.6
- Bump @fluentui-react-native/default-theme to v0.24.0
- Bump @fluentui-react-native/divider to v0.6.6
- Bump @fluentui-react-native/drawer to v0.3.5
- Bump @fluentui-react-native/dropdown to v0.9.8
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.5
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.5
- Bump @fluentui-react-native/experimental-avatar to v0.20.5
- Bump @fluentui-react-native/experimental-checkbox to v0.16.5
- Bump @fluentui-react-native/experimental-expander to v0.7.5
- Bump @fluentui-react-native/experimental-menu-button to v0.9.9
- Bump @fluentui-react-native/experimental-shadow to v0.5.5
- Bump @fluentui-react-native/experimental-shimmer to v0.12.7
- Bump @fluentui-react-native/experimental-tabs to v0.10.6
- Bump @fluentui-react-native/experimental-text to v0.14.5
- Bump @fluentui-react-native/framework to v0.13.4
- Bump @fluentui-react-native/icon to v0.20.6
- Bump @fluentui-react-native/input to v0.5.6
- Bump @fluentui-react-native/interactive-hooks to v0.25.5
- Bump @fluentui-react-native/menu to v1.12.10
- Bump @fluentui-react-native/notification to v0.24.8
- Bump @fluentui-react-native/radio-group to v0.20.6
- Bump @fluentui-react-native/separator to v0.17.5
- Bump @fluentui-react-native/spinner to v0.8.5
- Bump @fluentui-react-native/stack to v0.9.5
- Bump @fluentui-react-native/switch to v0.12.5
- Bump @fluentui-react-native/tablist to v0.5.11
- Bump @fluentui-react-native/text to v0.22.5
- Bump @fluentui-react-native/theme to v0.10.4
- Bump @fluentui-react-native/theme-tokens to v0.26.4
- Bump @fluentui-react-native/theme-types to v0.37.0
- Bump @fluentui-react-native/theming-utils to v0.25.4
- Bump @fluentui-react-native/tooltip to v0.2.7
- Bump @fluentui-react-native/win32-theme to v0.32.0
- Bump @fluentui/react-native to v0.39.11
- Bump @fluentui-react-native/focus-zone to v0.16.5

## 0.163.2

Wed, 03 Jan 2024 22:31:48 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.12.9

## 0.163.1

Wed, 03 Jan 2024 02:03:20 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.9.8
- Bump @fluentui/react-native to v0.39.10

## 0.163.0

Wed, 03 Jan 2024 00:15:19 GMT

### Minor changes

- Remove unused colors (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.22.0
- Bump @fluentui-react-native/apple-theme to v0.25.0
- Bump @fluentui-react-native/avatar to v1.11.5
- Bump @fluentui-react-native/badge to v0.8.5
- Bump @fluentui-react-native/button to v0.36.7
- Bump @fluentui-react-native/chip to v0.3.5
- Bump @fluentui-react-native/default-theme to v0.23.0
- Bump @fluentui-react-native/divider to v0.6.5
- Bump @fluentui-react-native/drawer to v0.3.4
- Bump @fluentui-react-native/dropdown to v0.9.7
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.4
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.4
- Bump @fluentui-react-native/experimental-avatar to v0.20.4
- Bump @fluentui-react-native/experimental-checkbox to v0.16.4
- Bump @fluentui-react-native/experimental-expander to v0.7.4
- Bump @fluentui-react-native/experimental-menu-button to v0.9.7
- Bump @fluentui-react-native/experimental-shadow to v0.5.4
- Bump @fluentui-react-native/experimental-shimmer to v0.12.6
- Bump @fluentui-react-native/experimental-tabs to v0.10.5
- Bump @fluentui-react-native/experimental-text to v0.14.4
- Bump @fluentui-react-native/framework to v0.13.3
- Bump @fluentui-react-native/icon to v0.20.5
- Bump @fluentui-react-native/input to v0.5.5
- Bump @fluentui-react-native/interactive-hooks to v0.25.4
- Bump @fluentui-react-native/menu to v1.12.8
- Bump @fluentui-react-native/notification to v0.24.7
- Bump @fluentui-react-native/radio-group to v0.20.5
- Bump @fluentui-react-native/separator to v0.17.4
- Bump @fluentui-react-native/spinner to v0.8.4
- Bump @fluentui-react-native/stack to v0.9.4
- Bump @fluentui-react-native/switch to v0.12.4
- Bump @fluentui-react-native/tablist to v0.5.10
- Bump @fluentui-react-native/text to v0.22.4
- Bump @fluentui-react-native/theme to v0.10.3
- Bump @fluentui-react-native/theme-tokens to v0.26.3
- Bump @fluentui-react-native/theme-types to v0.36.0
- Bump @fluentui-react-native/theming-utils to v0.25.3
- Bump @fluentui-react-native/tooltip to v0.2.6
- Bump @fluentui-react-native/win32-theme to v0.31.0
- Bump @fluentui/react-native to v0.39.9
- Bump @fluentui-react-native/focus-zone to v0.16.4

## 0.162.1

Sat, 30 Dec 2023 02:10:31 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.9.6
- Bump @fluentui/react-native to v0.39.8

## 0.162.0

Thu, 21 Dec 2023 01:31:00 GMT

### Minor changes

- Remove unused colors (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.21.0
- Bump @fluentui-react-native/apple-theme to v0.24.0
- Bump @fluentui-react-native/avatar to v1.11.4
- Bump @fluentui-react-native/badge to v0.8.4
- Bump @fluentui-react-native/button to v0.36.6
- Bump @fluentui-react-native/chip to v0.3.4
- Bump @fluentui-react-native/default-theme to v0.22.0
- Bump @fluentui-react-native/divider to v0.6.4
- Bump @fluentui-react-native/drawer to v0.3.3
- Bump @fluentui-react-native/dropdown to v0.9.6
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.3
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.3
- Bump @fluentui-react-native/experimental-avatar to v0.20.3
- Bump @fluentui-react-native/experimental-checkbox to v0.16.3
- Bump @fluentui-react-native/experimental-expander to v0.7.3
- Bump @fluentui-react-native/experimental-menu-button to v0.9.5
- Bump @fluentui-react-native/experimental-shadow to v0.5.3
- Bump @fluentui-react-native/experimental-shimmer to v0.12.5
- Bump @fluentui-react-native/experimental-tabs to v0.10.4
- Bump @fluentui-react-native/experimental-text to v0.14.3
- Bump @fluentui-react-native/framework to v0.13.2
- Bump @fluentui-react-native/icon to v0.20.4
- Bump @fluentui-react-native/input to v0.5.4
- Bump @fluentui-react-native/interactive-hooks to v0.25.3
- Bump @fluentui-react-native/menu to v1.12.7
- Bump @fluentui-react-native/notification to v0.24.6
- Bump @fluentui-react-native/radio-group to v0.20.4
- Bump @fluentui-react-native/separator to v0.17.3
- Bump @fluentui-react-native/spinner to v0.8.3
- Bump @fluentui-react-native/stack to v0.9.3
- Bump @fluentui-react-native/switch to v0.12.3
- Bump @fluentui-react-native/tablist to v0.5.9
- Bump @fluentui-react-native/text to v0.22.3
- Bump @fluentui-react-native/theme to v0.10.2
- Bump @fluentui-react-native/theme-tokens to v0.26.2
- Bump @fluentui-react-native/theme-types to v0.35.0
- Bump @fluentui-react-native/theming-utils to v0.25.2
- Bump @fluentui-react-native/tooltip to v0.2.5
- Bump @fluentui-react-native/win32-theme to v0.30.0
- Bump @fluentui/react-native to v0.39.7
- Bump @fluentui-react-native/focus-zone to v0.16.3

## 0.161.2

Wed, 20 Dec 2023 21:12:30 GMT

### Patches

- [Apple] Various podfile fixes (sanajmi@microsoft.com)

## 0.161.1

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.23.1
- Bump @fluentui-react-native/avatar to v1.11.3
- Bump @fluentui-react-native/badge to v0.8.3
- Bump @fluentui-react-native/button to v0.36.5
- Bump @fluentui-react-native/chip to v0.3.3
- Bump @fluentui-react-native/default-theme to v0.21.1
- Bump @fluentui-react-native/divider to v0.6.3
- Bump @fluentui-react-native/drawer to v0.3.2
- Bump @fluentui-react-native/dropdown to v0.9.5
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.2
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.2
- Bump @fluentui-react-native/experimental-avatar to v0.20.2
- Bump @fluentui-react-native/experimental-checkbox to v0.16.2
- Bump @fluentui-react-native/experimental-expander to v0.7.2
- Bump @fluentui-react-native/experimental-menu-button to v0.9.4
- Bump @fluentui-react-native/experimental-shadow to v0.5.2
- Bump @fluentui-react-native/experimental-shimmer to v0.12.4
- Bump @fluentui-react-native/experimental-tabs to v0.10.3
- Bump @fluentui-react-native/experimental-text to v0.14.2
- Bump @fluentui-react-native/framework to v0.13.1
- Bump @fluentui-react-native/icon to v0.20.3
- Bump @fluentui-react-native/input to v0.5.3
- Bump @fluentui-react-native/interactive-hooks to v0.25.2
- Bump @fluentui-react-native/menu to v1.12.6
- Bump @fluentui-react-native/notification to v0.24.5
- Bump @fluentui-react-native/radio-group to v0.20.3
- Bump @fluentui-react-native/separator to v0.17.2
- Bump @fluentui-react-native/spinner to v0.8.2
- Bump @fluentui-react-native/stack to v0.9.2
- Bump @fluentui-react-native/switch to v0.12.2
- Bump @fluentui-react-native/tablist to v0.5.8
- Bump @fluentui-react-native/text to v0.22.2
- Bump @fluentui-react-native/tooltip to v0.2.4
- Bump @fluentui-react-native/win32-theme to v0.29.1
- Bump @fluentui/react-native to v0.39.6
- Bump @fluentui-react-native/focus-zone to v0.16.2

## 0.161.0

Wed, 20 Dec 2023 00:05:24 GMT

### Minor changes

- Delete unused colors (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.20.0
- Bump @fluentui-react-native/apple-theme to v0.23.0
- Bump @fluentui-react-native/avatar to v1.11.2
- Bump @fluentui-react-native/badge to v0.8.2
- Bump @fluentui-react-native/button to v0.36.4
- Bump @fluentui-react-native/chip to v0.3.2
- Bump @fluentui-react-native/default-theme to v0.21.0
- Bump @fluentui-react-native/divider to v0.6.2
- Bump @fluentui-react-native/drawer to v0.3.1
- Bump @fluentui-react-native/dropdown to v0.9.4
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.1
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.1
- Bump @fluentui-react-native/experimental-avatar to v0.20.1
- Bump @fluentui-react-native/experimental-checkbox to v0.16.1
- Bump @fluentui-react-native/experimental-expander to v0.7.1
- Bump @fluentui-react-native/experimental-menu-button to v0.9.3
- Bump @fluentui-react-native/experimental-shadow to v0.5.1
- Bump @fluentui-react-native/experimental-shimmer to v0.12.3
- Bump @fluentui-react-native/experimental-tabs to v0.10.2
- Bump @fluentui-react-native/experimental-text to v0.14.1
- Bump @fluentui-react-native/framework to v0.13.0
- Bump @fluentui-react-native/icon to v0.20.2
- Bump @fluentui-react-native/input to v0.5.2
- Bump @fluentui-react-native/interactive-hooks to v0.25.1
- Bump @fluentui-react-native/menu to v1.12.5
- Bump @fluentui-react-native/notification to v0.24.4
- Bump @fluentui-react-native/radio-group to v0.20.2
- Bump @fluentui-react-native/separator to v0.17.1
- Bump @fluentui-react-native/spinner to v0.8.1
- Bump @fluentui-react-native/stack to v0.9.1
- Bump @fluentui-react-native/switch to v0.12.1
- Bump @fluentui-react-native/tablist to v0.5.7
- Bump @fluentui-react-native/text to v0.22.1
- Bump @fluentui-react-native/theme to v0.10.1
- Bump @fluentui-react-native/theme-tokens to v0.26.1
- Bump @fluentui-react-native/theme-types to v0.34.0
- Bump @fluentui-react-native/theming-utils to v0.25.1
- Bump @fluentui-react-native/tooltip to v0.2.3
- Bump @fluentui-react-native/win32-theme to v0.29.0
- Bump @fluentui/react-native to v0.39.5
- Bump @fluentui-react-native/focus-zone to v0.16.1

## 0.160.7

Tue, 19 Dec 2023 21:03:38 GMT

### Patches

- Bump @fluentui-react-native/experimental-shimmer to v0.12.2
- Bump @fluentui-react-native/tablist to v0.5.6

## 0.160.6

Tue, 19 Dec 2023 20:00:03 GMT

### Patches

- Bump @fluentui-react-native/button to v0.36.3
- Bump @fluentui-react-native/dropdown to v0.9.3
- Bump @fluentui-react-native/experimental-menu-button to v0.9.2
- Bump @fluentui-react-native/menu to v1.12.4
- Bump @fluentui-react-native/notification to v0.24.3
- Bump @fluentui-react-native/tooltip to v0.2.2
- Bump @fluentui/react-native to v0.39.4

## 0.160.5

Fri, 15 Dec 2023 19:01:28 GMT

### Patches

- Increase border radius of one Shimmer test case (adgleitm@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.12.1

## 0.160.4

Thu, 14 Dec 2023 18:50:21 GMT

### Patches

- Bump @fluentui-react-native/radio-group to v0.20.1
- Bump @fluentui/react-native to v0.39.3

## 0.160.3

Thu, 14 Dec 2023 00:40:41 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.5.5

## 0.160.2

Wed, 13 Dec 2023 18:47:39 GMT

### Patches

- Fix RTL styling on win32 (winlarry@microsoft.com)
- Bump @fluentui-react-native/tablist to v0.5.4

## 0.160.1

Wed, 06 Dec 2023 22:21:57 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.11.1
- Bump @fluentui-react-native/badge to v0.8.1
- Bump @fluentui-react-native/button to v0.36.2
- Bump @fluentui-react-native/chip to v0.3.1
- Bump @fluentui-react-native/divider to v0.6.1
- Bump @fluentui-react-native/dropdown to v0.9.2
- Bump @fluentui-react-native/experimental-menu-button to v0.9.1
- Bump @fluentui-react-native/experimental-tabs to v0.10.1
- Bump @fluentui-react-native/icon to v0.20.1
- Bump @fluentui-react-native/input to v0.5.1
- Bump @fluentui-react-native/menu to v1.12.3
- Bump @fluentui-react-native/notification to v0.24.2
- Bump @fluentui-react-native/tablist to v0.5.3
- Bump @fluentui-react-native/tooltip to v0.2.1
- Bump @fluentui/react-native to v0.39.2

## 0.160.0

Tue, 05 Dec 2023 00:56:17 GMT

### Minor changes

- Delete files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.9.0

## 0.159.3

Mon, 04 Dec 2023 22:05:01 GMT

### Patches

- update versions to match NPM (krsiler@microsoft.com)
- fix HC on button text (krsiler@microsoft.com)

## 0.159.0

Thu, 30 Nov 2023 21:40:35 GMT

### Minor changes

- adding tests for new component (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/tooltip to v0.2.0

## 0.158.4

Thu, 30 Nov 2023 19:44:57 GMT

### Patches

- alwaysShowToolTip prop (rofang@microsoft.com)
- Bump @fluentui-react-native/button to v0.36.1
- Bump @fluentui-react-native/dropdown to v0.9.1
- Bump @fluentui-react-native/experimental-button to v0.19.1
- Bump @fluentui-react-native/experimental-menu-button to v0.8.1
- Bump @fluentui-react-native/menu to v1.12.2
- Bump @fluentui-react-native/notification to v0.24.1
- Bump @fluentui/react-native to v0.39.1

## 0.158.3

Wed, 29 Nov 2023 19:35:13 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.5.2

## 0.158.2

Tue, 21 Nov 2023 18:57:38 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.12.1

## 0.158.1

Mon, 13 Nov 2023 19:40:23 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.5.1

## 0.158.0

Thu, 09 Nov 2023 02:39:10 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/android-theme to v0.19.0
- Bump @fluentui-react-native/apple-theme to v0.22.0
- Bump @fluentui-react-native/avatar to v1.11.0
- Bump @fluentui-react-native/badge to v0.8.0
- Bump @fluentui-react-native/button to v0.36.0
- Bump @fluentui-react-native/chip to v0.3.0
- Bump @fluentui-react-native/default-theme to v0.20.0
- Bump @fluentui-react-native/divider to v0.6.0
- Bump @fluentui-react-native/drawer to v0.3.0
- Bump @fluentui-react-native/dropdown to v0.9.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.9.0
- Bump @fluentui-react-native/experimental-appearance-additions to v0.6.0
- Bump @fluentui-react-native/experimental-avatar to v0.20.0
- Bump @fluentui-react-native/experimental-button to v0.19.0
- Bump @fluentui-react-native/experimental-checkbox to v0.16.0
- Bump @fluentui-react-native/experimental-expander to v0.7.0
- Bump @fluentui-react-native/experimental-menu-button to v0.8.0
- Bump @fluentui-react-native/experimental-native-date-picker to v0.10.0
- Bump @fluentui-react-native/experimental-shadow to v0.5.0
- Bump @fluentui-react-native/experimental-shimmer to v0.12.0
- Bump @fluentui-react-native/experimental-tabs to v0.10.0
- Bump @fluentui-react-native/experimental-text to v0.14.0
- Bump @fluentui-react-native/framework to v0.12.0
- Bump @fluentui-react-native/icon to v0.20.0
- Bump @fluentui-react-native/input to v0.5.0
- Bump @fluentui-react-native/interactive-hooks to v0.25.0
- Bump @fluentui-react-native/menu to v1.12.0
- Bump @fluentui-react-native/merge-props to v0.8.0
- Bump @fluentui-react-native/notification to v0.24.0
- Bump @fluentui-react-native/radio-group to v0.20.0
- Bump @fluentui-react-native/separator to v0.17.0
- Bump @fluentui-react-native/spinner to v0.8.0
- Bump @fluentui-react-native/stack to v0.9.0
- Bump @fluentui-react-native/switch to v0.12.0
- Bump @fluentui-react-native/tablist to v0.5.0
- Bump @fluentui-react-native/text to v0.22.0
- Bump @fluentui-react-native/theme to v0.10.0
- Bump @fluentui-react-native/theme-tokens to v0.26.0
- Bump @fluentui-react-native/theme-types to v0.33.0
- Bump @fluentui-react-native/themed-stylesheet to v1.6.0
- Bump @fluentui-react-native/theming-utils to v0.25.0
- Bump @fluentui-react-native/vibrancy-view to v0.1.0
- Bump @fluentui-react-native/win32-theme to v0.28.0
- Bump @fluentui/react-native to v0.39.0
- Bump @fluentui-react-native/focus-zone to v0.16.0

## 0.157.10

Tue, 07 Nov 2023 20:20:35 GMT

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.18.9
- Bump @fluentui-react-native/apple-theme to v0.21.13
- Bump @fluentui-react-native/avatar to v1.10.18
- Bump @fluentui-react-native/badge to v0.7.14
- Bump @fluentui-react-native/button to v0.35.11
- Bump @fluentui-react-native/chip to v0.2.9
- Bump @fluentui-react-native/default-theme to v0.19.11
- Bump @fluentui-react-native/divider to v0.5.16
- Bump @fluentui-react-native/drawer to v0.2.13
- Bump @fluentui-react-native/dropdown to v0.8.29
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.12
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.12
- Bump @fluentui-react-native/experimental-avatar to v0.19.11
- Bump @fluentui-react-native/experimental-button to v0.18.22
- Bump @fluentui-react-native/experimental-checkbox to v0.15.17
- Bump @fluentui-react-native/experimental-expander to v0.6.13
- Bump @fluentui-react-native/experimental-menu-button to v0.7.31
- Bump @fluentui-react-native/experimental-shadow to v0.4.12
- Bump @fluentui-react-native/experimental-shimmer to v0.11.6
- Bump @fluentui-react-native/experimental-tabs to v0.9.21
- Bump @fluentui-react-native/experimental-text to v0.13.14
- Bump @fluentui-react-native/framework to v0.11.10
- Bump @fluentui-react-native/icon to v0.19.16
- Bump @fluentui-react-native/input to v0.4.9
- Bump @fluentui-react-native/interactive-hooks to v0.24.12
- Bump @fluentui-react-native/menu to v1.11.30
- Bump @fluentui-react-native/notification to v0.23.22
- Bump @fluentui-react-native/radio-group to v0.19.9
- Bump @fluentui-react-native/separator to v0.16.10
- Bump @fluentui-react-native/spinner to v0.7.15
- Bump @fluentui-react-native/stack to v0.8.16
- Bump @fluentui-react-native/switch to v0.11.7
- Bump @fluentui-react-native/tablist to v0.4.10
- Bump @fluentui-react-native/text to v0.21.14
- Bump @fluentui-react-native/theme to v0.9.4
- Bump @fluentui-react-native/theme-tokens to v0.25.4
- Bump @fluentui-react-native/theme-types to v0.32.3
- Bump @fluentui-react-native/theming-utils to v0.24.7
- Bump @fluentui-react-native/win32-theme to v0.27.10
- Bump @fluentui/react-native to v0.38.6
- Bump @fluentui-react-native/focus-zone to v0.15.0

## 0.157.8

Tue, 31 Oct 2023 19:11:10 GMT

### Patches

- Add test and a tiny bit of cleanup (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.7.29
- Bump @fluentui-react-native/experimental-tabs to v0.9.19
- Bump @fluentui-react-native/menu to v1.11.28
- Bump @fluentui-react-native/radio-group to v0.19.7
- Bump @fluentui-react-native/tablist to v0.4.8
- Bump @fluentui/react-native to v0.38.4
- Bump @fluentui-react-native/focus-zone to v0.13.3

## 0.157.7

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.18.7
- Bump @fluentui-react-native/apple-theme to v0.21.11
- Bump @fluentui-react-native/avatar to v1.10.16
- Bump @fluentui-react-native/badge to v0.7.12
- Bump @fluentui-react-native/button to v0.35.9
- Bump @fluentui-react-native/chip to v0.2.7
- Bump @fluentui-react-native/default-theme to v0.19.9
- Bump @fluentui-react-native/divider to v0.5.14
- Bump @fluentui-react-native/drawer to v0.2.11
- Bump @fluentui-react-native/dropdown to v0.8.27
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.10
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.10
- Bump @fluentui-react-native/experimental-avatar to v0.19.9
- Bump @fluentui-react-native/experimental-button to v0.18.20
- Bump @fluentui-react-native/experimental-checkbox to v0.15.15
- Bump @fluentui-react-native/experimental-expander to v0.6.11
- Bump @fluentui-react-native/experimental-menu-button to v0.7.28
- Bump @fluentui-react-native/experimental-shadow to v0.4.10
- Bump @fluentui-react-native/experimental-shimmer to v0.11.4
- Bump @fluentui-react-native/experimental-tabs to v0.9.18
- Bump @fluentui-react-native/experimental-text to v0.13.12
- Bump @fluentui-react-native/framework to v0.11.8
- Bump @fluentui-react-native/icon to v0.19.14
- Bump @fluentui-react-native/input to v0.4.7
- Bump @fluentui-react-native/interactive-hooks to v0.24.10
- Bump @fluentui-react-native/menu to v1.11.27
- Bump @fluentui-react-native/notification to v0.23.20
- Bump @fluentui-react-native/radio-group to v0.19.6
- Bump @fluentui-react-native/separator to v0.16.8
- Bump @fluentui-react-native/spinner to v0.7.13
- Bump @fluentui-react-native/stack to v0.8.14
- Bump @fluentui-react-native/switch to v0.11.5
- Bump @fluentui-react-native/tablist to v0.4.7
- Bump @fluentui-react-native/text to v0.21.12
- Bump @fluentui-react-native/theme to v0.9.2
- Bump @fluentui-react-native/theme-tokens to v0.25.2
- Bump @fluentui-react-native/theme-types to v0.32.1
- Bump @fluentui-react-native/theming-utils to v0.24.5
- Bump @fluentui-react-native/win32-theme to v0.27.8
- Bump @fluentui/react-native to v0.38.3
- Bump @fluentui-react-native/focus-zone to v0.13.2

## 0.157.6

Fri, 27 Oct 2023 23:51:57 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.4.6

## 0.157.5

Fri, 27 Oct 2023 22:22:51 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.4.5

## 0.157.4

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.21.10
- Bump @fluentui-react-native/avatar to v1.10.15
- Bump @fluentui-react-native/badge to v0.7.11
- Bump @fluentui-react-native/button to v0.35.8
- Bump @fluentui-react-native/chip to v0.2.6
- Bump @fluentui-react-native/default-theme to v0.19.8
- Bump @fluentui-react-native/divider to v0.5.13
- Bump @fluentui-react-native/drawer to v0.2.10
- Bump @fluentui-react-native/dropdown to v0.8.26
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.9
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.9
- Bump @fluentui-react-native/experimental-avatar to v0.19.8
- Bump @fluentui-react-native/experimental-button to v0.18.19
- Bump @fluentui-react-native/experimental-checkbox to v0.15.14
- Bump @fluentui-react-native/experimental-expander to v0.6.10
- Bump @fluentui-react-native/experimental-menu-button to v0.7.27
- Bump @fluentui-react-native/experimental-shadow to v0.4.9
- Bump @fluentui-react-native/experimental-shimmer to v0.11.3
- Bump @fluentui-react-native/experimental-tabs to v0.9.17
- Bump @fluentui-react-native/experimental-text to v0.13.11
- Bump @fluentui-react-native/framework to v0.11.7
- Bump @fluentui-react-native/icon to v0.19.13
- Bump @fluentui-react-native/input to v0.4.6
- Bump @fluentui-react-native/interactive-hooks to v0.24.9
- Bump @fluentui-react-native/menu to v1.11.26
- Bump @fluentui-react-native/notification to v0.23.19
- Bump @fluentui-react-native/radio-group to v0.19.5
- Bump @fluentui-react-native/separator to v0.16.7
- Bump @fluentui-react-native/spinner to v0.7.12
- Bump @fluentui-react-native/stack to v0.8.13
- Bump @fluentui-react-native/switch to v0.11.4
- Bump @fluentui-react-native/tablist to v0.4.4
- Bump @fluentui-react-native/text to v0.21.11
- Bump @fluentui-react-native/win32-theme to v0.27.7
- Bump @fluentui/react-native to v0.38.2
- Bump @fluentui-react-native/focus-zone to v0.13.1

## 0.157.3

Wed, 25 Oct 2023 17:21:07 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.14
- Bump @fluentui-react-native/badge to v0.7.10
- Bump @fluentui-react-native/button to v0.35.7
- Bump @fluentui-react-native/chip to v0.2.5
- Bump @fluentui-react-native/divider to v0.5.12
- Bump @fluentui-react-native/dropdown to v0.8.25
- Bump @fluentui-react-native/experimental-button to v0.18.18
- Bump @fluentui-react-native/experimental-menu-button to v0.7.26
- Bump @fluentui-react-native/experimental-tabs to v0.9.16
- Bump @fluentui-react-native/icon to v0.19.12
- Bump @fluentui-react-native/input to v0.4.5
- Bump @fluentui-react-native/menu to v1.11.25
- Bump @fluentui-react-native/notification to v0.23.18
- Bump @fluentui-react-native/tablist to v0.4.3
- Bump @fluentui/react-native to v0.38.1

## 0.157.2

Wed, 25 Oct 2023 00:10:15 GMT

### Patches

- Implement animations on mac (winlarry@microsoft.com)
- Bump @fluentui-react-native/tablist to v0.4.2

## 0.157.1

Mon, 23 Oct 2023 23:10:25 GMT

### Patches

- [CI] Refactor Apple CI (sanajmi@microsoft.com)

## 0.157.0

Tue, 17 Oct 2023 19:21:23 GMT

### Minor changes

- Adding prop in FocusZone to configure tab key navigation (safreibe@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.7.25
- Bump @fluentui-react-native/experimental-tabs to v0.9.15
- Bump @fluentui-react-native/menu to v1.11.24
- Bump @fluentui-react-native/radio-group to v0.19.4
- Bump @fluentui-react-native/tablist to v0.4.1
- Bump @fluentui/react-native to v0.38.0
- Bump @fluentui-react-native/focus-zone to v0.13.0

## 0.156.4

Thu, 28 Sep 2023 03:54:05 GMT

### Patches

- Bump @fluentui-react-native/experimental-native-date-picker to v0.9.1

## 0.156.3

Wed, 27 Sep 2023 00:35:39 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.4.0

## 0.156.2

Mon, 25 Sep 2023 12:49:34 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.13
- Bump @fluentui-react-native/badge to v0.7.9
- Bump @fluentui-react-native/button to v0.35.6
- Bump @fluentui-react-native/chip to v0.2.4
- Bump @fluentui-react-native/divider to v0.5.11
- Bump @fluentui-react-native/dropdown to v0.8.24
- Bump @fluentui-react-native/experimental-button to v0.18.17
- Bump @fluentui-react-native/experimental-checkbox to v0.15.13
- Bump @fluentui-react-native/experimental-menu-button to v0.7.24
- Bump @fluentui-react-native/experimental-tabs to v0.9.14
- Bump @fluentui-react-native/experimental-text to v0.13.10
- Bump @fluentui-react-native/icon to v0.19.11
- Bump @fluentui-react-native/input to v0.4.4
- Bump @fluentui-react-native/menu to v1.11.23
- Bump @fluentui-react-native/notification to v0.23.17
- Bump @fluentui-react-native/radio-group to v0.19.3
- Bump @fluentui-react-native/spinner to v0.7.11
- Bump @fluentui-react-native/stack to v0.8.12
- Bump @fluentui-react-native/switch to v0.11.3
- Bump @fluentui-react-native/tablist to v0.3.11
- Bump @fluentui-react-native/text to v0.21.10
- Bump @fluentui/react-native to v0.37.27

## 0.156.1

Wed, 20 Sep 2023 18:30:43 GMT

### Patches

- Bump @fluentui-react-native/button to v0.35.5
- Bump @fluentui-react-native/dropdown to v0.8.23
- Bump @fluentui-react-native/experimental-button to v0.18.16
- Bump @fluentui-react-native/experimental-menu-button to v0.7.23
- Bump @fluentui-react-native/menu to v1.11.22
- Bump @fluentui-react-native/notification to v0.23.16
- Bump @fluentui/react-native to v0.37.26

## 0.156.0

Tue, 19 Sep 2023 19:31:59 GMT

### Minor changes

- Android native date picker (ankarm@microsoft.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.9.0

## 0.155.5

Wed, 13 Sep 2023 17:08:13 GMT

### Patches

- Bump @fluentui-react-native/button to v0.35.4
- Bump @fluentui-react-native/dropdown to v0.8.22
- Bump @fluentui-react-native/experimental-button to v0.18.15
- Bump @fluentui-react-native/experimental-menu-button to v0.7.22
- Bump @fluentui-react-native/menu to v1.11.21
- Bump @fluentui-react-native/notification to v0.23.15
- Bump @fluentui/react-native to v0.37.25

## 0.155.4

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Add e2e tests for required property (krsiler@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.18.6
- Bump @fluentui-react-native/apple-theme to v0.21.9
- Bump @fluentui-react-native/avatar to v1.10.12
- Bump @fluentui-react-native/badge to v0.7.8
- Bump @fluentui-react-native/button to v0.35.3
- Bump @fluentui-react-native/chip to v0.2.3
- Bump @fluentui-react-native/default-theme to v0.19.7
- Bump @fluentui-react-native/divider to v0.5.10
- Bump @fluentui-react-native/drawer to v0.2.9
- Bump @fluentui-react-native/dropdown to v0.8.21
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.8
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.8
- Bump @fluentui-react-native/experimental-avatar to v0.19.7
- Bump @fluentui-react-native/experimental-button to v0.18.14
- Bump @fluentui-react-native/experimental-checkbox to v0.15.12
- Bump @fluentui-react-native/experimental-expander to v0.6.9
- Bump @fluentui-react-native/experimental-menu-button to v0.7.21
- Bump @fluentui-react-native/experimental-shadow to v0.4.8
- Bump @fluentui-react-native/experimental-shimmer to v0.11.2
- Bump @fluentui-react-native/experimental-tabs to v0.9.13
- Bump @fluentui-react-native/experimental-text to v0.13.9
- Bump @fluentui-react-native/framework to v0.11.6
- Bump @fluentui-react-native/icon to v0.19.10
- Bump @fluentui-react-native/input to v0.4.3
- Bump @fluentui-react-native/interactive-hooks to v0.24.8
- Bump @fluentui-react-native/menu to v1.11.20
- Bump @fluentui-react-native/notification to v0.23.14
- Bump @fluentui-react-native/radio-group to v0.19.2
- Bump @fluentui-react-native/separator to v0.16.6
- Bump @fluentui-react-native/spinner to v0.7.10
- Bump @fluentui-react-native/stack to v0.8.11
- Bump @fluentui-react-native/switch to v0.11.2
- Bump @fluentui-react-native/tablist to v0.3.10
- Bump @fluentui-react-native/text to v0.21.9
- Bump @fluentui-react-native/theming-utils to v0.24.4
- Bump @fluentui-react-native/vibrancy-view to v0.0.3
- Bump @fluentui-react-native/win32-theme to v0.27.6
- Bump @fluentui/react-native to v0.37.24
- Bump @fluentui-react-native/focus-zone to v0.12.10

## 0.155.3

Tue, 29 Aug 2023 21:59:04 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.11
- Bump @fluentui-react-native/badge to v0.7.7
- Bump @fluentui-react-native/button to v0.35.2
- Bump @fluentui-react-native/chip to v0.2.2
- Bump @fluentui-react-native/divider to v0.5.9
- Bump @fluentui-react-native/dropdown to v0.8.20
- Bump @fluentui-react-native/experimental-button to v0.18.13
- Bump @fluentui-react-native/experimental-menu-button to v0.7.20
- Bump @fluentui-react-native/experimental-tabs to v0.9.12
- Bump @fluentui-react-native/icon to v0.19.9
- Bump @fluentui-react-native/input to v0.4.2
- Bump @fluentui-react-native/menu to v1.11.19
- Bump @fluentui-react-native/notification to v0.23.13
- Bump @fluentui-react-native/tablist to v0.3.9
- Bump @fluentui/react-native to v0.37.23

## 0.155.2

Wed, 23 Aug 2023 18:55:24 GMT

### Patches

- Update SVG dependencies (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.10.10
- Bump @fluentui-react-native/badge to v0.7.6
- Bump @fluentui-react-native/button to v0.35.1
- Bump @fluentui-react-native/chip to v0.2.1
- Bump @fluentui-react-native/divider to v0.5.8
- Bump @fluentui-react-native/dropdown to v0.8.19
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.7
- Bump @fluentui-react-native/experimental-button to v0.18.12
- Bump @fluentui-react-native/experimental-checkbox to v0.15.11
- Bump @fluentui-react-native/experimental-menu-button to v0.7.19
- Bump @fluentui-react-native/experimental-shimmer to v0.11.1
- Bump @fluentui-react-native/experimental-tabs to v0.9.11
- Bump @fluentui-react-native/experimental-text to v0.13.8
- Bump @fluentui-react-native/icon to v0.19.8
- Bump @fluentui-react-native/input to v0.4.1
- Bump @fluentui-react-native/menu to v1.11.18
- Bump @fluentui-react-native/notification to v0.23.12
- Bump @fluentui-react-native/radio-group to v0.19.1
- Bump @fluentui-react-native/spinner to v0.7.9
- Bump @fluentui-react-native/stack to v0.8.10
- Bump @fluentui-react-native/switch to v0.11.1
- Bump @fluentui-react-native/tablist to v0.3.8
- Bump @fluentui-react-native/text to v0.21.8
- Bump @fluentui/react-native to v0.37.22

## 0.155.1

Tue, 22 Aug 2023 19:41:25 GMT

### Patches

- Bump @fluentui/react-native to v0.37.21

## 0.155.0

Mon, 21 Aug 2023 22:45:19 GMT

### Minor changes

- Tokenize for iOS and add to tester (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/chip to v0.2.0
- Bump @fluentui-react-native/input to v0.4.0

## 0.154.0

Mon, 21 Aug 2023 20:45:53 GMT

### Minor changes

- Complete FAB changes (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/button to v0.35.0
- Bump @fluentui-react-native/dropdown to v0.8.18
- Bump @fluentui-react-native/experimental-button to v0.18.11
- Bump @fluentui-react-native/experimental-menu-button to v0.7.18
- Bump @fluentui-react-native/menu to v1.11.17
- Bump @fluentui-react-native/notification to v0.23.11
- Bump @fluentui/react-native to v0.37.20

## 0.153.1

Fri, 18 Aug 2023 13:21:58 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.11.0

## 0.153.0

Thu, 17 Aug 2023 01:06:01 GMT

### Minor changes

- [macOS] Add VibrancyView (saadnajmi2@gmail.com)
- Bump @fluentui-react-native/vibrancy-view to v0.0.2

## 0.152.0

Wed, 16 Aug 2023 23:34:27 GMT

### Minor changes

- RG/CB ios changes (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/experimental-checkbox to v0.15.10
- Bump @fluentui-react-native/experimental-shimmer to v0.11.0
- Bump @fluentui-react-native/radio-group to v0.19.0
- Bump @fluentui/react-native to v0.37.19

## 0.151.23

Tue, 15 Aug 2023 22:54:41 GMT

### Patches

- Bump @fluentui-react-native/win32-theme to v0.27.5

## 0.151.22

Tue, 15 Aug 2023 21:40:26 GMT

### Patches

- Add e2e section to tablist page (winlarry@microsoft.com)

## 0.151.21

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.18.5
- Bump @fluentui-react-native/apple-theme to v0.21.8
- Bump @fluentui-react-native/avatar to v1.10.9
- Bump @fluentui-react-native/badge to v0.7.5
- Bump @fluentui-react-native/button to v0.34.10
- Bump @fluentui-react-native/chip to v0.1.6
- Bump @fluentui-react-native/default-theme to v0.19.6
- Bump @fluentui-react-native/divider to v0.5.7
- Bump @fluentui-react-native/drawer to v0.2.8
- Bump @fluentui-react-native/dropdown to v0.8.17
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.6
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.7
- Bump @fluentui-react-native/experimental-avatar to v0.19.6
- Bump @fluentui-react-native/experimental-button to v0.18.10
- Bump @fluentui-react-native/experimental-checkbox to v0.15.9
- Bump @fluentui-react-native/experimental-expander to v0.6.8
- Bump @fluentui-react-native/experimental-menu-button to v0.7.17
- Bump @fluentui-react-native/experimental-shadow to v0.4.7
- Bump @fluentui-react-native/experimental-shimmer to v0.10.8
- Bump @fluentui-react-native/experimental-tabs to v0.9.10
- Bump @fluentui-react-native/experimental-text to v0.13.7
- Bump @fluentui-react-native/framework to v0.11.5
- Bump @fluentui-react-native/icon to v0.19.7
- Bump @fluentui-react-native/input to v0.3.9
- Bump @fluentui-react-native/interactive-hooks to v0.24.7
- Bump @fluentui-react-native/menu to v1.11.16
- Bump @fluentui-react-native/notification to v0.23.10
- Bump @fluentui-react-native/radio-group to v0.18.9
- Bump @fluentui-react-native/separator to v0.16.5
- Bump @fluentui-react-native/spinner to v0.7.8
- Bump @fluentui-react-native/stack to v0.8.9
- Bump @fluentui-react-native/switch to v0.10.7
- Bump @fluentui-react-native/tablist to v0.3.7
- Bump @fluentui-react-native/text to v0.21.7
- Bump @fluentui-react-native/theming-utils to v0.24.3
- Bump @fluentui-react-native/win32-theme to v0.27.4
- Bump @fluentui/react-native to v0.37.18
- Bump @fluentui-react-native/focus-zone to v0.12.9

## 0.151.20

Thu, 10 Aug 2023 19:05:56 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.21.7
- Bump @fluentui-react-native/tablist to v0.3.6

## 0.151.19

Wed, 09 Aug 2023 22:02:14 GMT

### Patches

- [Callout][macOS] Support Border Tokens (saadnajmi2@gmail.com)
- Fix StrokeWidthTest so strokeWidth05 is visible (78454019+lyzhan7@users.noreply.github.com)
- Result of yarn (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.18.4
- Bump @fluentui-react-native/apple-theme to v0.21.6
- Bump @fluentui-react-native/avatar to v1.10.8
- Bump @fluentui-react-native/badge to v0.7.4
- Bump @fluentui-react-native/button to v0.34.9
- Bump @fluentui-react-native/chip to v0.1.5
- Bump @fluentui-react-native/default-theme to v0.19.5
- Bump @fluentui-react-native/divider to v0.5.6
- Bump @fluentui-react-native/drawer to v0.2.7
- Bump @fluentui-react-native/dropdown to v0.8.16
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.5
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.6
- Bump @fluentui-react-native/experimental-avatar to v0.19.5
- Bump @fluentui-react-native/experimental-button to v0.18.9
- Bump @fluentui-react-native/experimental-checkbox to v0.15.8
- Bump @fluentui-react-native/experimental-expander to v0.6.7
- Bump @fluentui-react-native/experimental-menu-button to v0.7.16
- Bump @fluentui-react-native/experimental-shadow to v0.4.6
- Bump @fluentui-react-native/experimental-shimmer to v0.10.7
- Bump @fluentui-react-native/experimental-tabs to v0.9.9
- Bump @fluentui-react-native/experimental-text to v0.13.6
- Bump @fluentui-react-native/framework to v0.11.4
- Bump @fluentui-react-native/icon to v0.19.6
- Bump @fluentui-react-native/input to v0.3.8
- Bump @fluentui-react-native/interactive-hooks to v0.24.6
- Bump @fluentui-react-native/menu to v1.11.15
- Bump @fluentui-react-native/merge-props to v0.7.1
- Bump @fluentui-react-native/notification to v0.23.9
- Bump @fluentui-react-native/radio-group to v0.18.8
- Bump @fluentui-react-native/separator to v0.16.4
- Bump @fluentui-react-native/spinner to v0.7.7
- Bump @fluentui-react-native/stack to v0.8.8
- Bump @fluentui-react-native/switch to v0.10.6
- Bump @fluentui-react-native/tablist to v0.3.5
- Bump @fluentui-react-native/text to v0.21.6
- Bump @fluentui-react-native/theme to v0.9.1
- Bump @fluentui-react-native/theme-tokens to v0.25.1
- Bump @fluentui-react-native/themed-stylesheet to v1.5.2
- Bump @fluentui-react-native/theming-utils to v0.24.2
- Bump @fluentui-react-native/win32-theme to v0.27.3
- Bump @fluentui/react-native to v0.37.17
- Bump @fluentui-react-native/focus-zone to v0.12.8

## 0.151.18

Thu, 03 Aug 2023 21:20:10 GMT

### Patches

- Add examples to test page (winlarry@microsoft.com)
- Bump @fluentui-react-native/tablist to v0.3.4

## 0.151.17

Wed, 02 Aug 2023 16:51:10 GMT

### Patches

- Bump @fluentui-react-native/button to v0.34.8
- Bump @fluentui-react-native/dropdown to v0.8.15
- Bump @fluentui-react-native/experimental-button to v0.18.8
- Bump @fluentui-react-native/experimental-menu-button to v0.7.15
- Bump @fluentui-react-native/menu to v1.11.14
- Bump @fluentui-react-native/notification to v0.23.8
- Bump @fluentui/react-native to v0.37.16

## 0.151.16

Tue, 01 Aug 2023 21:14:56 GMT

### Patches

- Bump @fluentui-react-native/tablist to v0.3.3

## 0.151.15

Mon, 31 Jul 2023 21:34:43 GMT

### Patches

- Update podfile lock (sanajmi@microsoft.com)

## 0.151.14

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.21.5
- Bump @fluentui-react-native/avatar to v1.10.7
- Bump @fluentui-react-native/badge to v0.7.3
- Bump @fluentui-react-native/button to v0.34.7
- Bump @fluentui-react-native/chip to v0.1.4
- Bump @fluentui-react-native/default-theme to v0.19.4
- Bump @fluentui-react-native/divider to v0.5.5
- Bump @fluentui-react-native/dropdown to v0.8.14
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.4
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.5
- Bump @fluentui-react-native/experimental-avatar to v0.19.4
- Bump @fluentui-react-native/experimental-button to v0.18.7
- Bump @fluentui-react-native/experimental-checkbox to v0.15.7
- Bump @fluentui-react-native/experimental-expander to v0.6.6
- Bump @fluentui-react-native/experimental-menu-button to v0.7.14
- Bump @fluentui-react-native/experimental-shadow to v0.4.5
- Bump @fluentui-react-native/experimental-shimmer to v0.10.6
- Bump @fluentui-react-native/experimental-tabs to v0.9.8
- Bump @fluentui-react-native/experimental-text to v0.13.5
- Bump @fluentui-react-native/framework to v0.11.3
- Bump @fluentui-react-native/icon to v0.19.5
- Bump @fluentui-react-native/input to v0.3.7
- Bump @fluentui-react-native/drawer to v0.2.6
- Bump @fluentui-react-native/interactive-hooks to v0.24.5
- Bump @fluentui-react-native/menu to v1.11.13
- Bump @fluentui-react-native/notification to v0.23.7
- Bump @fluentui-react-native/radio-group to v0.18.7
- Bump @fluentui-react-native/separator to v0.16.3
- Bump @fluentui-react-native/spinner to v0.7.6
- Bump @fluentui-react-native/stack to v0.8.7
- Bump @fluentui-react-native/switch to v0.10.5
- Bump @fluentui-react-native/tablist to v0.3.2
- Bump @fluentui-react-native/text to v0.21.5
- Bump @fluentui-react-native/win32-theme to v0.27.2
- Bump @fluentui/react-native to v0.37.15
- Bump @fluentui-react-native/focus-zone to v0.12.7

## 0.151.13

Thu, 27 Jul 2023 18:43:21 GMT

### Patches

- Add Icon examples for TabList (winlarry@microsoft.com)
- Bump @fluentui-react-native/tablist to v0.3.1

## 0.151.12

Mon, 24 Jul 2023 19:01:40 GMT

### Patches

- Add examples of new TabList variants (winlarry@microsoft.com)
- Bump @fluentui-react-native/tablist to v0.3.0

## 0.151.11

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.18.3
- Bump @fluentui-react-native/apple-theme to v0.21.4
- Bump @fluentui-react-native/avatar to v1.10.6
- Bump @fluentui-react-native/badge to v0.7.2
- Bump @fluentui-react-native/button to v0.34.6
- Bump @fluentui-react-native/chip to v0.1.3
- Bump @fluentui-react-native/default-theme to v0.19.3
- Bump @fluentui-react-native/divider to v0.5.4
- Bump @fluentui-react-native/dropdown to v0.8.13
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.3
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.4
- Bump @fluentui-react-native/experimental-avatar to v0.19.3
- Bump @fluentui-react-native/experimental-button to v0.18.6
- Bump @fluentui-react-native/experimental-checkbox to v0.15.6
- Bump @fluentui-react-native/experimental-expander to v0.6.5
- Bump @fluentui-react-native/experimental-menu-button to v0.7.13
- Bump @fluentui-react-native/experimental-shadow to v0.4.4
- Bump @fluentui-react-native/experimental-shimmer to v0.10.5
- Bump @fluentui-react-native/experimental-tabs to v0.9.7
- Bump @fluentui-react-native/experimental-text to v0.13.4
- Bump @fluentui-react-native/framework to v0.11.2
- Bump @fluentui-react-native/icon to v0.19.4
- Bump @fluentui-react-native/input to v0.3.6
- Bump @fluentui-react-native/drawer to v0.2.5
- Bump @fluentui-react-native/interactive-hooks to v0.24.4
- Bump @fluentui-react-native/menu to v1.11.12
- Bump @fluentui-react-native/notification to v0.23.6
- Bump @fluentui-react-native/radio-group to v0.18.6
- Bump @fluentui-react-native/separator to v0.16.2
- Bump @fluentui-react-native/spinner to v0.7.5
- Bump @fluentui-react-native/stack to v0.8.6
- Bump @fluentui-react-native/switch to v0.10.4
- Bump @fluentui-react-native/tablist to v0.2.1
- Bump @fluentui-react-native/text to v0.21.4
- Bump @fluentui-react-native/win32-theme to v0.27.1
- Bump @fluentui/react-native to v0.37.14
- Bump @fluentui-react-native/focus-zone to v0.12.6

## 0.151.10

Mon, 17 Jul 2023 05:40:07 GMT

### Patches

- Bump @fluentui-react-native/win32-theme to v0.27.0

## 0.151.9

Sat, 15 Jul 2023 23:01:27 GMT

### Patches

- Bump @fluentui-react-native/dropdown to v0.8.12
- Bump @fluentui-react-native/experimental-menu-button to v0.7.12
- Bump @fluentui-react-native/menu to v1.11.11
- Bump @fluentui/react-native to v0.37.13

## 0.151.8

Fri, 14 Jul 2023 23:32:22 GMT

### Patches

- [Callout] Fix anchor not updating when going from `target` to `anchorRect` (email not defined)
- Bump @fluentui-react-native/dropdown to v0.8.11
- Bump @fluentui-react-native/experimental-menu-button to v0.7.11
- Bump @fluentui-react-native/menu to v1.11.10
- Bump @fluentui/react-native to v0.37.12

## 0.151.7

Fri, 14 Jul 2023 22:28:56 GMT

### Patches

- Change prop names on TabList page (winlarry@microsoft.com)
- Bump @fluentui-react-native/tablist to v0.2.0

## 0.151.6

Mon, 10 Jul 2023 23:39:34 GMT

### Patches

- Bump @fluentui-react-native/dropdown to v0.8.10
- Bump @fluentui-react-native/experimental-menu-button to v0.7.10
- Bump @fluentui-react-native/menu to v1.11.9
- Bump @fluentui/react-native to v0.37.11

## 0.151.5

Mon, 10 Jul 2023 17:25:04 GMT

### Patches

- Bump @fluentui-react-native/dropdown to v0.8.9
- Bump @fluentui-react-native/experimental-avatar to v0.19.2
- Bump @fluentui-react-native/experimental-checkbox to v0.15.5
- Bump @fluentui-react-native/experimental-expander to v0.6.4
- Bump @fluentui-react-native/experimental-menu-button to v0.7.9
- Bump @fluentui-react-native/experimental-shimmer to v0.10.4
- Bump @fluentui-react-native/experimental-tabs to v0.9.6
- Bump @fluentui-react-native/menu to v1.11.8
- Bump @fluentui-react-native/radio-group to v0.18.5
- Bump @fluentui-react-native/spinner to v0.7.4
- Bump @fluentui-react-native/tablist to v0.1.5
- Bump @fluentui/react-native to v0.37.10
- Bump @fluentui-react-native/focus-zone to v0.12.5

## 0.151.4

Mon, 10 Jul 2023 09:58:55 GMT

### Patches

- Fix accessibility on dropdown and remove blank option in L/D mode (ayushsinghs@yahoo.in)

## 0.151.3

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.18.2
- Bump @fluentui-react-native/apple-theme to v0.21.3
- Bump @fluentui-react-native/avatar to v1.10.5
- Bump @fluentui-react-native/badge to v0.7.1
- Bump @fluentui-react-native/button to v0.34.5
- Bump @fluentui-react-native/chip to v0.1.2
- Bump @fluentui-react-native/default-theme to v0.19.2
- Bump @fluentui-react-native/divider to v0.5.3
- Bump @fluentui-react-native/dropdown to v0.8.8
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.2
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.3
- Bump @fluentui-react-native/experimental-avatar to v0.19.1
- Bump @fluentui-react-native/experimental-button to v0.18.5
- Bump @fluentui-react-native/experimental-checkbox to v0.15.4
- Bump @fluentui-react-native/experimental-expander to v0.6.3
- Bump @fluentui-react-native/experimental-menu-button to v0.7.8
- Bump @fluentui-react-native/experimental-shadow to v0.4.3
- Bump @fluentui-react-native/experimental-shimmer to v0.10.3
- Bump @fluentui-react-native/experimental-tabs to v0.9.5
- Bump @fluentui-react-native/experimental-text to v0.13.3
- Bump @fluentui-react-native/framework to v0.11.1
- Bump @fluentui-react-native/icon to v0.19.3
- Bump @fluentui-react-native/input to v0.3.5
- Bump @fluentui-react-native/drawer to v0.2.4
- Bump @fluentui-react-native/interactive-hooks to v0.24.3
- Bump @fluentui-react-native/menu to v1.11.7
- Bump @fluentui-react-native/notification to v0.23.5
- Bump @fluentui-react-native/radio-group to v0.18.4
- Bump @fluentui-react-native/separator to v0.16.1
- Bump @fluentui-react-native/spinner to v0.7.3
- Bump @fluentui-react-native/stack to v0.8.5
- Bump @fluentui-react-native/switch to v0.10.3
- Bump @fluentui-react-native/tablist to v0.1.4
- Bump @fluentui-react-native/text to v0.21.3
- Bump @fluentui-react-native/theming-utils to v0.24.1
- Bump @fluentui-react-native/win32-theme to v0.26.2
- Bump @fluentui/react-native to v0.37.9
- Bump @fluentui-react-native/focus-zone to v0.12.4

## 0.151.2

Fri, 07 Jul 2023 19:45:35 GMT

### Patches

- Bump @fluentui-react-native/experimental-expander to v0.6.2
- Bump @fluentui-react-native/experimental-shimmer to v0.10.2

## 0.151.1

Wed, 05 Jul 2023 16:01:24 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.4
- Bump @fluentui-react-native/badge to v0.7.0
- Bump @fluentui-react-native/chip to v0.1.1

## 0.151.0

Mon, 03 Jul 2023 06:39:58 GMT

### Minor changes

- Fix inline link keyboard access (ayushsinghs@yahoo.in)
- Bump @fluentui/react-native to v0.37.8

## 0.150.5

Fri, 30 Jun 2023 21:37:05 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.11.6

## 0.150.4

Fri, 30 Jun 2023 06:57:52 GMT

### Patches

- Bump @fluentui-react-native/button to v0.34.4
- Bump @fluentui-react-native/dropdown to v0.8.7
- Bump @fluentui-react-native/experimental-button to v0.18.4
- Bump @fluentui-react-native/experimental-menu-button to v0.7.7
- Bump @fluentui-react-native/menu to v1.11.5
- Bump @fluentui-react-native/notification to v0.23.4
- Bump @fluentui/react-native to v0.37.7

## 0.150.3

Wed, 21 Jun 2023 22:47:32 GMT

### Patches

- Bump @fluentui-react-native/experimental-shimmer to v0.10.1
- Bump @fluentui-react-native/tablist to v0.1.3

## 0.150.2

Mon, 19 Jun 2023 18:37:35 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.3
- Bump @fluentui-react-native/badge to v0.6.5
- Bump @fluentui-react-native/button to v0.34.3
- Bump @fluentui-react-native/divider to v0.5.2
- Bump @fluentui-react-native/dropdown to v0.8.6
- Bump @fluentui-react-native/experimental-button to v0.18.3
- Bump @fluentui-react-native/experimental-checkbox to v0.15.3
- Bump @fluentui-react-native/experimental-menu-button to v0.7.6
- Bump @fluentui-react-native/experimental-shadow to v0.4.2
- Bump @fluentui-react-native/experimental-tabs to v0.9.4
- Bump @fluentui-react-native/experimental-text to v0.13.2
- Bump @fluentui-react-native/icon to v0.19.2
- Bump @fluentui-react-native/input to v0.3.4
- Bump @fluentui-react-native/drawer to v0.2.3
- Bump @fluentui-react-native/interactive-hooks to v0.24.2
- Bump @fluentui-react-native/menu to v1.11.4
- Bump @fluentui-react-native/notification to v0.23.3
- Bump @fluentui-react-native/radio-group to v0.18.3
- Bump @fluentui-react-native/spinner to v0.7.2
- Bump @fluentui-react-native/stack to v0.8.4
- Bump @fluentui-react-native/switch to v0.10.2
- Bump @fluentui-react-native/tablist to v0.1.2
- Bump @fluentui-react-native/text to v0.21.2
- Bump @fluentui/react-native to v0.37.6
- Bump @fluentui-react-native/focus-zone to v0.12.3

## 0.150.1

Sat, 17 Jun 2023 00:00:18 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.2
- Bump @fluentui-react-native/badge to v0.6.4
- Bump @fluentui-react-native/button to v0.34.2
- Bump @fluentui-react-native/divider to v0.5.1
- Bump @fluentui-react-native/dropdown to v0.8.5
- Bump @fluentui-react-native/experimental-button to v0.18.2
- Bump @fluentui-react-native/experimental-checkbox to v0.15.2
- Bump @fluentui-react-native/experimental-menu-button to v0.7.5
- Bump @fluentui-react-native/experimental-shadow to v0.4.1
- Bump @fluentui-react-native/experimental-tabs to v0.9.3
- Bump @fluentui-react-native/experimental-text to v0.13.1
- Bump @fluentui-react-native/icon to v0.19.1
- Bump @fluentui-react-native/input to v0.3.3
- Bump @fluentui-react-native/drawer to v0.2.2
- Bump @fluentui-react-native/interactive-hooks to v0.24.1
- Bump @fluentui-react-native/menu to v1.11.3
- Bump @fluentui-react-native/notification to v0.23.2
- Bump @fluentui-react-native/radio-group to v0.18.2
- Bump @fluentui-react-native/spinner to v0.7.1
- Bump @fluentui-react-native/stack to v0.8.3
- Bump @fluentui-react-native/switch to v0.10.1
- Bump @fluentui-react-native/tablist to v0.1.1
- Bump @fluentui-react-native/text to v0.21.1
- Bump @fluentui/react-native to v0.37.5
- Bump @fluentui-react-native/focus-zone to v0.12.2

## 0.150.0

Fri, 16 Jun 2023 21:10:32 GMT

### Minor changes

- Add TabList test page on win32 (winlarry@microsoft.com)

## 0.149.3

Thu, 15 Jun 2023 20:51:40 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.11.2

## 0.149.2

Thu, 15 Jun 2023 19:51:13 GMT

### Patches

- Bump @fluentui-react-native/spinner to v0.7.0

## 0.149.1

Wed, 14 Jun 2023 12:05:51 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.10.1
- Bump @fluentui-react-native/badge to v0.6.3
- Bump @fluentui-react-native/button to v0.34.1
- Bump @fluentui-react-native/dropdown to v0.8.4
- Bump @fluentui-react-native/experimental-button to v0.18.1
- Bump @fluentui-react-native/experimental-checkbox to v0.15.1
- Bump @fluentui-react-native/experimental-menu-button to v0.7.4
- Bump @fluentui-react-native/menu to v1.11.1
- Bump @fluentui-react-native/notification to v0.23.1
- Bump @fluentui-react-native/radio-group to v0.18.1
- Bump @fluentui/react-native to v0.37.4

## 0.149.0

Mon, 12 Jun 2023 17:46:44 GMT

### Minor changes

- Changes for treeshake to work (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/android-theme to v0.18.1
- Bump @fluentui-react-native/apple-theme to v0.21.2
- Bump @fluentui-react-native/avatar to v1.10.0
- Bump @fluentui-react-native/badge to v0.6.2
- Bump @fluentui-react-native/button to v0.34.0
- Bump @fluentui-react-native/default-theme to v0.19.1
- Bump @fluentui-react-native/divider to v0.5.0
- Bump @fluentui-react-native/dropdown to v0.8.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.1
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.2
- Bump @fluentui-react-native/experimental-avatar to v0.19.0
- Bump @fluentui-react-native/experimental-button to v0.18.0
- Bump @fluentui-react-native/experimental-checkbox to v0.15.0
- Bump @fluentui-react-native/experimental-expander to v0.6.1
- Bump @fluentui-react-native/experimental-menu-button to v0.7.3
- Bump @fluentui-react-native/experimental-shadow to v0.4.0
- Bump @fluentui-react-native/experimental-shimmer to v0.10.0
- Bump @fluentui-react-native/experimental-tabs to v0.9.2
- Bump @fluentui-react-native/experimental-text to v0.13.0
- Bump @fluentui-react-native/framework to v0.11.0
- Bump @fluentui-react-native/icon to v0.19.0
- Bump @fluentui-react-native/input to v0.3.2
- Bump @fluentui-react-native/drawer to v0.2.1
- Bump @fluentui-react-native/interactive-hooks to v0.24.0
- Bump @fluentui-react-native/menu to v1.11.0
- Bump @fluentui-react-native/merge-props to v0.7.0
- Bump @fluentui-react-native/notification to v0.23.0
- Bump @fluentui-react-native/radio-group to v0.18.0
- Bump @fluentui-react-native/separator to v0.16.0
- Bump @fluentui-react-native/spinner to v0.6.0
- Bump @fluentui-react-native/stack to v0.8.2
- Bump @fluentui-react-native/switch to v0.10.0
- Bump @fluentui-react-native/text to v0.21.0
- Bump @fluentui-react-native/themed-stylesheet to v1.5.1
- Bump @fluentui-react-native/win32-theme to v0.26.1
- Bump @fluentui/react-native to v0.37.3
- Bump @fluentui-react-native/focus-zone to v0.12.1

## 0.148.2

Fri, 09 Jun 2023 21:35:04 GMT

### Patches

- [Callout] Implement setInitialFocus for macOS (saadnajmi2@gmail.com)
- Bump @fluentui-react-native/dropdown to v0.8.2
- Bump @fluentui-react-native/experimental-menu-button to v0.7.2
- Bump @fluentui-react-native/menu to v1.10.2
- Bump @fluentui/react-native to v0.37.2

## 0.148.1

Fri, 09 Jun 2023 15:29:07 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.21.1
- Bump @fluentui-react-native/avatar to v1.9.1
- Bump @fluentui-react-native/badge to v0.6.1
- Bump @fluentui-react-native/button to v0.33.1
- Bump @fluentui-react-native/divider to v0.4.1
- Bump @fluentui-react-native/dropdown to v0.8.1
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.1
- Bump @fluentui-react-native/experimental-button to v0.17.1
- Bump @fluentui-react-native/experimental-checkbox to v0.14.1
- Bump @fluentui-react-native/experimental-menu-button to v0.7.1
- Bump @fluentui-react-native/experimental-tabs to v0.9.1
- Bump @fluentui-react-native/experimental-text to v0.12.1
- Bump @fluentui-react-native/icon to v0.18.1
- Bump @fluentui-react-native/input to v0.3.1
- Bump @fluentui-react-native/menu to v1.10.1
- Bump @fluentui-react-native/notification to v0.22.1
- Bump @fluentui-react-native/radio-group to v0.17.1
- Bump @fluentui-react-native/spinner to v0.5.1
- Bump @fluentui-react-native/stack to v0.8.1
- Bump @fluentui-react-native/switch to v0.9.1
- Bump @fluentui-react-native/text to v0.20.1
- Bump @fluentui/react-native to v0.37.1

## 0.148.0

Fri, 09 Jun 2023 05:47:08 GMT

### Minor changes

- Fix test (ayushsinghs@yahoo.in)

## 0.147.1

Fri, 09 Jun 2023 04:19:43 GMT

### Patches

- Bump version of win32 being used (30809111+acoates-ms@users.noreply.github.com)

## 0.147.0

Mon, 05 Jun 2023 19:26:24 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.18.0
- Bump @fluentui-react-native/apple-theme to v0.21.0
- Bump @fluentui-react-native/avatar to v1.9.0
- Bump @fluentui-react-native/badge to v0.6.0
- Bump @fluentui-react-native/button to v0.33.0
- Bump @fluentui-react-native/default-theme to v0.19.0
- Bump @fluentui-react-native/divider to v0.4.0
- Bump @fluentui-react-native/dropdown to v0.8.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.8.0
- Bump @fluentui-react-native/experimental-appearance-additions to v0.5.0
- Bump @fluentui-react-native/experimental-avatar to v0.18.0
- Bump @fluentui-react-native/experimental-button to v0.17.0
- Bump @fluentui-react-native/experimental-checkbox to v0.14.0
- Bump @fluentui-react-native/experimental-expander to v0.6.0
- Bump @fluentui-react-native/experimental-menu-button to v0.7.0
- Bump @fluentui-react-native/experimental-native-date-picker to v0.8.0
- Bump @fluentui-react-native/experimental-shadow to v0.3.0
- Bump @fluentui-react-native/experimental-shimmer to v0.9.0
- Bump @fluentui-react-native/experimental-tabs to v0.9.0
- Bump @fluentui-react-native/experimental-text to v0.12.0
- Bump @fluentui-react-native/framework to v0.10.0
- Bump @fluentui-react-native/icon to v0.18.0
- Bump @fluentui-react-native/input to v0.3.0
- Bump @fluentui-react-native/drawer to v0.2.0
- Bump @fluentui-react-native/interactive-hooks to v0.23.0
- Bump @fluentui-react-native/menu to v1.10.0
- Bump @fluentui-react-native/merge-props to v0.6.0
- Bump @fluentui-react-native/notification to v0.22.0
- Bump @fluentui-react-native/radio-group to v0.17.0
- Bump @fluentui-react-native/separator to v0.15.0
- Bump @fluentui-react-native/spinner to v0.5.0
- Bump @fluentui-react-native/stack to v0.8.0
- Bump @fluentui-react-native/switch to v0.9.0
- Bump @fluentui-react-native/text to v0.20.0
- Bump @fluentui-react-native/theme to v0.9.0
- Bump @fluentui-react-native/theme-tokens to v0.25.0
- Bump @fluentui-react-native/theme-types to v0.32.0
- Bump @fluentui-react-native/themed-stylesheet to v1.5.0
- Bump @fluentui-react-native/theming-utils to v0.24.0
- Bump @fluentui-react-native/win32-theme to v0.26.0
- Bump @fluentui/react-native to v0.37.0
- Bump @fluentui-react-native/focus-zone to v0.12.0

## 0.146.1

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.17.4
- Bump @fluentui-react-native/apple-theme to v0.20.2
- Bump @fluentui-react-native/avatar to v1.8.15
- Bump @fluentui-react-native/badge to v0.5.10
- Bump @fluentui-react-native/button to v0.32.53
- Bump @fluentui-react-native/default-theme to v0.18.4
- Bump @fluentui-react-native/divider to v0.3.17
- Bump @fluentui-react-native/dropdown to v0.7.50
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.27
- Bump @fluentui-react-native/experimental-appearance-additions to v0.4.2
- Bump @fluentui-react-native/experimental-avatar to v0.17.25
- Bump @fluentui-react-native/experimental-button to v0.16.111
- Bump @fluentui-react-native/experimental-checkbox to v0.13.54
- Bump @fluentui-react-native/experimental-expander to v0.5.28
- Bump @fluentui-react-native/experimental-menu-button to v0.6.52
- Bump @fluentui-react-native/experimental-shadow to v0.2.82
- Bump @fluentui-react-native/experimental-shimmer to v0.8.29
- Bump @fluentui-react-native/experimental-tabs to v0.8.48
- Bump @fluentui-react-native/experimental-text to v0.11.64
- Bump @fluentui-react-native/framework to v0.9.10
- Bump @fluentui-react-native/icon to v0.17.27
- Bump @fluentui-react-native/input to v0.2.3
- Bump @fluentui-react-native/drawer to v0.1.1
- Bump @fluentui-react-native/interactive-hooks to v0.22.31
- Bump @fluentui-react-native/menu to v1.9.1
- Bump @fluentui-react-native/notification to v0.21.55
- Bump @fluentui-react-native/radio-group to v0.16.48
- Bump @fluentui-react-native/separator to v0.14.24
- Bump @fluentui-react-native/spinner to v0.4.2
- Bump @fluentui-react-native/stack to v0.7.65
- Bump @fluentui-react-native/switch to v0.8.42
- Bump @fluentui-react-native/text to v0.19.33
- Bump @fluentui-react-native/theme to v0.8.5
- Bump @fluentui-react-native/theme-tokens to v0.24.7
- Bump @fluentui-react-native/theme-types to v0.31.2
- Bump @fluentui-react-native/theming-utils to v0.23.12
- Bump @fluentui-react-native/win32-theme to v0.25.12
- Bump @fluentui/react-native to v0.36.27
- Bump @fluentui-react-native/focus-zone to v0.11.43

## 0.146.0

Fri, 19 May 2023 04:14:45 GMT

### Minor changes

- feat: initial structuring for v1 js drawer (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/input to v0.2.2
- Bump @fluentui-react-native/drawer to v0.1.0

## 0.145.0

Wed, 17 May 2023 21:03:42 GMT

### Minor changes

- macOS MenuGroup (email not defined)
- Bump @fluentui-react-native/menu to v1.9.0

## 0.144.3

Wed, 17 May 2023 07:07:43 GMT

### Patches

- Bump @fluentui-react-native/experimental-expander to v0.5.27

## 0.144.2

Tue, 16 May 2023 20:17:41 GMT

### Patches

- Move RadioGroupV1 into main RadioGroup folder (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/radio-group to v0.16.47
- Bump @fluentui/react-native to v0.36.26

## 0.144.1

Tue, 16 May 2023 16:53:28 GMT

### Patches

- removed horizontal layout tests (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.9.35

## 0.144.0

Thu, 11 May 2023 18:38:25 GMT

### Minor changes

- remove non working drawer (rohanpd.work@gmail.com)

## 0.143.7

Thu, 11 May 2023 04:51:14 GMT

### Patches

- fix talkbalks enabling status (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/avatar to v1.8.14

## 0.143.6

Wed, 10 May 2023 11:59:17 GMT

### Patches

- Bump @fluentui-react-native/input to v0.2.2

## 0.143.5

Fri, 05 May 2023 23:13:28 GMT

### Patches

- Update MenuPicker to use a MenuView instead of Picker (78454019+lyzhan7@users.noreply.github.com)

## 0.143.4

Fri, 05 May 2023 04:40:30 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.8.13

## 0.143.3

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.17.3
- Bump @fluentui-react-native/apple-theme to v0.20.1
- Bump @fluentui-react-native/avatar to v1.8.12
- Bump @fluentui-react-native/badge to v0.5.9
- Bump @fluentui-react-native/button to v0.32.52
- Bump @fluentui-react-native/default-theme to v0.18.3
- Bump @fluentui-react-native/divider to v0.3.16
- Bump @fluentui-react-native/dropdown to v0.7.49
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.26
- Bump @fluentui-react-native/experimental-appearance-additions to v0.4.1
- Bump @fluentui-react-native/experimental-avatar to v0.17.24
- Bump @fluentui-react-native/experimental-button to v0.16.110
- Bump @fluentui-react-native/experimental-checkbox to v0.13.53
- Bump @fluentui-react-native/experimental-expander to v0.5.26
- Bump @fluentui-react-native/experimental-menu-button to v0.6.51
- Bump @fluentui-react-native/experimental-radio-group to v0.9.34
- Bump @fluentui-react-native/experimental-shadow to v0.2.81
- Bump @fluentui-react-native/experimental-shimmer to v0.8.28
- Bump @fluentui-react-native/experimental-tabs to v0.8.47
- Bump @fluentui-react-native/experimental-text to v0.11.63
- Bump @fluentui-react-native/framework to v0.9.9
- Bump @fluentui-react-native/icon to v0.17.26
- Bump @fluentui-react-native/input to v0.2.1
- Bump @fluentui-react-native/interactive-hooks to v0.22.30
- Bump @fluentui-react-native/menu to v1.8.1
- Bump @fluentui-react-native/notification to v0.21.54
- Bump @fluentui-react-native/separator to v0.14.23
- Bump @fluentui-react-native/spinner to v0.4.1
- Bump @fluentui-react-native/stack to v0.7.64
- Bump @fluentui-react-native/switch to v0.8.41
- Bump @fluentui-react-native/text to v0.19.32
- Bump @fluentui-react-native/theme to v0.8.4
- Bump @fluentui-react-native/theme-tokens to v0.24.6
- Bump @fluentui-react-native/theme-types to v0.31.1
- Bump @fluentui-react-native/theming-utils to v0.23.11
- Bump @fluentui-react-native/win32-theme to v0.25.11
- Bump @fluentui/react-native to v0.36.25
- Bump @fluentui-react-native/focus-zone to v0.11.42

## 0.143.2

Wed, 03 May 2023 06:08:29 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.13.52
- Bump @fluentui/react-native to v0.36.24

## 0.143.1

Mon, 01 May 2023 20:43:14 GMT

### Patches

- Bump @fluentui-react-native/spinner to v0.4.0

## 0.143.0

Thu, 27 Apr 2023 19:45:00 GMT

### Minor changes

- set n of m on submenu trigger (krsiler@microsoft.com)
- Bump @fluentui-react-native/menu to v1.8.0

## 0.142.5

Wed, 26 Apr 2023 20:11:44 GMT

### Patches

- fixed accessibility props in pressable test for press to alert button (gulnazsayed@microsoft.com)

## 0.142.4

Tue, 25 Apr 2023 02:09:03 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.7.0

## 0.142.3

Sat, 22 Apr 2023 23:41:05 GMT

### Patches

- Bump @fluentui-react-native/button to v0.32.51
- Bump @fluentui-react-native/dropdown to v0.7.48
- Bump @fluentui-react-native/experimental-button to v0.16.109
- Bump @fluentui-react-native/experimental-menu-button to v0.6.50
- Bump @fluentui-react-native/menu to v1.6.3
- Bump @fluentui-react-native/notification to v0.21.53
- Bump @fluentui/react-native to v0.36.23

## 0.142.2

Fri, 21 Apr 2023 04:54:14 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.6.2

## 0.142.1

Fri, 21 Apr 2023 00:04:59 GMT

### Patches

- enable pointer capture to be overridden (krsiler@microsoft.com)
- Bump @fluentui-react-native/menu to v1.6.1

## 0.142.0

Thu, 20 Apr 2023 09:41:22 GMT

### Minor changes

- Expand input functionality (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/input to v0.2.0

## 0.141.1

Wed, 19 Apr 2023 10:08:39 GMT

### Patches

- add screenshots and doc update (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/menu to v1.6.0

## 0.141.0

Wed, 12 Apr 2023 18:42:22 GMT

### Minor changes

- fix tester and radio complete (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/button to v0.32.50
- Bump @fluentui-react-native/dropdown to v0.7.47
- Bump @fluentui-react-native/experimental-button to v0.16.108
- Bump @fluentui-react-native/experimental-checkbox to v0.13.51
- Bump @fluentui-react-native/experimental-menu-button to v0.6.49
- Bump @fluentui-react-native/input to v0.1.2
- Bump @fluentui-react-native/menu to v1.5.0
- Bump @fluentui-react-native/notification to v0.21.52
- Bump @fluentui/react-native to v0.36.22

## 0.140.0

Tue, 11 Apr 2023 10:42:50 GMT

### Minor changes

- Add new component - input (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/input to v0.1.1

## 0.139.0

Mon, 10 Apr 2023 19:48:24 GMT

### Minor changes

- add tracker svg for win32 (email not defined)
- Bump @fluentui-react-native/avatar to v1.8.11
- Bump @fluentui-react-native/badge to v0.5.8
- Bump @fluentui-react-native/button to v0.32.49
- Bump @fluentui-react-native/divider to v0.3.15
- Bump @fluentui-react-native/dropdown to v0.7.46
- Bump @fluentui-react-native/experimental-button to v0.16.107
- Bump @fluentui-react-native/experimental-checkbox to v0.13.50
- Bump @fluentui-react-native/experimental-menu-button to v0.6.48
- Bump @fluentui-react-native/experimental-radio-group to v0.9.33
- Bump @fluentui-react-native/experimental-shadow to v0.2.80
- Bump @fluentui-react-native/experimental-tabs to v0.8.46
- Bump @fluentui-react-native/experimental-text to v0.11.62
- Bump @fluentui-react-native/icon to v0.17.25
- Bump @fluentui-react-native/interactive-hooks to v0.22.29
- Bump @fluentui-react-native/menu to v1.4.34
- Bump @fluentui-react-native/notification to v0.21.51
- Bump @fluentui-react-native/spinner to v0.3.0
- Bump @fluentui-react-native/stack to v0.7.63
- Bump @fluentui-react-native/switch to v0.8.40
- Bump @fluentui-react-native/text to v0.19.31
- Bump @fluentui/react-native to v0.36.21
- Bump @fluentui-react-native/focus-zone to v0.11.41

### Patches

- align-deps: Fix warnigns and issues (sanajmi@microsoft.com)

## 0.138.0

Mon, 10 Apr 2023 16:10:16 GMT

### Minor changes

- Fix default avatar rendering and e2e section (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/apple-theme to v0.20.0
- Bump @fluentui-react-native/avatar to v1.8.10
- Bump @fluentui-react-native/experimental-appearance-additions to v0.4.0
- Bump @fluentui-react-native/experimental-radio-group to v0.9.32
- Bump @fluentui-react-native/notification to v0.21.50
- Bump @fluentui-react-native/switch to v0.8.39

### Patches

- Add new example for Switch on/off text section (winlarry@microsoft.com)
- Trigger manual bump (no changes) (krsiler@microsoft.com)
- fix npm publish pipeline (krsiler@microsoft.com)

## 0.137.0

Tue, 28 Mar 2023 12:35:36 GMT

### Minor changes

- Fix version (email not defined)

## 0.136.6

Mon, 27 Mar 2023 21:16:26 GMT

### Patches

- polish bug fixes (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.9.31

## 0.136.5

Fri, 24 Mar 2023 15:52:40 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.33

## 0.136.4

Thu, 23 Mar 2023 20:49:23 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.8.8
- Bump @fluentui-react-native/badge to v0.5.7
- Bump @fluentui-react-native/button to v0.32.48
- Bump @fluentui-react-native/divider to v0.3.14
- Bump @fluentui-react-native/dropdown to v0.7.45
- Bump @fluentui-react-native/experimental-button to v0.16.106
- Bump @fluentui-react-native/experimental-checkbox to v0.13.49
- Bump @fluentui-react-native/experimental-menu-button to v0.6.47
- Bump @fluentui-react-native/experimental-radio-group to v0.9.30
- Bump @fluentui-react-native/experimental-shadow to v0.2.79
- Bump @fluentui-react-native/experimental-tabs to v0.8.45
- Bump @fluentui-react-native/experimental-text to v0.11.61
- Bump @fluentui-react-native/icon to v0.17.24
- Bump @fluentui-react-native/interactive-hooks to v0.22.28
- Bump @fluentui-react-native/menu to v1.4.32
- Bump @fluentui-react-native/notification to v0.21.49
- Bump @fluentui-react-native/stack to v0.7.62
- Bump @fluentui-react-native/switch to v0.8.38
- Bump @fluentui-react-native/text to v0.19.30
- Bump @fluentui/react-native to v0.36.20
- Bump @fluentui-react-native/spinner to v0.2.12
- Bump @fluentui-react-native/focus-zone to v0.11.40

## 0.136.3

Thu, 23 Mar 2023 18:29:45 GMT

### Patches

- Move divider package from experimental to components (winlarry@microsoft.com)

## 0.136.2

Thu, 23 Mar 2023 13:35:57 GMT

### Patches

- Add test to catch render error for custom menutrigger (krsiler@microsoft.com)
- Bump @fluentui-react-native/menu to v1.4.31

## 0.136.1

Thu, 23 Mar 2023 06:05:12 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.30

## 0.136.0

Wed, 22 Mar 2023 18:48:13 GMT

### Minor changes

- Update switch spec link (winlarry@microsoft.com)
- Bump @fluentui/react-native to v0.36.19

## 0.135.3

Tue, 21 Mar 2023 21:53:45 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.17.2
- Bump @fluentui-react-native/apple-theme to v0.19.2
- Bump @fluentui-react-native/avatar to v1.8.7
- Bump @fluentui-react-native/badge to v0.5.6
- Bump @fluentui-react-native/button to v0.32.47
- Bump @fluentui-react-native/default-theme to v0.18.2
- Bump @fluentui-react-native/divider to v0.3.13
- Bump @fluentui-react-native/dropdown to v0.7.44
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.25
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.9
- Bump @fluentui-react-native/experimental-avatar to v0.17.23
- Bump @fluentui-react-native/experimental-button to v0.16.105
- Bump @fluentui-react-native/experimental-checkbox to v0.13.48
- Bump @fluentui-react-native/experimental-expander to v0.5.25
- Bump @fluentui-react-native/experimental-menu-button to v0.6.46
- Bump @fluentui-react-native/experimental-radio-group to v0.9.29
- Bump @fluentui-react-native/experimental-shadow to v0.2.78
- Bump @fluentui-react-native/experimental-shimmer to v0.8.27
- Bump @fluentui-react-native/experimental-tabs to v0.8.44
- Bump @fluentui-react-native/experimental-text to v0.11.60
- Bump @fluentui-react-native/framework to v0.9.8
- Bump @fluentui-react-native/icon to v0.17.23
- Bump @fluentui-react-native/interactive-hooks to v0.22.27
- Bump @fluentui-react-native/menu to v1.4.29
- Bump @fluentui-react-native/notification to v0.21.48
- Bump @fluentui-react-native/separator to v0.14.22
- Bump @fluentui-react-native/stack to v0.7.61
- Bump @fluentui-react-native/switch to v0.8.37
- Bump @fluentui-react-native/text to v0.19.29
- Bump @fluentui-react-native/theming-utils to v0.23.10
- Bump @fluentui-react-native/win32-theme to v0.25.10
- Bump @fluentui/react-native to v0.36.18
- Bump @fluentui-react-native/spinner to v0.2.11
- Bump @fluentui-react-native/focus-zone to v0.11.39

## 0.135.2

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.17.1
- Bump @fluentui-react-native/apple-theme to v0.19.1
- Bump @fluentui-react-native/avatar to v1.8.6
- Bump @fluentui-react-native/badge to v0.5.5
- Bump @fluentui-react-native/button to v0.32.46
- Bump @fluentui-react-native/default-theme to v0.18.1
- Bump @fluentui-react-native/divider to v0.3.12
- Bump @fluentui-react-native/dropdown to v0.7.43
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.24
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.8
- Bump @fluentui-react-native/experimental-avatar to v0.17.22
- Bump @fluentui-react-native/experimental-button to v0.16.104
- Bump @fluentui-react-native/experimental-checkbox to v0.13.47
- Bump @fluentui-react-native/experimental-expander to v0.5.24
- Bump @fluentui-react-native/experimental-menu-button to v0.6.45
- Bump @fluentui-react-native/experimental-radio-group to v0.9.28
- Bump @fluentui-react-native/experimental-shadow to v0.2.77
- Bump @fluentui-react-native/experimental-shimmer to v0.8.26
- Bump @fluentui-react-native/experimental-tabs to v0.8.43
- Bump @fluentui-react-native/experimental-text to v0.11.59
- Bump @fluentui-react-native/framework to v0.9.7
- Bump @fluentui-react-native/icon to v0.17.22
- Bump @fluentui-react-native/interactive-hooks to v0.22.26
- Bump @fluentui-react-native/menu to v1.4.28
- Bump @fluentui-react-native/notification to v0.21.47
- Bump @fluentui-react-native/separator to v0.14.21
- Bump @fluentui-react-native/stack to v0.7.60
- Bump @fluentui-react-native/switch to v0.8.36
- Bump @fluentui-react-native/text to v0.19.28
- Bump @fluentui-react-native/theming-utils to v0.23.9
- Bump @fluentui-react-native/win32-theme to v0.25.9
- Bump @fluentui/react-native to v0.36.17
- Bump @fluentui-react-native/spinner to v0.2.10
- Bump @fluentui-react-native/focus-zone to v0.11.38

## 0.135.1

Fri, 17 Mar 2023 20:54:52 GMT

### Patches

- Bump @fluentui-react-native/win32-theme to v0.25.8

## 0.135.0

Fri, 17 Mar 2023 14:13:25 GMT

### Minor changes

- IconTests (email not defined)
- Bump @fluentui-react-native/avatar to v1.8.5
- Bump @fluentui-react-native/badge to v0.5.4
- Bump @fluentui-react-native/button to v0.32.45
- Bump @fluentui-react-native/divider to v0.3.11
- Bump @fluentui-react-native/dropdown to v0.7.42
- Bump @fluentui-react-native/experimental-button to v0.16.103
- Bump @fluentui-react-native/experimental-menu-button to v0.6.44
- Bump @fluentui-react-native/experimental-tabs to v0.8.42
- Bump @fluentui-react-native/icon to v0.17.21
- Bump @fluentui-react-native/menu to v1.4.27
- Bump @fluentui-react-native/notification to v0.21.46
- Bump @fluentui/react-native to v0.36.16

## 0.134.41

Thu, 16 Mar 2023 21:46:56 GMT

### Patches

- Implement n of m on menuitems (krsiler@microsoft.com)
- Bump @fluentui-react-native/menu to v1.4.26
- Bump @fluentui-react-native/win32-theme to v0.25.7

## 0.134.40

Thu, 16 Mar 2023 18:23:39 GMT

### Patches

- Add warning on badge tester badge when shadow shouldn't be applied (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/avatar to v1.8.4
- Bump @fluentui-react-native/badge to v0.5.3

## 0.134.39

Wed, 15 Mar 2023 07:15:41 GMT

### Patches

- fix neutralforeground1 (rohanpd.work@gmail.com)

## 0.134.38

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.17.0
- Bump @fluentui-react-native/apple-theme to v0.19.0
- Bump @fluentui-react-native/avatar to v1.8.3
- Bump @fluentui-react-native/badge to v0.5.2
- Bump @fluentui-react-native/button to v0.32.44
- Bump @fluentui-react-native/default-theme to v0.18.0
- Bump @fluentui-react-native/divider to v0.3.10
- Bump @fluentui-react-native/dropdown to v0.7.41
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.23
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.7
- Bump @fluentui-react-native/experimental-avatar to v0.17.21
- Bump @fluentui-react-native/experimental-button to v0.16.102
- Bump @fluentui-react-native/experimental-checkbox to v0.13.46
- Bump @fluentui-react-native/experimental-expander to v0.5.23
- Bump @fluentui-react-native/experimental-menu-button to v0.6.43
- Bump @fluentui-react-native/experimental-radio-group to v0.9.27
- Bump @fluentui-react-native/experimental-shadow to v0.2.76
- Bump @fluentui-react-native/experimental-shimmer to v0.8.25
- Bump @fluentui-react-native/experimental-tabs to v0.8.41
- Bump @fluentui-react-native/experimental-text to v0.11.58
- Bump @fluentui-react-native/framework to v0.9.6
- Bump @fluentui-react-native/icon to v0.17.20
- Bump @fluentui-react-native/interactive-hooks to v0.22.25
- Bump @fluentui-react-native/menu to v1.4.25
- Bump @fluentui-react-native/notification to v0.21.45
- Bump @fluentui-react-native/separator to v0.14.20
- Bump @fluentui-react-native/stack to v0.7.59
- Bump @fluentui-react-native/switch to v0.8.35
- Bump @fluentui-react-native/text to v0.19.27
- Bump @fluentui-react-native/theme to v0.8.3
- Bump @fluentui-react-native/theme-tokens to v0.24.5
- Bump @fluentui-react-native/theme-types to v0.31.0
- Bump @fluentui-react-native/theming-utils to v0.23.8
- Bump @fluentui-react-native/win32-theme to v0.25.6
- Bump @fluentui/react-native to v0.36.15
- Bump @fluentui-react-native/spinner to v0.2.9
- Bump @fluentui-react-native/focus-zone to v0.11.37

## 0.134.37

Tue, 14 Mar 2023 18:43:07 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.8.2
- Bump @fluentui-react-native/button to v0.32.43
- Bump @fluentui-react-native/dropdown to v0.7.40
- Bump @fluentui-react-native/experimental-button to v0.16.101
- Bump @fluentui-react-native/experimental-menu-button to v0.6.42
- Bump @fluentui-react-native/experimental-radio-group to v0.9.26
- Bump @fluentui-react-native/experimental-tabs to v0.8.40
- Bump @fluentui-react-native/menu to v1.4.24
- Bump @fluentui-react-native/notification to v0.21.44
- Bump @fluentui-react-native/switch to v0.8.34
- Bump @fluentui/react-native to v0.36.14

## 0.134.36

Tue, 14 Mar 2023 03:45:40 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.13.45
- Bump @fluentui/react-native to v0.36.13

## 0.134.35

Mon, 13 Mar 2023 22:51:11 GMT

### Patches

- Add more test cases (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.32.42
- Bump @fluentui-react-native/dropdown to v0.7.39
- Bump @fluentui-react-native/experimental-button to v0.16.100
- Bump @fluentui-react-native/experimental-menu-button to v0.6.41
- Bump @fluentui-react-native/menu to v1.4.23
- Bump @fluentui-react-native/notification to v0.21.43
- Bump @fluentui/react-native to v0.36.12

## 0.134.34

Sat, 11 Mar 2023 01:50:21 GMT

### Patches

- Bump @fluentui-react-native/divider to v0.3.9

## 0.134.33

Fri, 10 Mar 2023 00:08:36 GMT

### Patches

- Remove duplicate Button test section. (winlarry@microsoft.com)
- Bump @fluentui-react-native/button to v0.32.41
- Bump @fluentui-react-native/dropdown to v0.7.38
- Bump @fluentui-react-native/experimental-button to v0.16.99
- Bump @fluentui-react-native/experimental-menu-button to v0.6.40
- Bump @fluentui-react-native/menu to v1.4.22
- Bump @fluentui-react-native/notification to v0.21.42
- Bump @fluentui/react-native to v0.36.11

## 0.134.32

Wed, 08 Mar 2023 23:41:31 GMT

### Patches

- Update divider test page (winlarry@microsoft.com)
- Bump @fluentui-react-native/divider to v0.3.8

## 0.134.31

Wed, 08 Mar 2023 02:06:17 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.21

## 0.134.30

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.16.10
- Bump @fluentui-react-native/apple-theme to v0.18.16
- Bump @fluentui-react-native/avatar to v1.8.1
- Bump @fluentui-react-native/badge to v0.5.1
- Bump @fluentui-react-native/button to v0.32.40
- Bump @fluentui-react-native/default-theme to v0.17.5
- Bump @fluentui-react-native/divider to v0.3.7
- Bump @fluentui-react-native/dropdown to v0.7.37
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.22
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.6
- Bump @fluentui-react-native/experimental-avatar to v0.17.20
- Bump @fluentui-react-native/experimental-button to v0.16.98
- Bump @fluentui-react-native/experimental-checkbox to v0.13.44
- Bump @fluentui-react-native/experimental-expander to v0.5.22
- Bump @fluentui-react-native/experimental-menu-button to v0.6.39
- Bump @fluentui-react-native/experimental-radio-group to v0.9.25
- Bump @fluentui-react-native/experimental-shadow to v0.2.75
- Bump @fluentui-react-native/experimental-shimmer to v0.8.24
- Bump @fluentui-react-native/experimental-tabs to v0.8.39
- Bump @fluentui-react-native/experimental-text to v0.11.57
- Bump @fluentui-react-native/framework to v0.9.5
- Bump @fluentui-react-native/icon to v0.17.19
- Bump @fluentui-react-native/interactive-hooks to v0.22.24
- Bump @fluentui-react-native/menu to v1.4.20
- Bump @fluentui-react-native/notification to v0.21.41
- Bump @fluentui-react-native/separator to v0.14.19
- Bump @fluentui-react-native/stack to v0.7.58
- Bump @fluentui-react-native/switch to v0.8.33
- Bump @fluentui-react-native/text to v0.19.26
- Bump @fluentui-react-native/theming-utils to v0.23.7
- Bump @fluentui-react-native/win32-theme to v0.25.5
- Bump @fluentui/react-native to v0.36.10
- Bump @fluentui-react-native/spinner to v0.2.8
- Bump @fluentui-react-native/focus-zone to v0.11.36

## 0.134.29

Tue, 07 Mar 2023 19:54:39 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.19

## 0.134.28

Tue, 07 Mar 2023 07:23:34 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.8.0
- Bump @fluentui-react-native/badge to v0.5.0

## 0.134.27

Sat, 04 Mar 2023 00:02:26 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.7.3
- Bump @fluentui-react-native/badge to v0.4.34
- Bump @fluentui-react-native/button to v0.32.39
- Bump @fluentui-react-native/divider to v0.3.6
- Bump @fluentui-react-native/dropdown to v0.7.36
- Bump @fluentui-react-native/experimental-button to v0.16.97
- Bump @fluentui-react-native/experimental-checkbox to v0.13.43
- Bump @fluentui-react-native/experimental-menu-button to v0.6.38
- Bump @fluentui-react-native/experimental-radio-group to v0.9.24
- Bump @fluentui-react-native/experimental-shadow to v0.2.74
- Bump @fluentui-react-native/experimental-tabs to v0.8.38
- Bump @fluentui-react-native/experimental-text to v0.11.56
- Bump @fluentui-react-native/icon to v0.17.18
- Bump @fluentui-react-native/interactive-hooks to v0.22.23
- Bump @fluentui-react-native/menu to v1.4.18
- Bump @fluentui-react-native/notification to v0.21.40
- Bump @fluentui-react-native/stack to v0.7.57
- Bump @fluentui-react-native/switch to v0.8.32
- Bump @fluentui-react-native/text to v0.19.25
- Bump @fluentui/react-native to v0.36.9
- Bump @fluentui-react-native/spinner to v0.2.7
- Bump @fluentui-react-native/focus-zone to v0.11.35

## 0.134.26

Fri, 03 Mar 2023 15:38:20 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.17

## 0.134.25

Fri, 03 Mar 2023 06:47:25 GMT

### Patches

- Example (email not defined)
- Bump @fluentui-react-native/android-theme to v0.16.9
- Bump @fluentui-react-native/apple-theme to v0.18.15
- Bump @fluentui-react-native/avatar to v1.7.2
- Bump @fluentui-react-native/badge to v0.4.33
- Bump @fluentui-react-native/button to v0.32.38
- Bump @fluentui-react-native/default-theme to v0.17.4
- Bump @fluentui-react-native/divider to v0.3.5
- Bump @fluentui-react-native/dropdown to v0.7.35
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.21
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.5
- Bump @fluentui-react-native/experimental-avatar to v0.17.19
- Bump @fluentui-react-native/experimental-button to v0.16.96
- Bump @fluentui-react-native/experimental-checkbox to v0.13.42
- Bump @fluentui-react-native/experimental-expander to v0.5.21
- Bump @fluentui-react-native/experimental-menu-button to v0.6.37
- Bump @fluentui-react-native/experimental-radio-group to v0.9.23
- Bump @fluentui-react-native/experimental-shadow to v0.2.73
- Bump @fluentui-react-native/experimental-shimmer to v0.8.23
- Bump @fluentui-react-native/experimental-tabs to v0.8.37
- Bump @fluentui-react-native/experimental-text to v0.11.55
- Bump @fluentui-react-native/framework to v0.9.4
- Bump @fluentui-react-native/icon to v0.17.17
- Bump @fluentui-react-native/interactive-hooks to v0.22.22
- Bump @fluentui-react-native/menu to v1.4.16
- Bump @fluentui-react-native/notification to v0.21.39
- Bump @fluentui-react-native/separator to v0.14.18
- Bump @fluentui-react-native/stack to v0.7.56
- Bump @fluentui-react-native/switch to v0.8.31
- Bump @fluentui-react-native/text to v0.19.24
- Bump @fluentui-react-native/theme to v0.8.2
- Bump @fluentui-react-native/theme-tokens to v0.24.4
- Bump @fluentui-react-native/theme-types to v0.30.4
- Bump @fluentui-react-native/theming-utils to v0.23.6
- Bump @fluentui-react-native/win32-theme to v0.25.4
- Bump @fluentui/react-native to v0.36.8
- Bump @fluentui-react-native/spinner to v0.2.6
- Bump @fluentui-react-native/focus-zone to v0.11.34

## 0.134.24

Thu, 02 Mar 2023 19:11:57 GMT

### Patches

- Add test (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.7.1
- Bump @fluentui-react-native/badge to v0.4.32
- Bump @fluentui-react-native/button to v0.32.37
- Bump @fluentui-react-native/divider to v0.3.4
- Bump @fluentui-react-native/dropdown to v0.7.34
- Bump @fluentui-react-native/experimental-button to v0.16.95
- Bump @fluentui-react-native/experimental-menu-button to v0.6.36
- Bump @fluentui-react-native/experimental-tabs to v0.8.36
- Bump @fluentui-react-native/icon to v0.17.16
- Bump @fluentui-react-native/menu to v1.4.15
- Bump @fluentui-react-native/notification to v0.21.38
- Bump @fluentui/react-native to v0.36.7

## 0.134.23

Wed, 01 Mar 2023 23:22:12 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.14

## 0.134.22

Wed, 01 Mar 2023 05:47:50 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.7.0

## 0.134.21

Tue, 28 Feb 2023 21:34:10 GMT

### Patches

- Fix checkbox focus issues on windows (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/avatar to v1.6.10
- Bump @fluentui-react-native/badge to v0.4.31
- Bump @fluentui-react-native/button to v0.32.36
- Bump @fluentui-react-native/divider to v0.3.3
- Bump @fluentui-react-native/dropdown to v0.7.33
- Bump @fluentui-react-native/experimental-button to v0.16.94
- Bump @fluentui-react-native/experimental-checkbox to v0.13.41
- Bump @fluentui-react-native/experimental-menu-button to v0.6.35
- Bump @fluentui-react-native/experimental-radio-group to v0.9.22
- Bump @fluentui-react-native/experimental-shadow to v0.2.72
- Bump @fluentui-react-native/experimental-tabs to v0.8.35
- Bump @fluentui-react-native/experimental-text to v0.11.54
- Bump @fluentui-react-native/icon to v0.17.15
- Bump @fluentui-react-native/interactive-hooks to v0.22.21
- Bump @fluentui-react-native/menu to v1.4.13
- Bump @fluentui-react-native/notification to v0.21.37
- Bump @fluentui-react-native/stack to v0.7.55
- Bump @fluentui-react-native/switch to v0.8.30
- Bump @fluentui-react-native/text to v0.19.23
- Bump @fluentui/react-native to v0.36.6
- Bump @fluentui-react-native/spinner to v0.2.5
- Bump @fluentui-react-native/focus-zone to v0.11.33

## 0.134.20

Tue, 28 Feb 2023 20:13:08 GMT

### Patches

- Bump @fluentui-react-native/divider to v0.3.2

## 0.134.19

Tue, 28 Feb 2023 12:20:28 GMT

### Patches

- update spinner docs & fix props (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/spinner to v0.2.4

## 0.134.18

Tue, 28 Feb 2023 11:24:37 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.8.29

## 0.134.17

Sat, 25 Feb 2023 01:17:04 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.12

## 0.134.16

Fri, 24 Feb 2023 23:53:36 GMT

### Patches

- Update shadow component to only set a style prop if it is defined (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/avatar to v1.6.9
- Bump @fluentui-react-native/badge to v0.4.30
- Bump @fluentui-react-native/button to v0.32.35
- Bump @fluentui-react-native/dropdown to v0.7.32
- Bump @fluentui-react-native/experimental-button to v0.16.93
- Bump @fluentui-react-native/experimental-menu-button to v0.6.34
- Bump @fluentui-react-native/experimental-shadow to v0.2.71
- Bump @fluentui-react-native/menu to v1.4.11
- Bump @fluentui-react-native/notification to v0.21.36
- Bump @fluentui/react-native to v0.36.5

## 0.134.15

Fri, 24 Feb 2023 20:39:59 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/android-theme to v0.16.8
- Bump @fluentui-react-native/apple-theme to v0.18.14
- Bump @fluentui-react-native/avatar to v1.6.8
- Bump @fluentui-react-native/badge to v0.4.29
- Bump @fluentui-react-native/button to v0.32.34
- Bump @fluentui-react-native/default-theme to v0.17.3
- Bump @fluentui-react-native/divider to v0.3.1
- Bump @fluentui-react-native/dropdown to v0.7.31
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.20
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.4
- Bump @fluentui-react-native/experimental-avatar to v0.17.18
- Bump @fluentui-react-native/experimental-button to v0.16.92
- Bump @fluentui-react-native/experimental-checkbox to v0.13.40
- Bump @fluentui-react-native/experimental-expander to v0.5.20
- Bump @fluentui-react-native/experimental-menu-button to v0.6.33
- Bump @fluentui-react-native/experimental-radio-group to v0.9.21
- Bump @fluentui-react-native/experimental-shadow to v0.2.70
- Bump @fluentui-react-native/experimental-shimmer to v0.8.22
- Bump @fluentui-react-native/experimental-tabs to v0.8.34
- Bump @fluentui-react-native/experimental-text to v0.11.53
- Bump @fluentui-react-native/framework to v0.9.3
- Bump @fluentui-react-native/icon to v0.17.14
- Bump @fluentui-react-native/interactive-hooks to v0.22.20
- Bump @fluentui-react-native/menu to v1.4.10
- Bump @fluentui-react-native/merge-props to v0.5.3
- Bump @fluentui-react-native/notification to v0.21.35
- Bump @fluentui-react-native/separator to v0.14.17
- Bump @fluentui-react-native/stack to v0.7.54
- Bump @fluentui-react-native/switch to v0.8.28
- Bump @fluentui-react-native/text to v0.19.22
- Bump @fluentui-react-native/theme to v0.8.1
- Bump @fluentui-react-native/theme-tokens to v0.24.3
- Bump @fluentui-react-native/theme-types to v0.30.3
- Bump @fluentui-react-native/themed-stylesheet to v1.4.3
- Bump @fluentui-react-native/theming-utils to v0.23.5
- Bump @fluentui-react-native/win32-theme to v0.25.3
- Bump @fluentui/react-native to v0.36.4
- Bump @fluentui-react-native/spinner to v0.2.3
- Bump @fluentui-react-native/focus-zone to v0.11.32

## 0.134.14

Fri, 24 Feb 2023 03:20:53 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.9

## 0.134.13

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Add examples for customized dividers (winlarry@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.16.7
- Bump @fluentui-react-native/apple-theme to v0.18.13
- Bump @fluentui-react-native/avatar to v1.6.7
- Bump @fluentui-react-native/badge to v0.4.28
- Bump @fluentui-react-native/button to v0.32.33
- Bump @fluentui-react-native/default-theme to v0.17.2
- Bump @fluentui-react-native/divider to v0.3.0
- Bump @fluentui-react-native/dropdown to v0.7.30
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.19
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.3
- Bump @fluentui-react-native/experimental-avatar to v0.17.17
- Bump @fluentui-react-native/experimental-button to v0.16.91
- Bump @fluentui-react-native/experimental-checkbox to v0.13.39
- Bump @fluentui-react-native/experimental-expander to v0.5.19
- Bump @fluentui-react-native/experimental-menu-button to v0.6.32
- Bump @fluentui-react-native/experimental-radio-group to v0.9.20
- Bump @fluentui-react-native/experimental-shadow to v0.2.69
- Bump @fluentui-react-native/experimental-shimmer to v0.8.21
- Bump @fluentui-react-native/experimental-tabs to v0.8.33
- Bump @fluentui-react-native/experimental-text to v0.11.52
- Bump @fluentui-react-native/framework to v0.9.2
- Bump @fluentui-react-native/icon to v0.17.13
- Bump @fluentui-react-native/interactive-hooks to v0.22.19
- Bump @fluentui-react-native/menu to v1.4.8
- Bump @fluentui-react-native/notification to v0.21.34
- Bump @fluentui-react-native/separator to v0.14.16
- Bump @fluentui-react-native/stack to v0.7.53
- Bump @fluentui-react-native/switch to v0.8.27
- Bump @fluentui-react-native/text to v0.19.21
- Bump @fluentui-react-native/theming-utils to v0.23.4
- Bump @fluentui-react-native/win32-theme to v0.25.2
- Bump @fluentui/react-native to v0.36.3
- Bump @fluentui-react-native/spinner to v0.2.2
- Bump @fluentui-react-native/focus-zone to v0.11.31

## 0.134.12

Thu, 23 Feb 2023 22:09:21 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.7

## 0.134.11

Wed, 22 Feb 2023 20:36:09 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.18.12
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.2
- Bump @fluentui-react-native/notification to v0.21.33

## 0.134.10

Wed, 22 Feb 2023 18:07:14 GMT

### Patches

- Bump @fluentui-react-native/divider to v0.2.4

## 0.134.9

Tue, 21 Feb 2023 17:18:05 GMT

### Patches

- Fix brand for Office Theme (ruaraki@microsoft.com)

## 0.134.8

Fri, 17 Feb 2023 22:33:14 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.4.6

## 0.134.7

Fri, 17 Feb 2023 06:30:14 GMT

### Patches

- Update native modules to FUA 0.13 (mischreiber@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.17.16
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.6

## 0.134.6

Fri, 17 Feb 2023 01:34:44 GMT

### Patches

- Bump @fluentui-react-native/divider to v0.2.3
- Bump @fluentui-react-native/menu to v1.4.5

## 0.134.5

Thu, 16 Feb 2023 22:05:56 GMT

### Patches

- Add hasTooltips as MenuList prop (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v1.4.4

## 0.134.4

Thu, 16 Feb 2023 00:29:35 GMT

### Patches

- Add Divider E2E tests for desktop platforms (winlarry@microsoft.com)

## 0.134.3

Wed, 15 Feb 2023 18:30:10 GMT

### Patches

- impl mobile divider (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/divider to v0.2.2

## 0.134.2

Wed, 15 Feb 2023 00:51:10 GMT

### Patches

- Bump @fluentui-react-native/divider to v0.2.1

## 0.134.1

Tue, 14 Feb 2023 22:22:51 GMT

### Patches

- Copy Android tokens to iOS (saadnajmi2@gmail.com)
- Bump @fluentui-react-native/avatar to v1.6.6
- Bump @fluentui-react-native/badge to v0.4.27
- Bump @fluentui-react-native/button to v0.32.32
- Bump @fluentui-react-native/dropdown to v0.7.29
- Bump @fluentui-react-native/experimental-button to v0.16.90
- Bump @fluentui-react-native/experimental-checkbox to v0.13.38
- Bump @fluentui-react-native/experimental-menu-button to v0.6.31
- Bump @fluentui-react-native/experimental-radio-group to v0.9.19
- Bump @fluentui-react-native/experimental-shadow to v0.2.68
- Bump @fluentui-react-native/experimental-shimmer to v0.8.20
- Bump @fluentui-react-native/menu to v1.4.3
- Bump @fluentui-react-native/notification to v0.21.32
- Bump @fluentui-react-native/switch to v0.8.26
- Bump @fluentui/react-native to v0.36.2

## 0.134.0

Tue, 14 Feb 2023 21:33:24 GMT

### Minor changes

- Add retractable E2E sections to tester component pages (winlarry@microsoft.com)

## 0.133.1

Tue, 14 Feb 2023 01:26:19 GMT

### Patches

- Passing in the minWidth token to the patch function (email not defined)
- Bump @fluentui-react-native/menu to v1.4.2

## 0.133.0

Sat, 11 Feb 2023 01:32:30 GMT

### Minor changes

- Add Divider test page (winlarry@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.16.6
- Bump @fluentui-react-native/apple-theme to v0.18.11
- Bump @fluentui-react-native/avatar to v1.6.5
- Bump @fluentui-react-native/badge to v0.4.26
- Bump @fluentui-react-native/button to v0.32.31
- Bump @fluentui-react-native/default-theme to v0.17.1
- Bump @fluentui-react-native/divider to v0.2.0
- Bump @fluentui-react-native/dropdown to v0.7.28
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.18
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.1
- Bump @fluentui-react-native/experimental-avatar to v0.17.15
- Bump @fluentui-react-native/experimental-button to v0.16.89
- Bump @fluentui-react-native/experimental-checkbox to v0.13.37
- Bump @fluentui-react-native/experimental-expander to v0.5.18
- Bump @fluentui-react-native/experimental-menu-button to v0.6.30
- Bump @fluentui-react-native/experimental-radio-group to v0.9.18
- Bump @fluentui-react-native/experimental-shadow to v0.2.67
- Bump @fluentui-react-native/experimental-shimmer to v0.8.19
- Bump @fluentui-react-native/experimental-tabs to v0.8.32
- Bump @fluentui-react-native/experimental-text to v0.11.51
- Bump @fluentui-react-native/framework to v0.9.1
- Bump @fluentui-react-native/icon to v0.17.12
- Bump @fluentui-react-native/interactive-hooks to v0.22.18
- Bump @fluentui-react-native/menu to v1.4.1
- Bump @fluentui-react-native/notification to v0.21.31
- Bump @fluentui-react-native/separator to v0.14.15
- Bump @fluentui-react-native/stack to v0.7.52
- Bump @fluentui-react-native/switch to v0.8.25
- Bump @fluentui-react-native/text to v0.19.20
- Bump @fluentui-react-native/theming-utils to v0.23.3
- Bump @fluentui-react-native/win32-theme to v0.25.1
- Bump @fluentui/react-native to v0.36.1
- Bump @fluentui-react-native/spinner to v0.2.1
- Bump @fluentui-react-native/focus-zone to v0.11.30

## 0.132.0

Fri, 10 Feb 2023 13:12:36 GMT

### Minor changes

- complete spinner strcuture for mobile (rohanpd.work@gmail.com)
- Bump @fluentui/react-native to v0.36.0
- Bump @fluentui-react-native/spinner to v0.2.0

## 0.131.1

Fri, 10 Feb 2023 12:22:56 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.8.24

## 0.131.0

Thu, 09 Feb 2023 22:42:47 GMT

### Minor changes

- support minwidth for menu (email not defined)
- Bump @fluentui-react-native/dropdown to v0.7.27
- Bump @fluentui-react-native/experimental-menu-button to v0.6.29
- Bump @fluentui-react-native/menu to v1.4.0
- Bump @fluentui/react-native to v0.35.19

## 0.130.0

Thu, 09 Feb 2023 19:43:53 GMT

### Minor changes

- Moving Button E2E tests to the bottom of the page (safreibe@microsoft.com)

## 0.129.15

Thu, 09 Feb 2023 17:10:01 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.3.3

## 0.129.14

Thu, 09 Feb 2023 02:18:16 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.3.2

## 0.129.13

Wed, 08 Feb 2023 19:29:35 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.3.1

## 0.129.12

Wed, 08 Feb 2023 01:38:39 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.18.10
- Bump @fluentui-react-native/experimental-appearance-additions to v0.3.0
- Bump @fluentui-react-native/notification to v0.21.30

## 0.129.11

Mon, 06 Feb 2023 23:47:00 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.18.9

## 0.129.10

Mon, 06 Feb 2023 05:53:21 GMT

### Patches

- support menu scroll in win32 (email not defined)
- Bump @fluentui-react-native/dropdown to v0.7.26
- Bump @fluentui-react-native/experimental-menu-button to v0.6.28
- Bump @fluentui-react-native/menu to v1.3.0
- Bump @fluentui/react-native to v0.35.18

## 0.129.9

Sat, 04 Feb 2023 00:37:18 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.21.29

## 0.129.8

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Add testIDs for TabsV1 functional testing (winlarry@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.16.5
- Bump @fluentui-react-native/apple-theme to v0.18.8
- Bump @fluentui-react-native/avatar to v1.6.4
- Bump @fluentui-react-native/badge to v0.4.25
- Bump @fluentui-react-native/button to v0.32.30
- Bump @fluentui-react-native/default-theme to v0.17.0
- Bump @fluentui-react-native/dropdown to v0.7.25
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.17
- Bump @fluentui-react-native/experimental-appearance-additions to v0.2.4
- Bump @fluentui-react-native/experimental-avatar to v0.17.14
- Bump @fluentui-react-native/experimental-button to v0.16.88
- Bump @fluentui-react-native/experimental-checkbox to v0.13.36
- Bump @fluentui-react-native/experimental-expander to v0.5.17
- Bump @fluentui-react-native/experimental-menu-button to v0.6.27
- Bump @fluentui-react-native/experimental-radio-group to v0.9.17
- Bump @fluentui-react-native/experimental-shadow to v0.2.66
- Bump @fluentui-react-native/experimental-shimmer to v0.8.18
- Bump @fluentui-react-native/experimental-tabs to v0.8.31
- Bump @fluentui-react-native/experimental-text to v0.11.50
- Bump @fluentui-react-native/framework to v0.9.0
- Bump @fluentui-react-native/icon to v0.17.11
- Bump @fluentui-react-native/interactive-hooks to v0.22.17
- Bump @fluentui-react-native/menu to v1.2.28
- Bump @fluentui-react-native/notification to v0.21.28
- Bump @fluentui-react-native/separator to v0.14.14
- Bump @fluentui-react-native/stack to v0.7.51
- Bump @fluentui-react-native/switch to v0.8.23
- Bump @fluentui-react-native/text to v0.19.19
- Bump @fluentui-react-native/theme to v0.8.0
- Bump @fluentui-react-native/win32-theme to v0.25.0
- Bump @fluentui/react-native to v0.35.17
- Bump @fluentui-react-native/focus-zone to v0.11.29

## 0.129.7

Thu, 02 Feb 2023 20:52:52 GMT

### Patches

- Remove compound button from iOS (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.32.29
- Bump @fluentui-react-native/dropdown to v0.7.24
- Bump @fluentui-react-native/experimental-button to v0.16.87
- Bump @fluentui-react-native/experimental-menu-button to v0.6.26
- Bump @fluentui-react-native/menu to v1.2.27
- Bump @fluentui-react-native/notification to v0.21.27
- Bump @fluentui/react-native to v0.35.16

## 0.129.6

Thu, 02 Feb 2023 02:18:52 GMT

### Patches

- Remove section containing dead link (78454019+lyzhan7@users.noreply.github.com)
- Fix some type errors when running TS type check for win32 platform (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.8.17

## 0.129.5

Thu, 02 Feb 2023 01:29:39 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.16.4
- Bump @fluentui-react-native/apple-theme to v0.18.7
- Bump @fluentui-react-native/avatar to v1.6.3
- Bump @fluentui-react-native/badge to v0.4.24
- Bump @fluentui-react-native/button to v0.32.28
- Bump @fluentui-react-native/default-theme to v0.16.29
- Bump @fluentui-react-native/dropdown to v0.7.23
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.16
- Bump @fluentui-react-native/experimental-appearance-additions to v0.2.3
- Bump @fluentui-react-native/experimental-avatar to v0.17.13
- Bump @fluentui-react-native/experimental-button to v0.16.86
- Bump @fluentui-react-native/experimental-checkbox to v0.13.35
- Bump @fluentui-react-native/experimental-expander to v0.5.16
- Bump @fluentui-react-native/experimental-menu-button to v0.6.25
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.5
- Bump @fluentui-react-native/experimental-radio-group to v0.9.16
- Bump @fluentui-react-native/experimental-shadow to v0.2.65
- Bump @fluentui-react-native/experimental-shimmer to v0.8.16
- Bump @fluentui-react-native/experimental-tabs to v0.8.30
- Bump @fluentui-react-native/experimental-text to v0.11.49
- Bump @fluentui-react-native/framework to v0.8.39
- Bump @fluentui-react-native/icon to v0.17.10
- Bump @fluentui-react-native/interactive-hooks to v0.22.16
- Bump @fluentui-react-native/menu to v1.2.26
- Bump @fluentui-react-native/notification to v0.21.26
- Bump @fluentui-react-native/separator to v0.14.13
- Bump @fluentui-react-native/stack to v0.7.50
- Bump @fluentui-react-native/switch to v0.8.22
- Bump @fluentui-react-native/text to v0.19.18
- Bump @fluentui-react-native/theme to v0.7.21
- Bump @fluentui-react-native/win32-theme to v0.24.16
- Bump @fluentui/react-native to v0.35.15
- Bump @fluentui-react-native/focus-zone to v0.11.28

## 0.129.4

Wed, 01 Feb 2023 22:33:16 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/android-theme to v0.16.3
- Bump @fluentui-react-native/apple-theme to v0.18.6
- Bump @fluentui-react-native/avatar to v1.6.2
- Bump @fluentui-react-native/badge to v0.4.23
- Bump @fluentui-react-native/button to v0.32.27
- Bump @fluentui-react-native/default-theme to v0.16.28
- Bump @fluentui-react-native/dropdown to v0.7.22
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.15
- Bump @fluentui-react-native/experimental-appearance-additions to v0.2.2
- Bump @fluentui-react-native/experimental-avatar to v0.17.12
- Bump @fluentui-react-native/experimental-button to v0.16.85
- Bump @fluentui-react-native/experimental-checkbox to v0.13.34
- Bump @fluentui-react-native/experimental-expander to v0.5.15
- Bump @fluentui-react-native/experimental-menu-button to v0.6.24
- Bump @fluentui-react-native/experimental-radio-group to v0.9.15
- Bump @fluentui-react-native/experimental-shadow to v0.2.64
- Bump @fluentui-react-native/experimental-shimmer to v0.8.15
- Bump @fluentui-react-native/experimental-tabs to v0.8.29
- Bump @fluentui-react-native/experimental-text to v0.11.48
- Bump @fluentui-react-native/framework to v0.8.38
- Bump @fluentui-react-native/icon to v0.17.9
- Bump @fluentui-react-native/interactive-hooks to v0.22.15
- Bump @fluentui-react-native/menu to v1.2.25
- Bump @fluentui-react-native/merge-props to v0.5.2
- Bump @fluentui-react-native/notification to v0.21.25
- Bump @fluentui-react-native/separator to v0.14.12
- Bump @fluentui-react-native/stack to v0.7.49
- Bump @fluentui-react-native/switch to v0.8.21
- Bump @fluentui-react-native/text to v0.19.17
- Bump @fluentui-react-native/theme to v0.7.20
- Bump @fluentui-react-native/theme-tokens to v0.24.2
- Bump @fluentui-react-native/theme-types to v0.30.2
- Bump @fluentui-react-native/themed-stylesheet to v1.4.2
- Bump @fluentui-react-native/theming-utils to v0.23.2
- Bump @fluentui-react-native/win32-theme to v0.24.15
- Bump @fluentui/react-native to v0.35.14
- Bump @fluentui-react-native/focus-zone to v0.11.27

## 0.129.3

Wed, 01 Feb 2023 18:58:56 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.21.24

## 0.129.2

Tue, 31 Jan 2023 01:29:51 GMT

### Patches

- Make color description wrap (78454019+lyzhan7@users.noreply.github.com)

## 0.129.1

Mon, 30 Jan 2023 22:56:35 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.21.23

## 0.129.0

Mon, 30 Jan 2023 20:48:57 GMT

### Minor changes

- Add global colors to tester (78454019+lyzhan7@users.noreply.github.com)

## 0.128.3

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Fix jest test with better mocking and `memoize` (mischreiber@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.16.2
- Bump @fluentui-react-native/apple-theme to v0.18.5
- Bump @fluentui-react-native/avatar to v1.6.1
- Bump @fluentui-react-native/badge to v0.4.22
- Bump @fluentui-react-native/button to v0.32.26
- Bump @fluentui-react-native/default-theme to v0.16.27
- Bump @fluentui-react-native/dropdown to v0.7.21
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.14
- Bump @fluentui-react-native/experimental-appearance-additions to v0.2.1
- Bump @fluentui-react-native/experimental-avatar to v0.17.11
- Bump @fluentui-react-native/experimental-button to v0.16.84
- Bump @fluentui-react-native/experimental-checkbox to v0.13.33
- Bump @fluentui-react-native/experimental-expander to v0.5.14
- Bump @fluentui-react-native/experimental-menu-button to v0.6.23
- Bump @fluentui-react-native/experimental-radio-group to v0.9.14
- Bump @fluentui-react-native/experimental-shadow to v0.2.63
- Bump @fluentui-react-native/experimental-shimmer to v0.8.14
- Bump @fluentui-react-native/experimental-tabs to v0.8.28
- Bump @fluentui-react-native/experimental-text to v0.11.47
- Bump @fluentui-react-native/framework to v0.8.37
- Bump @fluentui-react-native/icon to v0.17.8
- Bump @fluentui-react-native/interactive-hooks to v0.22.14
- Bump @fluentui-react-native/menu to v1.2.24
- Bump @fluentui-react-native/separator to v0.14.11
- Bump @fluentui-react-native/notification to v0.21.22
- Bump @fluentui-react-native/stack to v0.7.48
- Bump @fluentui-react-native/switch to v0.8.20
- Bump @fluentui-react-native/text to v0.19.16
- Bump @fluentui-react-native/theme to v0.7.19
- Bump @fluentui-react-native/theme-tokens to v0.24.1
- Bump @fluentui-react-native/theme-types to v0.30.1
- Bump @fluentui-react-native/theming-utils to v0.23.1
- Bump @fluentui-react-native/win32-theme to v0.24.14
- Bump @fluentui/react-native to v0.35.13
- Bump @fluentui-react-native/focus-zone to v0.11.26

## 0.128.2

Thu, 26 Jan 2023 18:46:08 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.16.1
- Bump @fluentui-react-native/apple-theme to v0.18.4

## 0.128.1

Thu, 26 Jan 2023 17:47:06 GMT

### Patches

- Adding a new native module, `AppearanceAdditions` (mischreiber@microsoft.com)
- Bump @fluentui-react-native/menu to v1.2.23

## 0.128.0

Wed, 25 Jan 2023 21:31:17 GMT

### Minor changes

- Avatar Android (email not defined)
- Bump @fluentui-react-native/android-theme to v0.16.0
- Bump @fluentui-react-native/apple-theme to v0.18.3
- Bump @fluentui-react-native/avatar to v1.6.0
- Bump @fluentui-react-native/badge to v0.4.21
- Bump @fluentui-react-native/button to v0.32.25
- Bump @fluentui-react-native/default-theme to v0.16.26
- Bump @fluentui-react-native/dropdown to v0.7.20
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.13
- Bump @fluentui-react-native/experimental-avatar to v0.17.10
- Bump @fluentui-react-native/experimental-button to v0.16.83
- Bump @fluentui-react-native/experimental-checkbox to v0.13.32
- Bump @fluentui-react-native/experimental-expander to v0.5.13
- Bump @fluentui-react-native/experimental-menu-button to v0.6.22
- Bump @fluentui-react-native/experimental-radio-group to v0.9.13
- Bump @fluentui-react-native/experimental-shadow to v0.2.62
- Bump @fluentui-react-native/experimental-shimmer to v0.8.13
- Bump @fluentui-react-native/experimental-tabs to v0.8.27
- Bump @fluentui-react-native/experimental-text to v0.11.46
- Bump @fluentui-react-native/framework to v0.8.36
- Bump @fluentui-react-native/icon to v0.17.7
- Bump @fluentui-react-native/interactive-hooks to v0.22.13
- Bump @fluentui-react-native/menu to v1.2.22
- Bump @fluentui-react-native/separator to v0.14.10
- Bump @fluentui-react-native/notification to v0.21.21
- Bump @fluentui-react-native/stack to v0.7.47
- Bump @fluentui-react-native/switch to v0.8.19
- Bump @fluentui-react-native/text to v0.19.15
- Bump @fluentui-react-native/theme to v0.7.18
- Bump @fluentui-react-native/theme-tokens to v0.24.0
- Bump @fluentui-react-native/theme-types to v0.30.0
- Bump @fluentui-react-native/theming-utils to v0.23.0
- Bump @fluentui-react-native/win32-theme to v0.24.13
- Bump @fluentui/react-native to v0.35.12
- Bump @fluentui-react-native/focus-zone to v0.11.25

## 0.127.2

Fri, 20 Jan 2023 21:49:21 GMT

### Patches

- Rename tokens test to color tokens test (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/avatar to v1.5.19
- Bump @fluentui-react-native/badge to v0.4.20
- Bump @fluentui-react-native/button to v0.32.24
- Bump @fluentui-react-native/dropdown to v0.7.19
- Bump @fluentui-react-native/experimental-button to v0.16.82
- Bump @fluentui-react-native/experimental-checkbox to v0.13.31
- Bump @fluentui-react-native/experimental-menu-button to v0.6.21
- Bump @fluentui-react-native/experimental-radio-group to v0.9.12
- Bump @fluentui-react-native/experimental-tabs to v0.8.26
- Bump @fluentui-react-native/experimental-text to v0.11.45
- Bump @fluentui-react-native/icon to v0.17.6
- Bump @fluentui-react-native/menu to v1.2.21
- Bump @fluentui-react-native/notification to v0.21.20
- Bump @fluentui-react-native/stack to v0.7.46
- Bump @fluentui-react-native/switch to v0.8.18
- Bump @fluentui-react-native/text to v0.19.14
- Bump @fluentui/react-native to v0.35.11

## 0.127.1

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.15.9
- Bump @fluentui-react-native/apple-theme to v0.18.2
- Bump @fluentui-react-native/avatar to v1.5.18
- Bump @fluentui-react-native/badge to v0.4.19
- Bump @fluentui-react-native/button to v0.32.23
- Bump @fluentui-react-native/default-theme to v0.16.25
- Bump @fluentui-react-native/dropdown to v0.7.18
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.12
- Bump @fluentui-react-native/experimental-avatar to v0.17.9
- Bump @fluentui-react-native/experimental-button to v0.16.81
- Bump @fluentui-react-native/experimental-checkbox to v0.13.30
- Bump @fluentui-react-native/experimental-expander to v0.5.12
- Bump @fluentui-react-native/experimental-menu-button to v0.6.20
- Bump @fluentui-react-native/experimental-radio-group to v0.9.11
- Bump @fluentui-react-native/experimental-shadow to v0.2.61
- Bump @fluentui-react-native/experimental-shimmer to v0.8.12
- Bump @fluentui-react-native/experimental-tabs to v0.8.25
- Bump @fluentui-react-native/experimental-text to v0.11.44
- Bump @fluentui-react-native/framework to v0.8.35
- Bump @fluentui-react-native/icon to v0.17.5
- Bump @fluentui-react-native/interactive-hooks to v0.22.12
- Bump @fluentui-react-native/menu to v1.2.20
- Bump @fluentui-react-native/separator to v0.14.9
- Bump @fluentui-react-native/notification to v0.21.19
- Bump @fluentui-react-native/stack to v0.7.45
- Bump @fluentui-react-native/switch to v0.8.17
- Bump @fluentui-react-native/text to v0.19.13
- Bump @fluentui-react-native/theme-tokens to v0.23.2
- Bump @fluentui-react-native/theming-utils to v0.22.2
- Bump @fluentui-react-native/win32-theme to v0.24.12
- Bump @fluentui/react-native to v0.35.10
- Bump @fluentui-react-native/focus-zone to v0.11.24

## 0.127.0

Fri, 20 Jan 2023 01:45:16 GMT

### Minor changes

- Add test page as a playground for various icon packages available on the internet. (warleu@microsoft.com)

## 0.126.37

Wed, 18 Jan 2023 22:36:15 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.9.10

## 0.126.36

Wed, 18 Jan 2023 19:14:23 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.9.9

## 0.126.35

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.15.8
- Bump @fluentui-react-native/apple-theme to v0.18.1
- Bump @fluentui-react-native/avatar to v1.5.17
- Bump @fluentui-react-native/badge to v0.4.18
- Bump @fluentui-react-native/button to v0.32.22
- Bump @fluentui-react-native/default-theme to v0.16.24
- Bump @fluentui-react-native/dropdown to v0.7.17
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.11
- Bump @fluentui-react-native/experimental-avatar to v0.17.8
- Bump @fluentui-react-native/experimental-button to v0.16.80
- Bump @fluentui-react-native/experimental-checkbox to v0.13.29
- Bump @fluentui-react-native/experimental-expander to v0.5.11
- Bump @fluentui-react-native/experimental-menu-button to v0.6.19
- Bump @fluentui-react-native/experimental-radio-group to v0.9.8
- Bump @fluentui-react-native/experimental-shadow to v0.2.60
- Bump @fluentui-react-native/experimental-shimmer to v0.8.11
- Bump @fluentui-react-native/experimental-tabs to v0.8.24
- Bump @fluentui-react-native/experimental-text to v0.11.43
- Bump @fluentui-react-native/framework to v0.8.34
- Bump @fluentui-react-native/icon to v0.17.4
- Bump @fluentui-react-native/interactive-hooks to v0.22.11
- Bump @fluentui-react-native/menu to v1.2.19
- Bump @fluentui-react-native/separator to v0.14.8
- Bump @fluentui-react-native/notification to v0.21.18
- Bump @fluentui-react-native/stack to v0.7.44
- Bump @fluentui-react-native/switch to v0.8.16
- Bump @fluentui-react-native/text to v0.19.12
- Bump @fluentui-react-native/theme to v0.7.17
- Bump @fluentui-react-native/theme-tokens to v0.23.1
- Bump @fluentui-react-native/theme-types to v0.29.1
- Bump @fluentui-react-native/theming-utils to v0.22.1
- Bump @fluentui-react-native/win32-theme to v0.24.11
- Bump @fluentui/react-native to v0.35.9
- Bump @fluentui-react-native/focus-zone to v0.11.23

## 0.126.34

Tue, 17 Jan 2023 22:09:42 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.2.18

## 0.126.33

Sun, 15 Jan 2023 14:58:55 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.5.16
- Bump @fluentui-react-native/badge to v0.4.17
- Bump @fluentui-react-native/experimental-avatar to v0.17.7
- Bump @fluentui-react-native/separator to v0.14.7
- Bump @fluentui-react-native/notification to v0.21.17
- Bump @fluentui/react-native to v0.35.8

## 0.126.32

Thu, 12 Jan 2023 20:09:58 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.9.7

## 0.126.31

Wed, 11 Jan 2023 14:59:31 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.2.17

## 0.126.30

Tue, 10 Jan 2023 21:36:52 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.2.16

## 0.126.29

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.15.7
- Bump @fluentui-react-native/apple-theme to v0.18.0
- Bump @fluentui-react-native/avatar to v1.5.15
- Bump @fluentui-react-native/badge to v0.4.16
- Bump @fluentui-react-native/button to v0.32.21
- Bump @fluentui-react-native/default-theme to v0.16.23
- Bump @fluentui-react-native/dropdown to v0.7.16
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.10
- Bump @fluentui-react-native/experimental-avatar to v0.17.6
- Bump @fluentui-react-native/experimental-button to v0.16.79
- Bump @fluentui-react-native/experimental-checkbox to v0.13.28
- Bump @fluentui-react-native/experimental-expander to v0.5.10
- Bump @fluentui-react-native/experimental-menu-button to v0.6.18
- Bump @fluentui-react-native/experimental-radio-group to v0.9.6
- Bump @fluentui-react-native/experimental-shadow to v0.2.59
- Bump @fluentui-react-native/experimental-shimmer to v0.8.10
- Bump @fluentui-react-native/experimental-tabs to v0.8.23
- Bump @fluentui-react-native/experimental-text to v0.11.42
- Bump @fluentui-react-native/framework to v0.8.33
- Bump @fluentui-react-native/icon to v0.17.3
- Bump @fluentui-react-native/interactive-hooks to v0.22.10
- Bump @fluentui-react-native/menu to v1.2.15
- Bump @fluentui-react-native/separator to v0.14.6
- Bump @fluentui-react-native/notification to v0.21.16
- Bump @fluentui-react-native/stack to v0.7.43
- Bump @fluentui-react-native/switch to v0.8.15
- Bump @fluentui-react-native/text to v0.19.11
- Bump @fluentui-react-native/theme to v0.7.16
- Bump @fluentui-react-native/theme-tokens to v0.23.0
- Bump @fluentui-react-native/theme-types to v0.29.0
- Bump @fluentui-react-native/theming-utils to v0.22.0
- Bump @fluentui-react-native/win32-theme to v0.24.10
- Bump @fluentui/react-native to v0.35.7
- Bump @fluentui-react-native/focus-zone to v0.11.22

## 0.126.28

Tue, 10 Jan 2023 18:57:29 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.17.9

## 0.126.27

Tue, 10 Jan 2023 06:54:59 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.9.5

## 0.126.26

Tue, 10 Jan 2023 06:10:57 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.8.14

## 0.126.25

Tue, 10 Jan 2023 05:10:08 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.8.13

## 0.126.24

Tue, 10 Jan 2023 01:11:00 GMT

### Patches

- Bump @fluentui/react-native to v0.35.6

## 0.126.23

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.17.8
- Bump @fluentui-react-native/avatar to v1.5.14
- Bump @fluentui-react-native/badge to v0.4.15
- Bump @fluentui-react-native/button to v0.32.20
- Bump @fluentui-react-native/default-theme to v0.16.22
- Bump @fluentui-react-native/dropdown to v0.7.15
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.9
- Bump @fluentui-react-native/experimental-avatar to v0.17.5
- Bump @fluentui-react-native/experimental-button to v0.16.78
- Bump @fluentui-react-native/experimental-checkbox to v0.13.27
- Bump @fluentui-react-native/experimental-expander to v0.5.9
- Bump @fluentui-react-native/experimental-menu-button to v0.6.17
- Bump @fluentui-react-native/experimental-radio-group to v0.9.4
- Bump @fluentui-react-native/experimental-shadow to v0.2.58
- Bump @fluentui-react-native/experimental-shimmer to v0.8.9
- Bump @fluentui-react-native/experimental-tabs to v0.8.22
- Bump @fluentui-react-native/experimental-text to v0.11.41
- Bump @fluentui-react-native/framework to v0.8.32
- Bump @fluentui-react-native/icon to v0.17.2
- Bump @fluentui-react-native/interactive-hooks to v0.22.9
- Bump @fluentui-react-native/menu to v1.2.14
- Bump @fluentui-react-native/separator to v0.14.5
- Bump @fluentui-react-native/notification to v0.21.15
- Bump @fluentui-react-native/stack to v0.7.42
- Bump @fluentui-react-native/switch to v0.8.12
- Bump @fluentui-react-native/text to v0.19.10
- Bump @fluentui-react-native/win32-theme to v0.24.9
- Bump @fluentui/react-native to v0.35.5
- Bump @fluentui-react-native/focus-zone to v0.11.21

## 0.126.22

Sat, 07 Jan 2023 02:02:25 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.5.13
- Bump @fluentui-react-native/badge to v0.4.14

## 0.126.21

Fri, 06 Jan 2023 19:49:46 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.2.13

## 0.126.20

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- fix checkbox android tokens (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.15.6
- Bump @fluentui-react-native/apple-theme to v0.17.7
- Bump @fluentui-react-native/avatar to v1.5.12
- Bump @fluentui-react-native/badge to v0.4.13
- Bump @fluentui-react-native/button to v0.32.19
- Bump @fluentui-react-native/default-theme to v0.16.21
- Bump @fluentui-react-native/dropdown to v0.7.14
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.8
- Bump @fluentui-react-native/experimental-avatar to v0.17.4
- Bump @fluentui-react-native/experimental-button to v0.16.77
- Bump @fluentui-react-native/experimental-checkbox to v0.13.26
- Bump @fluentui-react-native/experimental-expander to v0.5.8
- Bump @fluentui-react-native/experimental-menu-button to v0.6.16
- Bump @fluentui-react-native/experimental-radio-group to v0.9.3
- Bump @fluentui-react-native/experimental-shadow to v0.2.57
- Bump @fluentui-react-native/experimental-shimmer to v0.8.8
- Bump @fluentui-react-native/experimental-tabs to v0.8.21
- Bump @fluentui-react-native/experimental-text to v0.11.40
- Bump @fluentui-react-native/framework to v0.8.31
- Bump @fluentui-react-native/icon to v0.17.1
- Bump @fluentui-react-native/interactive-hooks to v0.22.8
- Bump @fluentui-react-native/menu to v1.2.12
- Bump @fluentui-react-native/separator to v0.14.4
- Bump @fluentui-react-native/notification to v0.21.14
- Bump @fluentui-react-native/stack to v0.7.41
- Bump @fluentui-react-native/switch to v0.8.11
- Bump @fluentui-react-native/text to v0.19.9
- Bump @fluentui-react-native/theme to v0.7.15
- Bump @fluentui-react-native/win32-theme to v0.24.8
- Bump @fluentui/react-native to v0.35.4
- Bump @fluentui-react-native/focus-zone to v0.11.20

## 0.126.19

Thu, 05 Jan 2023 11:24:52 GMT

### Patches

- Migrated Icon to V1 (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.5.11
- Bump @fluentui-react-native/badge to v0.4.12
- Bump @fluentui-react-native/button to v0.32.18
- Bump @fluentui-react-native/dropdown to v0.7.13
- Bump @fluentui-react-native/experimental-button to v0.16.76
- Bump @fluentui-react-native/experimental-menu-button to v0.6.15
- Bump @fluentui-react-native/experimental-tabs to v0.8.20
- Bump @fluentui-react-native/icon to v0.17.0
- Bump @fluentui-react-native/menu to v1.2.11
- Bump @fluentui-react-native/notification to v0.21.13
- Bump @fluentui/react-native to v0.35.3

## 0.126.18

Wed, 04 Jan 2023 16:55:53 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.5.10
- Bump @fluentui-react-native/badge to v0.4.11
- Bump @fluentui-react-native/button to v0.32.17
- Bump @fluentui-react-native/dropdown to v0.7.12
- Bump @fluentui-react-native/experimental-button to v0.16.75
- Bump @fluentui-react-native/experimental-checkbox to v0.13.25
- Bump @fluentui-react-native/experimental-menu-button to v0.6.14
- Bump @fluentui-react-native/experimental-radio-group to v0.9.2
- Bump @fluentui-react-native/experimental-shadow to v0.2.56
- Bump @fluentui-react-native/experimental-tabs to v0.8.19
- Bump @fluentui-react-native/experimental-text to v0.11.39
- Bump @fluentui-react-native/icon to v0.16.11
- Bump @fluentui-react-native/interactive-hooks to v0.22.7
- Bump @fluentui-react-native/menu to v1.2.10
- Bump @fluentui-react-native/notification to v0.21.12
- Bump @fluentui-react-native/stack to v0.7.40
- Bump @fluentui-react-native/switch to v0.8.10
- Bump @fluentui-react-native/text to v0.19.8
- Bump @fluentui/react-native to v0.35.2
- Bump @fluentui-react-native/focus-zone to v0.11.19

## 0.126.17

Tue, 03 Jan 2023 23:38:40 GMT

### Patches

- Rename experimental to v1, add legacy to test names (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.5.9
- Bump @fluentui-react-native/badge to v0.4.10
- Bump @fluentui-react-native/button to v0.32.16
- Bump @fluentui-react-native/dropdown to v0.7.11
- Bump @fluentui-react-native/experimental-button to v0.16.74
- Bump @fluentui-react-native/experimental-checkbox to v0.13.24
- Bump @fluentui-react-native/experimental-menu-button to v0.6.13
- Bump @fluentui-react-native/experimental-radio-group to v0.9.1
- Bump @fluentui-react-native/experimental-tabs to v0.8.18
- Bump @fluentui-react-native/experimental-text to v0.11.38
- Bump @fluentui-react-native/icon to v0.16.10
- Bump @fluentui-react-native/menu to v1.2.9
- Bump @fluentui-react-native/notification to v0.21.11
- Bump @fluentui-react-native/stack to v0.7.39
- Bump @fluentui-react-native/switch to v0.8.9
- Bump @fluentui-react-native/text to v0.19.7
- Bump @fluentui/react-native to v0.35.1

## 0.126.16

Tue, 03 Jan 2023 22:50:24 GMT

### Patches

- Update link callback (ruaraki@microsoft.com)

## 0.126.15

Tue, 03 Jan 2023 21:35:03 GMT

### Patches

- Update package used in Link test (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.35.0

## 0.126.14

Tue, 03 Jan 2023 17:37:38 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.9.0

## 0.126.13

Mon, 02 Jan 2023 18:05:06 GMT

### Patches

- Basic E2E setup for android (ayushsinghs@yahoo.in)

## 0.126.12

Mon, 02 Jan 2023 11:28:01 GMT

### Patches

- Bump @fluentui-react-native/experimental-icon to v0.1.11

## 0.126.11

Sat, 31 Dec 2022 00:08:14 GMT

### Patches

- Update Podfile (adgleitm@microsoft.com)
- Bump @fluentui-react-native/notification to v0.21.10

## 0.126.10

Fri, 30 Dec 2022 23:23:23 GMT

### Patches

- Bump Spacing's status to at least Experimental everywhere (adgleitm@microsoft.com)

## 0.126.9

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.5.8
- Bump @fluentui-react-native/badge to v0.4.9
- Bump @fluentui-react-native/button to v0.32.15
- Bump @fluentui-react-native/dropdown to v0.7.10
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.7
- Bump @fluentui-react-native/experimental-avatar to v0.17.3
- Bump @fluentui-react-native/experimental-button to v0.16.73
- Bump @fluentui-react-native/experimental-checkbox to v0.13.23
- Bump @fluentui-react-native/experimental-expander to v0.5.7
- Bump @fluentui-react-native/experimental-icon to v0.1.10
- Bump @fluentui-react-native/experimental-link to v0.4.8
- Bump @fluentui-react-native/experimental-menu-button to v0.6.12
- Bump @fluentui-react-native/experimental-radio-group to v0.8.13
- Bump @fluentui-react-native/experimental-shadow to v0.2.55
- Bump @fluentui-react-native/experimental-shimmer to v0.8.7
- Bump @fluentui-react-native/experimental-tabs to v0.8.17
- Bump @fluentui-react-native/experimental-text to v0.11.37
- Bump @fluentui-react-native/framework to v0.8.30
- Bump @fluentui-react-native/icon to v0.16.9
- Bump @fluentui-react-native/interactive-hooks to v0.22.6
- Bump @fluentui-react-native/menu to v1.2.8
- Bump @fluentui-react-native/separator to v0.14.3
- Bump @fluentui-react-native/notification to v0.21.9
- Bump @fluentui-react-native/stack to v0.7.38
- Bump @fluentui-react-native/switch to v0.8.8
- Bump @fluentui-react-native/text to v0.19.6
- Bump @fluentui/react-native to v0.34.16
- Bump @fluentui-react-native/focus-zone to v0.11.18

## 0.126.8

Fri, 30 Dec 2022 06:16:41 GMT

### Patches

- doc and tester update for link on Android (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/experimental-link to v0.4.7
- Bump @fluentui/react-native to v0.34.15

## 0.126.7

Fri, 30 Dec 2022 03:49:05 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.5.7
- Bump @fluentui-react-native/badge to v0.4.8
- Bump @fluentui-react-native/button to v0.32.14
- Bump @fluentui-react-native/dropdown to v0.7.9
- Bump @fluentui-react-native/experimental-button to v0.16.72
- Bump @fluentui-react-native/experimental-checkbox to v0.13.22
- Bump @fluentui-react-native/experimental-link to v0.4.6
- Bump @fluentui-react-native/experimental-menu-button to v0.6.11
- Bump @fluentui-react-native/experimental-radio-group to v0.8.12
- Bump @fluentui-react-native/experimental-shadow to v0.2.54
- Bump @fluentui-react-native/experimental-tabs to v0.8.16
- Bump @fluentui-react-native/experimental-text to v0.11.36
- Bump @fluentui-react-native/icon to v0.16.8
- Bump @fluentui-react-native/interactive-hooks to v0.22.5
- Bump @fluentui-react-native/menu to v1.2.7
- Bump @fluentui-react-native/notification to v0.21.8
- Bump @fluentui-react-native/stack to v0.7.37
- Bump @fluentui-react-native/switch to v0.8.7
- Bump @fluentui-react-native/text to v0.19.5
- Bump @fluentui/react-native to v0.34.14
- Bump @fluentui-react-native/focus-zone to v0.11.17

## 0.126.6

Thu, 29 Dec 2022 17:19:10 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.13.21
- Bump @fluentui/react-native to v0.34.13

## 0.126.5

Thu, 29 Dec 2022 08:02:57 GMT

### Patches

- Add text for android. (email not defined)
- Bump @fluentui-react-native/avatar to v1.5.6
- Bump @fluentui-react-native/badge to v0.4.7
- Bump @fluentui-react-native/button to v0.32.13
- Bump @fluentui-react-native/dropdown to v0.7.8
- Bump @fluentui-react-native/experimental-button to v0.16.71
- Bump @fluentui-react-native/experimental-checkbox to v0.13.20
- Bump @fluentui-react-native/experimental-link to v0.4.5
- Bump @fluentui-react-native/experimental-menu-button to v0.6.10
- Bump @fluentui-react-native/experimental-radio-group to v0.8.11
- Bump @fluentui-react-native/experimental-tabs to v0.8.15
- Bump @fluentui-react-native/experimental-text to v0.11.35
- Bump @fluentui-react-native/icon to v0.16.7
- Bump @fluentui-react-native/menu to v1.2.6
- Bump @fluentui-react-native/notification to v0.21.7
- Bump @fluentui-react-native/stack to v0.7.36
- Bump @fluentui-react-native/switch to v0.8.6
- Bump @fluentui-react-native/text to v0.19.4
- Bump @fluentui/react-native to v0.34.12

## 0.126.4

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Use alias token definitions for iOS typography (adam.gleitman@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.15.5
- Bump @fluentui-react-native/apple-theme to v0.17.6
- Bump @fluentui-react-native/avatar to v1.5.5
- Bump @fluentui-react-native/badge to v0.4.6
- Bump @fluentui-react-native/button to v0.32.12
- Bump @fluentui-react-native/default-theme to v0.16.20
- Bump @fluentui-react-native/dropdown to v0.7.7
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.6
- Bump @fluentui-react-native/experimental-avatar to v0.17.2
- Bump @fluentui-react-native/experimental-button to v0.16.70
- Bump @fluentui-react-native/experimental-checkbox to v0.13.19
- Bump @fluentui-react-native/experimental-expander to v0.5.6
- Bump @fluentui-react-native/experimental-icon to v0.1.9
- Bump @fluentui-react-native/experimental-link to v0.4.4
- Bump @fluentui-react-native/experimental-menu-button to v0.6.9
- Bump @fluentui-react-native/experimental-radio-group to v0.8.10
- Bump @fluentui-react-native/experimental-shadow to v0.2.53
- Bump @fluentui-react-native/experimental-shimmer to v0.8.6
- Bump @fluentui-react-native/experimental-tabs to v0.8.14
- Bump @fluentui-react-native/experimental-text to v0.11.34
- Bump @fluentui-react-native/framework to v0.8.29
- Bump @fluentui-react-native/icon to v0.16.6
- Bump @fluentui-react-native/interactive-hooks to v0.22.4
- Bump @fluentui-react-native/menu to v1.2.5
- Bump @fluentui-react-native/separator to v0.14.2
- Bump @fluentui-react-native/notification to v0.21.6
- Bump @fluentui-react-native/stack to v0.7.35
- Bump @fluentui-react-native/switch to v0.8.5
- Bump @fluentui-react-native/text to v0.19.3
- Bump @fluentui-react-native/theme to v0.7.14
- Bump @fluentui-react-native/theme-tokens to v0.22.5
- Bump @fluentui-react-native/theme-types to v0.28.0
- Bump @fluentui-react-native/theming-utils to v0.21.0
- Bump @fluentui-react-native/win32-theme to v0.24.7
- Bump @fluentui/react-native to v0.34.11
- Bump @fluentui-react-native/focus-zone to v0.11.16

## 0.126.3

Wed, 28 Dec 2022 17:46:01 GMT

### Patches

- Test case for Button with accessibilityRole (email not defined)
- Bump @fluentui-react-native/button to v0.32.11
- Bump @fluentui-react-native/dropdown to v0.7.6
- Bump @fluentui-react-native/experimental-button to v0.16.69
- Bump @fluentui-react-native/experimental-menu-button to v0.6.8
- Bump @fluentui-react-native/menu to v1.2.4
- Bump @fluentui-react-native/notification to v0.21.5
- Bump @fluentui/react-native to v0.34.10

## 0.126.2

Wed, 28 Dec 2022 15:44:42 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.13.18
- Bump @fluentui/react-native to v0.34.9

## 0.126.1

Wed, 28 Dec 2022 06:51:05 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.2.3

## 0.126.0

Tue, 27 Dec 2022 22:21:15 GMT

### Minor changes

- Clean up and overhaul Avatar and Callout tests with better errors and cleaner PageObjects (winlarry@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.15.4
- Bump @fluentui-react-native/apple-theme to v0.17.5
- Bump @fluentui-react-native/avatar to v1.5.4
- Bump @fluentui-react-native/badge to v0.4.5
- Bump @fluentui-react-native/button to v0.32.10
- Bump @fluentui-react-native/default-theme to v0.16.19
- Bump @fluentui-react-native/dropdown to v0.7.5
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.5
- Bump @fluentui-react-native/experimental-avatar to v0.17.1
- Bump @fluentui-react-native/experimental-button to v0.16.68
- Bump @fluentui-react-native/experimental-checkbox to v0.13.17
- Bump @fluentui-react-native/experimental-expander to v0.5.5
- Bump @fluentui-react-native/experimental-icon to v0.1.8
- Bump @fluentui-react-native/experimental-link to v0.4.3
- Bump @fluentui-react-native/experimental-menu-button to v0.6.7
- Bump @fluentui-react-native/experimental-radio-group to v0.8.9
- Bump @fluentui-react-native/experimental-shadow to v0.2.52
- Bump @fluentui-react-native/experimental-shimmer to v0.8.5
- Bump @fluentui-react-native/experimental-tabs to v0.8.13
- Bump @fluentui-react-native/experimental-text to v0.11.33
- Bump @fluentui-react-native/framework to v0.8.28
- Bump @fluentui-react-native/icon to v0.16.5
- Bump @fluentui-react-native/interactive-hooks to v0.22.3
- Bump @fluentui-react-native/menu to v1.2.2
- Bump @fluentui-react-native/separator to v0.14.1
- Bump @fluentui-react-native/notification to v0.21.4
- Bump @fluentui-react-native/stack to v0.7.34
- Bump @fluentui-react-native/switch to v0.8.4
- Bump @fluentui-react-native/text to v0.19.2
- Bump @fluentui-react-native/theme to v0.7.13
- Bump @fluentui-react-native/theme-tokens to v0.22.4
- Bump @fluentui-react-native/theme-types to v0.27.1
- Bump @fluentui-react-native/theming-utils to v0.20.2
- Bump @fluentui-react-native/win32-theme to v0.24.6
- Bump @fluentui/react-native to v0.34.8
- Bump @fluentui-react-native/focus-zone to v0.11.15

## 0.125.2

Tue, 27 Dec 2022 21:34:48 GMT

### Patches

- Update tester (67026548+huwilkes@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-avatar to v0.17.0
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.4

## 0.125.1

Tue, 27 Dec 2022 20:49:48 GMT

### Patches

- Changing location of E2E constants from /apps/fluent-tester to /apps/E2E. This consolidates data specific to E2E testing (safreibe@microsoft.com)

## 0.125.0

Tue, 27 Dec 2022 19:25:09 GMT

### Minor changes

- Activate spacing tokens page for all platforms (adgleitm@microsoft.com)

## 0.124.0

Tue, 27 Dec 2022 10:18:14 GMT

### Minor changes

- android seperator implem , tester app changes (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.15.3
- Bump @fluentui-react-native/apple-theme to v0.17.4
- Bump @fluentui-react-native/avatar to v1.5.3
- Bump @fluentui-react-native/badge to v0.4.4
- Bump @fluentui-react-native/button to v0.32.9
- Bump @fluentui-react-native/default-theme to v0.16.18
- Bump @fluentui-react-native/dropdown to v0.7.4
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.4
- Bump @fluentui-react-native/experimental-avatar to v0.16.31
- Bump @fluentui-react-native/experimental-button to v0.16.67
- Bump @fluentui-react-native/experimental-checkbox to v0.13.16
- Bump @fluentui-react-native/experimental-expander to v0.5.4
- Bump @fluentui-react-native/experimental-icon to v0.1.7
- Bump @fluentui-react-native/experimental-link to v0.4.2
- Bump @fluentui-react-native/experimental-menu-button to v0.6.6
- Bump @fluentui-react-native/experimental-radio-group to v0.8.8
- Bump @fluentui-react-native/experimental-shadow to v0.2.51
- Bump @fluentui-react-native/experimental-shimmer to v0.8.4
- Bump @fluentui-react-native/experimental-tabs to v0.8.12
- Bump @fluentui-react-native/experimental-text to v0.11.32
- Bump @fluentui-react-native/framework to v0.8.27
- Bump @fluentui-react-native/icon to v0.16.4
- Bump @fluentui-react-native/interactive-hooks to v0.22.2
- Bump @fluentui-react-native/menu to v1.2.1
- Bump @fluentui-react-native/separator to v0.14.0
- Bump @fluentui-react-native/notification to v0.21.3
- Bump @fluentui-react-native/stack to v0.7.33
- Bump @fluentui-react-native/switch to v0.8.3
- Bump @fluentui-react-native/text to v0.19.1
- Bump @fluentui-react-native/theme-tokens to v0.22.3
- Bump @fluentui-react-native/win32-theme to v0.24.5
- Bump @fluentui/react-native to v0.34.7
- Bump @fluentui-react-native/focus-zone to v0.11.14

## 0.123.1

Fri, 23 Dec 2022 11:03:02 GMT

### Patches

- doc updates for checkbox (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.13.15
- Bump @fluentui/react-native to v0.34.6

## 0.123.0

Fri, 23 Dec 2022 05:52:48 GMT

### Minor changes

- doc update for switch - android (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/switch to v0.8.2

## 0.122.0

Thu, 22 Dec 2022 23:12:13 GMT

### Minor changes

- Add spacing E2E tests (adgleitm@microsoft.com)

## 0.121.3

Thu, 22 Dec 2022 22:15:13 GMT

### Patches

- Clarify V2Usage on iOS (adgleitm@microsoft.com)

## 0.121.2

Thu, 22 Dec 2022 19:31:49 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.6.5
- Bump @fluentui/react-native to v0.34.5

## 0.121.1

Thu, 22 Dec 2022 17:02:45 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.21.2

## 0.121.0

Wed, 21 Dec 2022 23:00:53 GMT

### Minor changes

- Add ScrollView to Menu (macOS) (amchiu@microsoft.com)
- Bump @fluentui-react-native/menu to v1.2.0

## 0.120.2

Wed, 21 Dec 2022 17:18:46 GMT

### Patches

- Bump @fluentui/react-native to v0.34.4

## 0.120.1

Wed, 21 Dec 2022 10:29:07 GMT

### Patches

- Added E2E tests for FURN Icon. This is code of existing Icon tests. Changes will be done in separate commits (vkozlova@microsoft.com)
- Bump @fluentui-react-native/experimental-icon to v0.1.6

## 0.120.0

Wed, 21 Dec 2022 06:39:34 GMT

### Minor changes

- Merge branch 'master' into checkbox-finalization (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.13.14
- Bump @fluentui/react-native to v0.34.3

## 0.119.4

Wed, 21 Dec 2022 02:06:39 GMT

### Patches

- Bump @fluentui/react-native to v0.34.2

## 0.119.3

Wed, 21 Dec 2022 01:18:57 GMT

### Patches

- Bump @fluentui-react-native/experimental-link to v0.4.1

## 0.119.2

Tue, 20 Dec 2022 23:10:17 GMT

### Patches

- Fork inline link test for LinkV1 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-link to v0.4.0

## 0.119.1

Thu, 15 Dec 2022 19:18:30 GMT

### Patches

- Update comment on why accessible can't be set to true on iOS (78454019+lyzhan7@users.noreply.github.com)

## 0.119.0

Thu, 15 Dec 2022 14:50:50 GMT

### Minor changes

- Add maximumSize (adgleitm@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.15.2
- Bump @fluentui-react-native/apple-theme to v0.17.3
- Bump @fluentui-react-native/avatar to v1.5.2
- Bump @fluentui-react-native/badge to v0.4.3
- Bump @fluentui-react-native/button to v0.32.8
- Bump @fluentui-react-native/default-theme to v0.16.17
- Bump @fluentui-react-native/dropdown to v0.7.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.3
- Bump @fluentui-react-native/experimental-avatar to v0.16.30
- Bump @fluentui-react-native/experimental-button to v0.16.66
- Bump @fluentui-react-native/experimental-checkbox to v0.13.13
- Bump @fluentui-react-native/experimental-expander to v0.5.3
- Bump @fluentui-react-native/experimental-icon to v0.1.5
- Bump @fluentui-react-native/experimental-link to v0.3.2
- Bump @fluentui-react-native/experimental-menu-button to v0.6.4
- Bump @fluentui-react-native/experimental-radio-group to v0.8.7
- Bump @fluentui-react-native/experimental-shadow to v0.2.50
- Bump @fluentui-react-native/experimental-shimmer to v0.8.3
- Bump @fluentui-react-native/experimental-tabs to v0.8.11
- Bump @fluentui-react-native/experimental-text to v0.11.31
- Bump @fluentui-react-native/framework to v0.8.26
- Bump @fluentui-react-native/icon to v0.16.3
- Bump @fluentui-react-native/interactive-hooks to v0.22.1
- Bump @fluentui-react-native/menu to v1.1.3
- Bump @fluentui-react-native/notification to v0.21.1
- Bump @fluentui-react-native/stack to v0.7.32
- Bump @fluentui-react-native/switch to v0.8.1
- Bump @fluentui-react-native/text to v0.19.0
- Bump @fluentui-react-native/theme to v0.7.12
- Bump @fluentui-react-native/theme-tokens to v0.22.2
- Bump @fluentui-react-native/theme-types to v0.27.0
- Bump @fluentui-react-native/theming-utils to v0.20.1
- Bump @fluentui-react-native/win32-theme to v0.24.4
- Bump @fluentui/react-native to v0.34.1
- Bump @fluentui-react-native/focus-zone to v0.11.13

## 0.118.0

Wed, 14 Dec 2022 17:45:41 GMT

### Minor changes

- Refactor BasePage and ButtonV1, FocusZone, and NativeTesting tests with better errors (winlarry@microsoft.com)

## 0.117.2

Wed, 14 Dec 2022 06:48:57 GMT

### Patches

- Bump @fluentui/react-native to v0.34.0

## 0.117.1

Tue, 13 Dec 2022 23:18:04 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.13.12
- Bump @fluentui-react-native/experimental-text to v0.11.30

## 0.117.0

Tue, 13 Dec 2022 21:31:46 GMT

### Minor changes

- Add more baseline Menu E2E tests (winlarry@microsoft.com)

## 0.116.7

Tue, 13 Dec 2022 20:07:29 GMT

### Patches

- add additional tests for Text (krsiler@microsoft.com)

## 0.116.6

Tue, 13 Dec 2022 18:37:11 GMT

### Patches

- Edit text (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-link to v0.3.1
- Bump @fluentui-react-native/notification to v0.21.0

## 0.116.5

Tue, 13 Dec 2022 00:35:18 GMT

### Patches

- Less inline Function Components in Fluent Tester (sanajmi@microsoft.com)

## 0.116.4

Mon, 12 Dec 2022 10:12:02 GMT

### Patches

- Bump @fluentui-react-native/experimental-icon to v0.1.4

## 0.116.3

Fri, 09 Dec 2022 23:48:05 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.6.3
- Bump @fluentui/react-native to v0.33.12

## 0.116.2

Fri, 09 Dec 2022 22:56:19 GMT

### Patches

- Enable Switch test page on all platforms (sanajmi@microsoft.com)

## 0.116.1

Fri, 09 Dec 2022 20:03:13 GMT

### Patches

- Update statuses for win32 (ruaraki@microsoft.com)

## 0.116.0

Fri, 09 Dec 2022 10:05:33 GMT

### Minor changes

- initial tokens for link android (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/experimental-link to v0.3.0

## 0.115.0

Fri, 09 Dec 2022 05:23:38 GMT

### Minor changes

- tester app styling changes for android (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.15.1
- Bump @fluentui-react-native/apple-theme to v0.17.2
- Bump @fluentui-react-native/avatar to v1.5.1
- Bump @fluentui-react-native/badge to v0.4.2
- Bump @fluentui-react-native/button to v0.32.7
- Bump @fluentui-react-native/default-theme to v0.16.16
- Bump @fluentui-react-native/dropdown to v0.7.2
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.2
- Bump @fluentui-react-native/experimental-avatar to v0.16.29
- Bump @fluentui-react-native/experimental-button to v0.16.65
- Bump @fluentui-react-native/experimental-checkbox to v0.13.11
- Bump @fluentui-react-native/experimental-expander to v0.5.2
- Bump @fluentui-react-native/experimental-icon to v0.1.3
- Bump @fluentui-react-native/experimental-link to v0.2.7
- Bump @fluentui-react-native/experimental-menu-button to v0.6.2
- Bump @fluentui-react-native/experimental-radio-group to v0.8.6
- Bump @fluentui-react-native/experimental-shadow to v0.2.49
- Bump @fluentui-react-native/experimental-shimmer to v0.8.2
- Bump @fluentui-react-native/experimental-tabs to v0.8.10
- Bump @fluentui-react-native/experimental-text to v0.11.29
- Bump @fluentui-react-native/framework to v0.8.25
- Bump @fluentui-react-native/icon to v0.16.2
- Bump @fluentui-react-native/interactive-hooks to v0.22.0
- Bump @fluentui-react-native/menu to v1.1.2
- Bump @fluentui-react-native/notification to v0.20.2
- Bump @fluentui-react-native/stack to v0.7.31
- Bump @fluentui-react-native/switch to v0.8.0
- Bump @fluentui-react-native/text to v0.18.2
- Bump @fluentui-react-native/theme to v0.7.11
- Bump @fluentui-react-native/theme-tokens to v0.22.1
- Bump @fluentui-react-native/theme-types to v0.26.0
- Bump @fluentui-react-native/theming-utils to v0.20.0
- Bump @fluentui-react-native/win32-theme to v0.24.3
- Bump @fluentui/react-native to v0.33.11
- Bump @fluentui-react-native/focus-zone to v0.11.12

## 0.114.2

Fri, 09 Dec 2022 00:56:08 GMT

### Patches

- Update test page names (ruaraki@microsoft.com)

## 0.114.1

Wed, 07 Dec 2022 18:40:57 GMT

### Patches

- Bump @fluentui-react-native/experimental-icon to v0.1.2

## 0.114.0

Tue, 06 Dec 2022 21:28:49 GMT

### Minor changes

- Updated tester styles (email not defined)
- Bump @fluentui-react-native/avatar to v1.5.0

## 0.113.1

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.15.0
- Bump @fluentui-react-native/apple-theme to v0.17.1
- Bump @fluentui-react-native/avatar to v1.4.1
- Bump @fluentui-react-native/badge to v0.4.1
- Bump @fluentui-react-native/button to v0.32.6
- Bump @fluentui-react-native/default-theme to v0.16.15
- Bump @fluentui-react-native/dropdown to v0.7.1
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.1
- Bump @fluentui-react-native/experimental-avatar to v0.16.28
- Bump @fluentui-react-native/experimental-button to v0.16.64
- Bump @fluentui-react-native/experimental-checkbox to v0.13.10
- Bump @fluentui-react-native/experimental-expander to v0.5.1
- Bump @fluentui-react-native/experimental-icon to v0.1.1
- Bump @fluentui-react-native/experimental-link to v0.2.6
- Bump @fluentui-react-native/experimental-menu-button to v0.6.1
- Bump @fluentui-react-native/experimental-radio-group to v0.8.5
- Bump @fluentui-react-native/experimental-shadow to v0.2.48
- Bump @fluentui-react-native/experimental-shimmer to v0.8.1
- Bump @fluentui-react-native/experimental-tabs to v0.8.9
- Bump @fluentui-react-native/experimental-text to v0.11.28
- Bump @fluentui-react-native/framework to v0.8.24
- Bump @fluentui-react-native/icon to v0.16.1
- Bump @fluentui-react-native/interactive-hooks to v0.21.5
- Bump @fluentui-react-native/menu to v1.1.1
- Bump @fluentui-react-native/notification to v0.20.1
- Bump @fluentui-react-native/stack to v0.7.30
- Bump @fluentui-react-native/switch to v0.7.9
- Bump @fluentui-react-native/text to v0.18.1
- Bump @fluentui-react-native/theme-tokens to v0.22.0
- Bump @fluentui-react-native/win32-theme to v0.24.2
- Bump @fluentui/react-native to v0.33.10
- Bump @fluentui-react-native/focus-zone to v0.11.11

## 0.113.0

Tue, 06 Dec 2022 02:02:55 GMT

### Minor changes

- Bump react-native-svg: 12.3.0 -> 12.5.0 (winlarry@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.4.0
- Bump @fluentui-react-native/badge to v0.4.0
- Bump @fluentui-react-native/button to v0.32.5
- Bump @fluentui-react-native/dropdown to v0.7.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.7.0
- Bump @fluentui-react-native/experimental-button to v0.16.63
- Bump @fluentui-react-native/experimental-checkbox to v0.13.9
- Bump @fluentui-react-native/experimental-expander to v0.5.0
- Bump @fluentui-react-native/experimental-icon to v0.1.0
- Bump @fluentui-react-native/experimental-menu-button to v0.6.0
- Bump @fluentui-react-native/experimental-shimmer to v0.8.0
- Bump @fluentui-react-native/experimental-tabs to v0.8.8
- Bump @fluentui-react-native/icon to v0.16.0
- Bump @fluentui-react-native/menu to v1.1.0
- Bump @fluentui-react-native/notification to v0.20.0
- Bump @fluentui/react-native to v0.33.9

## 0.112.0

Tue, 06 Dec 2022 00:46:41 GMT

### Minor changes

- Allow V1 usage of V2 variants (adgleitm@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.14.6
- Bump @fluentui-react-native/apple-theme to v0.17.0
- Bump @fluentui-react-native/avatar to v1.3.7
- Bump @fluentui-react-native/badge to v0.3.3
- Bump @fluentui-react-native/button to v0.32.4
- Bump @fluentui-react-native/default-theme to v0.16.14
- Bump @fluentui-react-native/dropdown to v0.6.1
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.23
- Bump @fluentui-react-native/experimental-avatar to v0.16.27
- Bump @fluentui-react-native/experimental-button to v0.16.62
- Bump @fluentui-react-native/experimental-checkbox to v0.13.8
- Bump @fluentui-react-native/experimental-expander to v0.4.25
- Bump @fluentui-react-native/experimental-icon to v0.0.5
- Bump @fluentui-react-native/experimental-link to v0.2.5
- Bump @fluentui-react-native/experimental-menu-button to v0.5.25
- Bump @fluentui-react-native/experimental-radio-group to v0.8.4
- Bump @fluentui-react-native/experimental-shadow to v0.2.47
- Bump @fluentui-react-native/experimental-shimmer to v0.7.24
- Bump @fluentui-react-native/experimental-tabs to v0.8.7
- Bump @fluentui-react-native/experimental-text to v0.11.27
- Bump @fluentui-react-native/framework to v0.8.23
- Bump @fluentui-react-native/icon to v0.15.5
- Bump @fluentui-react-native/interactive-hooks to v0.21.4
- Bump @fluentui-react-native/menu to v1.0.83
- Bump @fluentui-react-native/notification to v0.19.6
- Bump @fluentui-react-native/stack to v0.7.29
- Bump @fluentui-react-native/switch to v0.7.8
- Bump @fluentui-react-native/text to v0.18.0
- Bump @fluentui-react-native/theme to v0.7.10
- Bump @fluentui-react-native/theme-tokens to v0.21.5
- Bump @fluentui-react-native/theme-types to v0.25.0
- Bump @fluentui-react-native/theming-utils to v0.19.1
- Bump @fluentui-react-native/win32-theme to v0.24.1
- Bump @fluentui/react-native to v0.33.8
- Bump @fluentui-react-native/focus-zone to v0.11.10

## 0.111.2

Mon, 05 Dec 2022 22:48:51 GMT

### Patches

- Fix NPM publish pipeline (sanajmi@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.3.6
- Bump @fluentui-react-native/badge to v0.3.2

## 0.111.0

Thu, 01 Dec 2022 03:12:20 GMT

### Minor changes

- replace old spacing token with new sizeTokens with win32 ramp (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.14.5
- Bump @fluentui-react-native/apple-theme to v0.16.11
- Bump @fluentui-react-native/avatar to v1.3.4
- Bump @fluentui-react-native/badge to v0.3.0
- Bump @fluentui-react-native/button to v0.32.3
- Bump @fluentui-react-native/default-theme to v0.16.13
- Bump @fluentui-react-native/dropdown to v0.6.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.22
- Bump @fluentui-react-native/experimental-avatar to v0.16.26
- Bump @fluentui-react-native/experimental-button to v0.16.61
- Bump @fluentui-react-native/experimental-checkbox to v0.13.7
- Bump @fluentui-react-native/experimental-expander to v0.4.24
- Bump @fluentui-react-native/experimental-icon to v0.0.4
- Bump @fluentui-react-native/experimental-link to v0.2.4
- Bump @fluentui-react-native/experimental-menu-button to v0.5.24
- Bump @fluentui-react-native/experimental-radio-group to v0.8.3
- Bump @fluentui-react-native/experimental-shadow to v0.2.46
- Bump @fluentui-react-native/experimental-shimmer to v0.7.23
- Bump @fluentui-react-native/experimental-tabs to v0.8.6
- Bump @fluentui-react-native/experimental-text to v0.11.26
- Bump @fluentui-react-native/framework to v0.8.22
- Bump @fluentui-react-native/icon to v0.15.4
- Bump @fluentui-react-native/interactive-hooks to v0.21.3
- Bump @fluentui-react-native/menu to v1.0.82
- Bump @fluentui-react-native/notification to v0.19.5
- Bump @fluentui-react-native/stack to v0.7.28
- Bump @fluentui-react-native/switch to v0.7.7
- Bump @fluentui-react-native/text to v0.17.1
- Bump @fluentui-react-native/theme to v0.7.9
- Bump @fluentui-react-native/theme-tokens to v0.21.4
- Bump @fluentui-react-native/theme-types to v0.24.0
- Bump @fluentui-react-native/theming-utils to v0.19.0
- Bump @fluentui-react-native/win32-theme to v0.24.0
- Bump @fluentui/react-native to v0.33.7
- Bump @fluentui-react-native/focus-zone to v0.11.9

## 0.110.3

Wed, 30 Nov 2022 21:33:19 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.5.23
- Bump @fluentui-react-native/experimental-radio-group to v0.8.2
- Bump @fluentui-react-native/experimental-tabs to v0.8.5
- Bump @fluentui-react-native/menu to v1.0.81
- Bump @fluentui-react-native/theme-tokens to v0.21.3
- Bump @fluentui/react-native to v0.33.6
- Bump @fluentui-react-native/focus-zone to v0.11.8

## 0.110.2

Tue, 29 Nov 2022 20:39:50 GMT

### Patches

- Bump @fluentui-react-native/dropdown to v0.5.21
- Bump @fluentui-react-native/experimental-menu-button to v0.5.22
- Bump @fluentui-react-native/experimental-tabs to v0.8.4
- Bump @fluentui-react-native/menu to v1.0.80
- Bump @fluentui-react-native/theme-tokens to v0.21.3
- Bump @fluentui/react-native to v0.33.5

## 0.110.1

Tue, 29 Nov 2022 15:14:15 GMT

### Patches

- Bump @fluentui-react-native/button to v0.32.2
- Bump @fluentui-react-native/dropdown to v0.5.20
- Bump @fluentui-react-native/experimental-button to v0.16.60
- Bump @fluentui-react-native/experimental-menu-button to v0.5.21
- Bump @fluentui-react-native/menu to v1.0.79
- Bump @fluentui-react-native/notification to v0.19.4
- Bump @fluentui-react-native/theme-tokens to v0.21.3
- Bump @fluentui/react-native to v0.33.4

## 0.110.0

Tue, 29 Nov 2022 03:55:12 GMT

### Minor changes

- fixing name of link file (safreibe@microsoft.com)
- Bump @fluentui-react-native/theme-tokens to v0.21.3

## 0.109.0

Mon, 28 Nov 2022 19:49:35 GMT

### Minor changes

- Add Dynamic Type support (adgleitm@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.3.3
- Bump @fluentui-react-native/badge to v0.2.3
- Bump @fluentui-react-native/button to v0.32.1
- Bump @fluentui-react-native/dropdown to v0.5.19
- Bump @fluentui-react-native/experimental-button to v0.16.59
- Bump @fluentui-react-native/experimental-checkbox to v0.13.6
- Bump @fluentui-react-native/experimental-link to v0.2.3
- Bump @fluentui-react-native/experimental-menu-button to v0.5.20
- Bump @fluentui-react-native/experimental-radio-group to v0.8.1
- Bump @fluentui-react-native/experimental-tabs to v0.8.3
- Bump @fluentui-react-native/experimental-text to v0.11.25
- Bump @fluentui-react-native/icon to v0.15.3
- Bump @fluentui-react-native/menu to v1.0.78
- Bump @fluentui-react-native/notification to v0.19.3
- Bump @fluentui-react-native/stack to v0.7.27
- Bump @fluentui-react-native/switch to v0.7.6
- Bump @fluentui-react-native/text to v0.17.0
- Bump @fluentui-react-native/theme-tokens to v0.21.3
- Bump @fluentui/react-native to v0.33.3

## 0.108.1

Mon, 28 Nov 2022 17:44:48 GMT

### Patches

- Fix FocusTrapZone test page component not trapping focus (winlarry@microsoft.com)
- Bump @fluentui-react-native/theme-tokens to v0.21.3

## 0.108.0

Mon, 28 Nov 2022 11:51:05 GMT

### Minor changes

- Updated tester app text for mobile (ayushsinghs@yahoo.in)
- Added customized tests (gulnazsayed@microsoft.com)
- add checkbox android spec and tester (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/avatar to v1.3.2
- Bump @fluentui-react-native/badge to v0.2.2
- Bump @fluentui-react-native/button to v0.32.0
- Bump @fluentui-react-native/dropdown to v0.5.18
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.21
- Bump @fluentui-react-native/experimental-avatar to v0.16.25
- Bump @fluentui-react-native/experimental-button to v0.16.58
- Bump @fluentui-react-native/experimental-checkbox to v0.13.5
- Bump @fluentui-react-native/experimental-expander to v0.4.23
- Bump @fluentui-react-native/experimental-icon to v0.0.3
- Bump @fluentui-react-native/experimental-link to v0.2.2
- Bump @fluentui-react-native/experimental-menu-button to v0.5.19
- Bump @fluentui-react-native/experimental-radio-group to v0.8.0
- Bump @fluentui-react-native/experimental-shadow to v0.2.45
- Bump @fluentui-react-native/experimental-shimmer to v0.7.22
- Bump @fluentui-react-native/experimental-tabs to v0.8.2
- Bump @fluentui-react-native/experimental-text to v0.11.24
- Bump @fluentui-react-native/framework to v0.8.21
- Bump @fluentui-react-native/icon to v0.15.2
- Bump @fluentui-react-native/interactive-hooks to v0.21.2
- Bump @fluentui-react-native/menu to v1.0.77
- Bump @fluentui-react-native/notification to v0.19.2
- Bump @fluentui-react-native/stack to v0.7.26
- Bump @fluentui-react-native/switch to v0.7.5
- Bump @fluentui-react-native/text to v0.16.2
- Bump @fluentui-react-native/theme-tokens to v0.21.3
- Bump @fluentui/react-native to v0.33.2

### Patches

- Create stroke width test page (78454019+lyzhan7@users.noreply.github.com)
- Add shadow crash + assert testing (winlarry@microsoft.com)
- Remove 'web' from testPages (78454019+lyzhan7@users.noreply.github.com)
- update react-native-macos (sanajmi@microsoft.com)
- Fix icon / button assert in native test app (winlarry@microsoft.com)
- Add corner radius tokens test page (78454019+lyzhan7@users.noreply.github.com)
- Fix ButtonHOCTestSection (sanajmi@microsoft.com)

## 0.107.2

Wed, 16 Nov 2022 12:15:42 GMT

### Patches

- Added Icon component (vkozlova@microsoft.com)
- Bump @fluentui-react-native/experimental-icon to v0.0.2

## 0.107.1

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- add: checkbox android tokens mapping (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.14.4
- Bump @fluentui-react-native/apple-theme to v0.16.10
- Bump @fluentui-react-native/avatar to v1.3.1
- Bump @fluentui-react-native/badge to v0.2.1
- Bump @fluentui-react-native/button to v0.31.1
- Bump @fluentui-react-native/default-theme to v0.16.12
- Bump @fluentui-react-native/dropdown to v0.5.17
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.20
- Bump @fluentui-react-native/experimental-avatar to v0.16.24
- Bump @fluentui-react-native/experimental-button to v0.16.57
- Bump @fluentui-react-native/experimental-checkbox to v0.13.4
- Bump @fluentui-react-native/experimental-expander to v0.4.22
- Bump @fluentui-react-native/experimental-link to v0.2.1
- Bump @fluentui-react-native/experimental-menu-button to v0.5.18
- Bump @fluentui-react-native/experimental-radio-group to v0.7.23
- Bump @fluentui-react-native/experimental-shadow to v0.2.44
- Bump @fluentui-react-native/experimental-shimmer to v0.7.21
- Bump @fluentui-react-native/experimental-tabs to v0.8.1
- Bump @fluentui-react-native/experimental-text to v0.11.23
- Bump @fluentui-react-native/framework to v0.8.20
- Bump @fluentui-react-native/icon to v0.15.1
- Bump @fluentui-react-native/interactive-hooks to v0.21.1
- Bump @fluentui-react-native/menu to v1.0.76
- Bump @fluentui-react-native/notification to v0.19.1
- Bump @fluentui-react-native/stack to v0.7.25
- Bump @fluentui-react-native/switch to v0.7.4
- Bump @fluentui-react-native/text to v0.16.1
- Bump @fluentui-react-native/theming-utils to v0.18.3
- Bump @fluentui-react-native/win32-theme to v0.23.2
- Bump @fluentui/react-native to v0.33.1

## 0.107.0

Tue, 15 Nov 2022 22:52:05 GMT

### Minor changes

- Fixing Avatar constant (email not defined)

### Patches

- Modify and re-enable callout e2e tests (winlarry@microsoft.com)

## 0.106.2

Tue, 15 Nov 2022 19:10:36 GMT

### Patches

- Fix icon / button assert in native test app (winlarry@microsoft.com)

## 0.106.1

Sun, 13 Nov 2022 09:17:07 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.3.0
- Bump @fluentui-react-native/badge to v0.2.0
- Bump @fluentui-react-native/button to v0.31.0
- Bump @fluentui-react-native/dropdown to v0.5.16
- Bump @fluentui-react-native/experimental-button to v0.16.56
- Bump @fluentui-react-native/experimental-checkbox to v0.13.3
- Bump @fluentui-react-native/experimental-link to v0.2.0
- Bump @fluentui-react-native/experimental-menu-button to v0.5.17
- Bump @fluentui-react-native/experimental-radio-group to v0.7.22
- Bump @fluentui-react-native/experimental-shadow to v0.2.43
- Bump @fluentui-react-native/experimental-tabs to v0.8.0
- Bump @fluentui-react-native/experimental-text to v0.11.22
- Bump @fluentui-react-native/icon to v0.15.0
- Bump @fluentui-react-native/interactive-hooks to v0.21.0
- Bump @fluentui-react-native/menu to v1.0.75
- Bump @fluentui-react-native/notification to v0.19.0
- Bump @fluentui-react-native/stack to v0.7.24
- Bump @fluentui-react-native/switch to v0.7.3
- Bump @fluentui-react-native/text to v0.16.0
- Bump @fluentui/react-native to v0.33.0

## 0.106.0

Fri, 11 Nov 2022 19:03:46 GMT

### Minor changes

- Add a test case (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v1.0.74

## 0.105.1

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.14.3
- Bump @fluentui-react-native/apple-theme to v0.16.9
- Bump @fluentui-react-native/avatar to v1.2.35
- Bump @fluentui-react-native/badge to v0.1.57
- Bump @fluentui-react-native/button to v0.30.2
- Bump @fluentui-react-native/default-theme to v0.16.11
- Bump @fluentui-react-native/dropdown to v0.5.15
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.19
- Bump @fluentui-react-native/experimental-avatar to v0.16.23
- Bump @fluentui-react-native/experimental-button to v0.16.55
- Bump @fluentui-react-native/experimental-checkbox to v0.13.2
- Bump @fluentui-react-native/experimental-expander to v0.4.21
- Bump @fluentui-react-native/experimental-link to v0.1.11
- Bump @fluentui-react-native/experimental-menu-button to v0.5.16
- Bump @fluentui-react-native/experimental-radio-group to v0.7.21
- Bump @fluentui-react-native/experimental-shadow to v0.2.42
- Bump @fluentui-react-native/experimental-shimmer to v0.7.20
- Bump @fluentui-react-native/experimental-tabs to v0.7.4
- Bump @fluentui-react-native/experimental-text to v0.11.21
- Bump @fluentui-react-native/framework to v0.8.19
- Bump @fluentui-react-native/icon to v0.14.1
- Bump @fluentui-react-native/interactive-hooks to v0.20.2
- Bump @fluentui-react-native/menu to v1.0.73
- Bump @fluentui-react-native/notification to v0.18.2
- Bump @fluentui-react-native/stack to v0.7.23
- Bump @fluentui-react-native/switch to v0.7.2
- Bump @fluentui-react-native/text to v0.15.15
- Bump @fluentui-react-native/theming-utils to v0.18.2
- Bump @fluentui-react-native/win32-theme to v0.23.1
- Bump @fluentui/react-native to v0.32.59

## 0.105.0

Fri, 11 Nov 2022 02:01:35 GMT

### Minor changes

- Removing optional parameter. It should not be optional (email not defined)

## 0.104.4

Fri, 11 Nov 2022 01:02:57 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.5.15
- Bump @fluentui-react-native/experimental-radio-group to v0.7.20
- Bump @fluentui-react-native/experimental-tabs to v0.7.3
- Bump @fluentui-react-native/menu to v1.0.72
- Bump @fluentui/react-native to v0.32.58

## 0.104.3

Fri, 11 Nov 2022 00:16:17 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.7.19

## 0.104.2

Thu, 10 Nov 2022 02:05:55 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.5.14
- Bump @fluentui-react-native/experimental-radio-group to v0.7.18
- Bump @fluentui-react-native/experimental-tabs to v0.7.2
- Bump @fluentui-react-native/menu to v1.0.71
- Bump @fluentui/react-native to v0.32.57

## 0.104.1

Wed, 09 Nov 2022 22:52:11 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.34
- Bump @fluentui-react-native/badge to v0.1.56
- Bump @fluentui-react-native/button to v0.30.1
- Bump @fluentui-react-native/dropdown to v0.5.14
- Bump @fluentui-react-native/experimental-button to v0.16.54
- Bump @fluentui-react-native/experimental-checkbox to v0.13.1
- Bump @fluentui-react-native/experimental-link to v0.1.10
- Bump @fluentui-react-native/experimental-menu-button to v0.5.13
- Bump @fluentui-react-native/experimental-radio-group to v0.7.17
- Bump @fluentui-react-native/experimental-shadow to v0.2.41
- Bump @fluentui-react-native/experimental-tabs to v0.7.1
- Bump @fluentui-react-native/interactive-hooks to v0.20.1
- Bump @fluentui-react-native/menu to v1.0.70
- Bump @fluentui-react-native/notification to v0.18.1
- Bump @fluentui-react-native/switch to v0.7.1
- Bump @fluentui/react-native to v0.32.56

## 0.104.0

Tue, 08 Nov 2022 22:18:44 GMT

### Minor changes

- add accessibilityLevel prop for Text on Win32 (krsiler@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.33
- Bump @fluentui-react-native/badge to v0.1.55
- Bump @fluentui-react-native/button to v0.30.0
- Bump @fluentui-react-native/dropdown to v0.5.13
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.18
- Bump @fluentui-react-native/experimental-avatar to v0.16.22
- Bump @fluentui-react-native/experimental-button to v0.16.53
- Bump @fluentui-react-native/experimental-checkbox to v0.13.0
- Bump @fluentui-react-native/experimental-expander to v0.4.20
- Bump @fluentui-react-native/experimental-link to v0.1.9
- Bump @fluentui-react-native/experimental-menu-button to v0.5.12
- Bump @fluentui-react-native/experimental-radio-group to v0.7.16
- Bump @fluentui-react-native/experimental-shadow to v0.2.40
- Bump @fluentui-react-native/experimental-shimmer to v0.7.19
- Bump @fluentui-react-native/experimental-tabs to v0.7.0
- Bump @fluentui-react-native/experimental-text to v0.11.20
- Bump @fluentui-react-native/framework to v0.8.18
- Bump @fluentui-react-native/icon to v0.14.0
- Bump @fluentui-react-native/interactive-hooks to v0.20.0
- Bump @fluentui-react-native/menu to v1.0.69
- Bump @fluentui-react-native/notification to v0.18.0
- Bump @fluentui-react-native/stack to v0.7.22
- Bump @fluentui-react-native/switch to v0.7.0
- Bump @fluentui-react-native/text to v0.15.14
- Bump @fluentui-react-native/win32-theme to v0.23.0
- Bump @fluentui/react-native to v0.32.55

## 0.103.24

Tue, 08 Nov 2022 20:41:54 GMT

### Patches

- Shadow test page background color (78454019+lyzhan7@users.noreply.github.com)

## 0.103.23

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.14.2
- Bump @fluentui-react-native/apple-theme to v0.16.8
- Bump @fluentui-react-native/avatar to v1.2.32
- Bump @fluentui-react-native/badge to v0.1.54
- Bump @fluentui-react-native/button to v0.29.4
- Bump @fluentui-react-native/default-theme to v0.16.10
- Bump @fluentui-react-native/dropdown to v0.5.12
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.17
- Bump @fluentui-react-native/experimental-avatar to v0.16.21
- Bump @fluentui-react-native/experimental-button to v0.16.52
- Bump @fluentui-react-native/experimental-checkbox to v0.12.37
- Bump @fluentui-react-native/experimental-expander to v0.4.19
- Bump @fluentui-react-native/experimental-link to v0.1.8
- Bump @fluentui-react-native/experimental-menu-button to v0.5.11
- Bump @fluentui-react-native/experimental-radio-group to v0.7.15
- Bump @fluentui-react-native/experimental-shadow to v0.2.39
- Bump @fluentui-react-native/experimental-shimmer to v0.7.18
- Bump @fluentui-react-native/experimental-tabs to v0.6.6
- Bump @fluentui-react-native/experimental-text to v0.11.19
- Bump @fluentui-react-native/framework to v0.8.17
- Bump @fluentui-react-native/icon to v0.13.22
- Bump @fluentui-react-native/interactive-hooks to v0.19.7
- Bump @fluentui-react-native/menu to v1.0.68
- Bump @fluentui-react-native/notification to v0.17.38
- Bump @fluentui-react-native/stack to v0.7.21
- Bump @fluentui-react-native/switch to v0.6.27
- Bump @fluentui-react-native/text to v0.15.13
- Bump @fluentui-react-native/win32-theme to v0.22.5
- Bump @fluentui/react-native to v0.32.54

## 0.103.22

Mon, 07 Nov 2022 22:34:28 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.7.14

## 0.103.21

Mon, 07 Nov 2022 21:42:58 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.5.10
- Bump @fluentui-react-native/experimental-radio-group to v0.7.13
- Bump @fluentui-react-native/experimental-tabs to v0.6.5
- Bump @fluentui-react-native/menu to v1.0.67
- Bump @fluentui/react-native to v0.32.53

## 0.103.20

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.14.1
- Bump @fluentui-react-native/apple-theme to v0.16.7
- Bump @fluentui-react-native/avatar to v1.2.31
- Bump @fluentui-react-native/badge to v0.1.53
- Bump @fluentui-react-native/button to v0.29.3
- Bump @fluentui-react-native/default-theme to v0.16.9
- Bump @fluentui-react-native/dropdown to v0.5.11
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.16
- Bump @fluentui-react-native/experimental-avatar to v0.16.20
- Bump @fluentui-react-native/experimental-button to v0.16.51
- Bump @fluentui-react-native/experimental-checkbox to v0.12.36
- Bump @fluentui-react-native/experimental-expander to v0.4.18
- Bump @fluentui-react-native/experimental-link to v0.1.7
- Bump @fluentui-react-native/experimental-menu-button to v0.5.9
- Bump @fluentui-react-native/experimental-radio-group to v0.7.12
- Bump @fluentui-react-native/experimental-shadow to v0.2.38
- Bump @fluentui-react-native/experimental-shimmer to v0.7.17
- Bump @fluentui-react-native/experimental-tabs to v0.6.4
- Bump @fluentui-react-native/experimental-text to v0.11.18
- Bump @fluentui-react-native/framework to v0.8.16
- Bump @fluentui-react-native/icon to v0.13.21
- Bump @fluentui-react-native/interactive-hooks to v0.19.6
- Bump @fluentui-react-native/menu to v1.0.66
- Bump @fluentui-react-native/notification to v0.17.37
- Bump @fluentui-react-native/stack to v0.7.20
- Bump @fluentui-react-native/switch to v0.6.26
- Bump @fluentui-react-native/text to v0.15.12
- Bump @fluentui-react-native/theme to v0.7.8
- Bump @fluentui-react-native/theme-types to v0.23.1
- Bump @fluentui-react-native/theming-utils to v0.18.1
- Bump @fluentui-react-native/win32-theme to v0.22.4
- Bump @fluentui/react-native to v0.32.52

## 0.103.19

Wed, 02 Nov 2022 00:59:45 GMT

### Patches

- Bump @fluentui-react-native/button to v0.29.2
- Bump @fluentui-react-native/dropdown to v0.5.10
- Bump @fluentui-react-native/experimental-button to v0.16.50
- Bump @fluentui-react-native/experimental-menu-button to v0.5.8
- Bump @fluentui-react-native/experimental-radio-group to v0.7.11
- Bump @fluentui-react-native/experimental-tabs to v0.6.3
- Bump @fluentui-react-native/menu to v1.0.65
- Bump @fluentui-react-native/notification to v0.17.36
- Bump @fluentui/react-native to v0.32.51

## 0.103.18

Tue, 01 Nov 2022 16:30:56 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.30
- Bump @fluentui-react-native/badge to v0.1.52
- Bump @fluentui-react-native/button to v0.29.1
- Bump @fluentui-react-native/dropdown to v0.5.9
- Bump @fluentui-react-native/experimental-button to v0.16.49
- Bump @fluentui-react-native/experimental-checkbox to v0.12.35
- Bump @fluentui-react-native/experimental-link to v0.1.6
- Bump @fluentui-react-native/experimental-menu-button to v0.5.7
- Bump @fluentui-react-native/experimental-radio-group to v0.7.10
- Bump @fluentui-react-native/experimental-shadow to v0.2.37
- Bump @fluentui-react-native/experimental-tabs to v0.6.2
- Bump @fluentui-react-native/interactive-hooks to v0.19.5
- Bump @fluentui-react-native/menu to v1.0.64
- Bump @fluentui-react-native/notification to v0.17.35
- Bump @fluentui-react-native/switch to v0.6.25
- Bump @fluentui/react-native to v0.32.50

## 0.103.17

Tue, 01 Nov 2022 00:56:44 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.17.34

## 0.103.16

Sat, 29 Oct 2022 01:05:20 GMT

### Patches

- Bump @fluentui-react-native/dropdown to v0.5.8
- Bump @fluentui-react-native/menu to v1.0.63
- Bump @fluentui-react-native/switch to v0.6.24

## 0.103.15

Sat, 29 Oct 2022 00:18:41 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.0.62

## 0.103.14

Fri, 28 Oct 2022 22:19:58 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.7.9

## 0.103.13

Thu, 27 Oct 2022 21:01:42 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.5.6
- Bump @fluentui-react-native/experimental-radio-group to v0.7.8
- Bump @fluentui-react-native/experimental-tabs to v0.6.1
- Bump @fluentui/react-native to v0.32.49

## 0.103.12

Thu, 27 Oct 2022 18:06:52 GMT

### Patches

- Add selector chaining in `By` method using root (winlarry@microsoft.com)

## 0.103.11

Thu, 27 Oct 2022 13:19:00 GMT

### Patches

- Bump @fluentui-react-native/button to v0.29.0
- Bump @fluentui-react-native/dropdown to v0.5.7
- Bump @fluentui-react-native/experimental-button to v0.16.48
- Bump @fluentui-react-native/experimental-menu-button to v0.5.5
- Bump @fluentui-react-native/menu to v1.0.61
- Bump @fluentui-react-native/notification to v0.17.33
- Bump @fluentui/react-native to v0.32.48

## 0.103.10

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.14.0
- Bump @fluentui-react-native/apple-theme to v0.16.6
- Bump @fluentui-react-native/avatar to v1.2.29
- Bump @fluentui-react-native/badge to v0.1.51
- Bump @fluentui-react-native/button to v0.28.1
- Bump @fluentui-react-native/default-theme to v0.16.8
- Bump @fluentui-react-native/dropdown to v0.5.6
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.15
- Bump @fluentui-react-native/experimental-avatar to v0.16.19
- Bump @fluentui-react-native/experimental-button to v0.16.47
- Bump @fluentui-react-native/experimental-checkbox to v0.12.34
- Bump @fluentui-react-native/experimental-expander to v0.4.17
- Bump @fluentui-react-native/experimental-link to v0.1.5
- Bump @fluentui-react-native/experimental-menu-button to v0.5.4
- Bump @fluentui-react-native/experimental-radio-group to v0.7.7
- Bump @fluentui-react-native/experimental-shadow to v0.2.36
- Bump @fluentui-react-native/experimental-shimmer to v0.7.16
- Bump @fluentui-react-native/experimental-tabs to v0.6.0
- Bump @fluentui-react-native/experimental-text to v0.11.17
- Bump @fluentui-react-native/framework to v0.8.15
- Bump @fluentui-react-native/icon to v0.13.20
- Bump @fluentui-react-native/interactive-hooks to v0.19.4
- Bump @fluentui-react-native/menu to v1.0.60
- Bump @fluentui-react-native/notification to v0.17.32
- Bump @fluentui-react-native/stack to v0.7.19
- Bump @fluentui-react-native/switch to v0.6.23
- Bump @fluentui-react-native/text to v0.15.11
- Bump @fluentui-react-native/theme to v0.7.7
- Bump @fluentui-react-native/theme-types to v0.23.0
- Bump @fluentui-react-native/theming-utils to v0.18.0
- Bump @fluentui-react-native/win32-theme to v0.22.3
- Bump @fluentui/react-native to v0.32.47

## 0.103.9

Thu, 27 Oct 2022 08:31:28 GMT

### Patches

- Bump @fluentui-react-native/button to v0.28.0
- Bump @fluentui-react-native/dropdown to v0.5.5
- Bump @fluentui-react-native/experimental-button to v0.16.46
- Bump @fluentui-react-native/experimental-menu-button to v0.5.3
- Bump @fluentui-react-native/menu to v1.0.59
- Bump @fluentui-react-native/notification to v0.17.31
- Bump @fluentui/react-native to v0.32.46

## 0.103.8

Wed, 26 Oct 2022 22:09:04 GMT

### Patches

- Use iOS 16.0 simulator (adgleitm@microsoft.com)

## 0.103.7

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.13.1
- Bump @fluentui-react-native/apple-theme to v0.16.5
- Bump @fluentui-react-native/avatar to v1.2.28
- Bump @fluentui-react-native/badge to v0.1.50
- Bump @fluentui-react-native/button to v0.27.2
- Bump @fluentui-react-native/default-theme to v0.16.7
- Bump @fluentui-react-native/dropdown to v0.5.4
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.14
- Bump @fluentui-react-native/experimental-avatar to v0.16.18
- Bump @fluentui-react-native/experimental-button to v0.16.45
- Bump @fluentui-react-native/experimental-checkbox to v0.12.33
- Bump @fluentui-react-native/experimental-expander to v0.4.16
- Bump @fluentui-react-native/experimental-link to v0.1.4
- Bump @fluentui-react-native/experimental-menu-button to v0.5.2
- Bump @fluentui-react-native/experimental-radio-group to v0.7.6
- Bump @fluentui-react-native/experimental-shadow to v0.2.35
- Bump @fluentui-react-native/experimental-shimmer to v0.7.15
- Bump @fluentui-react-native/experimental-tabs to v0.5.31
- Bump @fluentui-react-native/experimental-text to v0.11.16
- Bump @fluentui-react-native/framework to v0.8.14
- Bump @fluentui-react-native/icon to v0.13.19
- Bump @fluentui-react-native/interactive-hooks to v0.19.3
- Bump @fluentui-react-native/menu to v1.0.58
- Bump @fluentui-react-native/notification to v0.17.30
- Bump @fluentui-react-native/stack to v0.7.18
- Bump @fluentui-react-native/switch to v0.6.22
- Bump @fluentui-react-native/text to v0.15.10
- Bump @fluentui-react-native/win32-theme to v0.22.2
- Bump @fluentui/react-native to v0.32.45

## 0.103.6

Tue, 25 Oct 2022 20:57:00 GMT

### Patches

- Bump @fluentui-react-native/button to v0.27.1
- Bump @fluentui-react-native/dropdown to v0.5.3
- Bump @fluentui-react-native/experimental-button to v0.16.44
- Bump @fluentui-react-native/experimental-menu-button to v0.5.1
- Bump @fluentui-react-native/menu to v1.0.57
- Bump @fluentui-react-native/notification to v0.17.29
- Bump @fluentui/react-native to v0.32.44

## 0.103.5

Fri, 21 Oct 2022 17:11:47 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.27
- Bump @fluentui-react-native/badge to v0.1.49

## 0.103.4

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.13.0
- Bump @fluentui-react-native/apple-theme to v0.16.4
- Bump @fluentui-react-native/avatar to v1.2.26
- Bump @fluentui-react-native/badge to v0.1.48
- Bump @fluentui-react-native/button to v0.27.0
- Bump @fluentui-react-native/default-theme to v0.16.6
- Bump @fluentui-react-native/dropdown to v0.5.2
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.13
- Bump @fluentui-react-native/experimental-avatar to v0.16.17
- Bump @fluentui-react-native/experimental-button to v0.16.43
- Bump @fluentui-react-native/experimental-checkbox to v0.12.32
- Bump @fluentui-react-native/experimental-expander to v0.4.15
- Bump @fluentui-react-native/experimental-link to v0.1.3
- Bump @fluentui-react-native/experimental-menu-button to v0.5.0
- Bump @fluentui-react-native/experimental-radio-group to v0.7.5
- Bump @fluentui-react-native/experimental-shadow to v0.2.34
- Bump @fluentui-react-native/experimental-shimmer to v0.7.14
- Bump @fluentui-react-native/experimental-tabs to v0.5.30
- Bump @fluentui-react-native/experimental-text to v0.11.15
- Bump @fluentui-react-native/framework to v0.8.13
- Bump @fluentui-react-native/icon to v0.13.18
- Bump @fluentui-react-native/interactive-hooks to v0.19.2
- Bump @fluentui-react-native/menu to v1.0.56
- Bump @fluentui-react-native/notification to v0.17.28
- Bump @fluentui-react-native/stack to v0.7.17
- Bump @fluentui-react-native/switch to v0.6.21
- Bump @fluentui-react-native/text to v0.15.9
- Bump @fluentui-react-native/theming-utils to v0.17.0
- Bump @fluentui-react-native/win32-theme to v0.22.1
- Bump @fluentui/react-native to v0.32.43

## 0.103.3

Thu, 20 Oct 2022 23:16:01 GMT

### Patches

- Add test case (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.25
- Bump @fluentui-react-native/badge to v0.1.47
- Bump @fluentui-react-native/button to v0.26.2
- Bump @fluentui-react-native/dropdown to v0.5.1
- Bump @fluentui-react-native/experimental-button to v0.16.42
- Bump @fluentui-react-native/experimental-menu-button to v0.4.49
- Bump @fluentui-react-native/experimental-shadow to v0.2.33
- Bump @fluentui-react-native/menu to v1.0.55
- Bump @fluentui-react-native/notification to v0.17.27
- Bump @fluentui/react-native to v0.32.42

## 0.103.2

Thu, 20 Oct 2022 19:21:06 GMT

### Patches

- Update platforms to just win32/macOS (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.4.48
- Bump @fluentui-react-native/experimental-radio-group to v0.7.4
- Bump @fluentui-react-native/experimental-tabs to v0.5.29
- Bump @fluentui/react-native to v0.32.41

## 0.103.1

Thu, 20 Oct 2022 18:30:02 GMT

### Patches

- Update test (ruaraki@microsoft.com)
- Remove unnecessary scroll logic within e2e tests (winlarry@microsoft.com)
- FocusZone (macOS): Calculate distance from origin (sanajmi@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.24
- Bump @fluentui-react-native/badge to v0.1.46
- Bump @fluentui-react-native/button to v0.26.1
- Bump @fluentui-react-native/dropdown to v0.5.0
- Bump @fluentui-react-native/experimental-button to v0.16.41
- Bump @fluentui-react-native/experimental-checkbox to v0.12.31
- Bump @fluentui-react-native/experimental-link to v0.1.2
- Bump @fluentui-react-native/experimental-menu-button to v0.4.47
- Bump @fluentui-react-native/experimental-radio-group to v0.7.3
- Bump @fluentui-react-native/experimental-shadow to v0.2.32
- Bump @fluentui-react-native/experimental-tabs to v0.5.28
- Bump @fluentui-react-native/interactive-hooks to v0.19.1
- Bump @fluentui-react-native/menu to v1.0.54
- Bump @fluentui-react-native/notification to v0.17.26
- Bump @fluentui-react-native/switch to v0.6.20
- Bump @fluentui/react-native to v0.32.40

## 0.103.0

Tue, 18 Oct 2022 04:06:27 GMT

### Minor changes

- remove unused tests (email not defined)
- Bump @fluentui-react-native/avatar to v1.2.23
- Bump @fluentui-react-native/badge to v0.1.45
- Bump @fluentui-react-native/button to v0.26.0
- Bump @fluentui-react-native/dropdown to v0.4.15
- Bump @fluentui-react-native/experimental-button to v0.16.40
- Bump @fluentui-react-native/experimental-checkbox to v0.12.30
- Bump @fluentui-react-native/experimental-link to v0.1.1
- Bump @fluentui-react-native/experimental-menu-button to v0.4.46
- Bump @fluentui-react-native/experimental-radio-group to v0.7.2
- Bump @fluentui-react-native/experimental-shadow to v0.2.31
- Bump @fluentui-react-native/experimental-tabs to v0.5.27
- Bump @fluentui-react-native/interactive-hooks to v0.19.0
- Bump @fluentui-react-native/menu to v1.0.53
- Bump @fluentui-react-native/notification to v0.17.25
- Bump @fluentui-react-native/switch to v0.6.19
- Bump @fluentui/react-native to v0.32.39

## 0.102.3

Tue, 18 Oct 2022 00:26:20 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.7.1

## 0.102.2

Mon, 17 Oct 2022 23:24:26 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.6.18

## 0.102.1

Mon, 17 Oct 2022 22:34:22 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.0.52

## 0.102.0

Mon, 17 Oct 2022 21:25:05 GMT

### Minor changes

- Added layout tests to test page (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.7.0

## 0.101.9

Mon, 17 Oct 2022 19:16:05 GMT

### Patches

- Re-enable and rewrite parts of menu e2etest (winlarry@microsoft.com)

## 0.101.8

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.9
- Bump @fluentui-react-native/apple-theme to v0.16.3
- Bump @fluentui-react-native/avatar to v1.2.22
- Bump @fluentui-react-native/badge to v0.1.44
- Bump @fluentui-react-native/button to v0.25.12
- Bump @fluentui-react-native/default-theme to v0.16.5
- Bump @fluentui-react-native/dropdown to v0.4.14
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.12
- Bump @fluentui-react-native/experimental-avatar to v0.16.16
- Bump @fluentui-react-native/experimental-button to v0.16.39
- Bump @fluentui-react-native/experimental-checkbox to v0.12.29
- Bump @fluentui-react-native/experimental-expander to v0.4.14
- Bump @fluentui-react-native/experimental-menu-button to v0.4.45
- Bump @fluentui-react-native/experimental-radio-group to v0.6.3
- Bump @fluentui-react-native/experimental-shadow to v0.2.30
- Bump @fluentui-react-native/experimental-shimmer to v0.7.13
- Bump @fluentui-react-native/experimental-tabs to v0.5.26
- Bump @fluentui-react-native/experimental-text to v0.11.14
- Bump @fluentui-react-native/framework to v0.8.12
- Bump @fluentui-react-native/icon to v0.13.17
- Bump @fluentui-react-native/interactive-hooks to v0.18.15
- Bump @fluentui-react-native/menu to v1.0.51
- Bump @fluentui-react-native/notification to v0.17.24
- Bump @fluentui-react-native/stack to v0.7.16
- Bump @fluentui-react-native/switch to v0.6.17
- Bump @fluentui-react-native/text to v0.15.8
- Bump @fluentui-react-native/win32-theme to v0.22.0
- Bump @fluentui/react-native to v0.32.38

## 0.101.7

Fri, 14 Oct 2022 23:01:57 GMT

### Patches

- Port partner focuszone tests to FURN (winlarry@microsoft.com)

## 0.101.6

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.21
- Bump @fluentui-react-native/badge to v0.1.43
- Bump @fluentui-react-native/button to v0.25.11
- Bump @fluentui-react-native/dropdown to v0.4.13
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.11
- Bump @fluentui-react-native/experimental-avatar to v0.16.15
- Bump @fluentui-react-native/experimental-button to v0.16.38
- Bump @fluentui-react-native/experimental-checkbox to v0.12.28
- Bump @fluentui-react-native/experimental-expander to v0.4.13
- Bump @fluentui-react-native/experimental-menu-button to v0.4.44
- Bump @fluentui-react-native/experimental-radio-group to v0.6.2
- Bump @fluentui-react-native/experimental-shadow to v0.2.29
- Bump @fluentui-react-native/experimental-shimmer to v0.7.12
- Bump @fluentui-react-native/experimental-tabs to v0.5.25
- Bump @fluentui-react-native/experimental-text to v0.11.13
- Bump @fluentui-react-native/framework to v0.8.11
- Bump @fluentui-react-native/icon to v0.13.16
- Bump @fluentui-react-native/interactive-hooks to v0.18.14
- Bump @fluentui-react-native/menu to v1.0.50
- Bump @fluentui-react-native/notification to v0.17.23
- Bump @fluentui-react-native/stack to v0.7.15
- Bump @fluentui-react-native/switch to v0.6.16
- Bump @fluentui-react-native/text to v0.15.7
- Bump @fluentui/react-native to v0.32.37

## 0.101.5

Fri, 14 Oct 2022 18:04:42 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.16.2

## 0.101.4

Fri, 14 Oct 2022 17:16:50 GMT

### Patches

- Switch Button components to use React Native Pressable (sanajmi@microsoft.com)
- Bump @fluentui-react-native/button to v0.25.10
- Bump @fluentui-react-native/dropdown to v0.4.12
- Bump @fluentui-react-native/experimental-button to v0.16.37
- Bump @fluentui-react-native/experimental-menu-button to v0.4.43
- Bump @fluentui-react-native/menu to v1.0.49
- Bump @fluentui-react-native/notification to v0.17.22
- Bump @fluentui/react-native to v0.32.36

## 0.101.3

Fri, 14 Oct 2022 14:12:26 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.12.27
- Bump @fluentui/react-native to v0.32.35

## 0.101.2

Thu, 13 Oct 2022 05:37:26 GMT

### Patches

- skip null sections (singh.ayush@microsoft.com)
- Bump @fluentui-react-native/button to v0.25.9
- Bump @fluentui-react-native/dropdown to v0.4.11
- Bump @fluentui-react-native/experimental-button to v0.16.36
- Bump @fluentui-react-native/experimental-menu-button to v0.4.42
- Bump @fluentui-react-native/menu to v1.0.48
- Bump @fluentui-react-native/notification to v0.17.21
- Bump @fluentui/react-native to v0.32.34

## 0.101.1

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.8
- Bump @fluentui-react-native/apple-theme to v0.16.1
- Bump @fluentui-react-native/avatar to v1.2.20
- Bump @fluentui-react-native/badge to v0.1.42
- Bump @fluentui-react-native/button to v0.25.8
- Bump @fluentui-react-native/default-theme to v0.16.4
- Bump @fluentui-react-native/dropdown to v0.4.10
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.10
- Bump @fluentui-react-native/experimental-avatar to v0.16.14
- Bump @fluentui-react-native/experimental-button to v0.16.35
- Bump @fluentui-react-native/experimental-checkbox to v0.12.26
- Bump @fluentui-react-native/experimental-expander to v0.4.12
- Bump @fluentui-react-native/experimental-menu-button to v0.4.41
- Bump @fluentui-react-native/experimental-radio-group to v0.6.1
- Bump @fluentui-react-native/experimental-shadow to v0.2.28
- Bump @fluentui-react-native/experimental-shimmer to v0.7.11
- Bump @fluentui-react-native/experimental-tabs to v0.5.24
- Bump @fluentui-react-native/experimental-text to v0.11.12
- Bump @fluentui-react-native/framework to v0.8.10
- Bump @fluentui-react-native/icon to v0.13.15
- Bump @fluentui-react-native/interactive-hooks to v0.18.13
- Bump @fluentui-react-native/menu to v1.0.47
- Bump @fluentui-react-native/notification to v0.17.20
- Bump @fluentui-react-native/stack to v0.7.14
- Bump @fluentui-react-native/switch to v0.6.15
- Bump @fluentui-react-native/text to v0.15.6
- Bump @fluentui-react-native/theme to v0.7.6
- Bump @fluentui-react-native/theme-types to v0.22.0
- Bump @fluentui-react-native/theming-utils to v0.16.2
- Bump @fluentui-react-native/win32-theme to v0.21.8
- Bump @fluentui/react-native to v0.32.33

## 0.101.0

Wed, 12 Oct 2022 16:17:39 GMT

### Minor changes

- Added label subtext radiogroup example to tester (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.6.0

## 0.100.3

Wed, 12 Oct 2022 13:07:10 GMT

### Patches

- Fix autolinking of FRNAvatar and FRNDatePicker (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-avatar to v0.16.13
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.3

## 0.100.2

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Add iOS test page for spacing tokens (adam.gleitman@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.12.7
- Bump @fluentui-react-native/apple-theme to v0.16.0
- Bump @fluentui-react-native/avatar to v1.2.19
- Bump @fluentui-react-native/badge to v0.1.41
- Bump @fluentui-react-native/button to v0.25.7
- Bump @fluentui-react-native/default-theme to v0.16.3
- Bump @fluentui-react-native/dropdown to v0.4.9
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.9
- Bump @fluentui-react-native/experimental-avatar to v0.16.12
- Bump @fluentui-react-native/experimental-button to v0.16.34
- Bump @fluentui-react-native/experimental-checkbox to v0.12.25
- Bump @fluentui-react-native/experimental-expander to v0.4.11
- Bump @fluentui-react-native/experimental-menu-button to v0.4.40
- Bump @fluentui-react-native/experimental-radio-group to v0.5.7
- Bump @fluentui-react-native/experimental-shadow to v0.2.27
- Bump @fluentui-react-native/experimental-shimmer to v0.7.10
- Bump @fluentui-react-native/experimental-tabs to v0.5.23
- Bump @fluentui-react-native/experimental-text to v0.11.11
- Bump @fluentui-react-native/framework to v0.8.9
- Bump @fluentui-react-native/icon to v0.13.14
- Bump @fluentui-react-native/interactive-hooks to v0.18.12
- Bump @fluentui-react-native/menu to v1.0.46
- Bump @fluentui-react-native/notification to v0.17.19
- Bump @fluentui-react-native/stack to v0.7.13
- Bump @fluentui-react-native/switch to v0.6.14
- Bump @fluentui-react-native/text to v0.15.5
- Bump @fluentui-react-native/theme to v0.7.5
- Bump @fluentui-react-native/theme-types to v0.21.0
- Bump @fluentui-react-native/theming-utils to v0.16.1
- Bump @fluentui-react-native/win32-theme to v0.21.7
- Bump @fluentui/react-native to v0.32.32

## 0.100.1

Mon, 10 Oct 2022 23:26:12 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.4.39
- Bump @fluentui-react-native/menu to v1.0.45
- Bump @fluentui/react-native to v0.32.31

## 0.100.0

Mon, 10 Oct 2022 22:38:04 GMT

### Minor changes

- Improving scroll logic and adding more Key constants (safreibe@microsoft.com)
- Bump @fluentui-react-native/dropdown to v0.4.8

### Patches

- Add Dropdown test case (ruaraki@microsoft.com)

## 0.99.14

Sat, 08 Oct 2022 00:11:05 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.17.18

## 0.99.13

Fri, 07 Oct 2022 21:15:14 GMT

### Patches

- Align FURN avatar color hash to web (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/avatar to v1.2.18
- Bump @fluentui-react-native/notification to v0.17.17

## 0.99.12

Fri, 07 Oct 2022 20:30:16 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.15.5

## 0.99.11

Thu, 06 Oct 2022 20:27:37 GMT

### Patches

- Bump @fluentui-react-native/experimental-shimmer to v0.7.9

## 0.99.10

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.6
- Bump @fluentui-react-native/apple-theme to v0.15.4
- Bump @fluentui-react-native/avatar to v1.2.17
- Bump @fluentui-react-native/badge to v0.1.40
- Bump @fluentui-react-native/button to v0.25.6
- Bump @fluentui-react-native/default-theme to v0.16.2
- Bump @fluentui-react-native/dropdown to v0.4.7
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.8
- Bump @fluentui-react-native/experimental-avatar to v0.16.11
- Bump @fluentui-react-native/experimental-button to v0.16.33
- Bump @fluentui-react-native/experimental-checkbox to v0.12.24
- Bump @fluentui-react-native/experimental-expander to v0.4.10
- Bump @fluentui-react-native/experimental-menu-button to v0.4.38
- Bump @fluentui-react-native/experimental-radio-group to v0.5.6
- Bump @fluentui-react-native/experimental-shadow to v0.2.26
- Bump @fluentui-react-native/experimental-shimmer to v0.7.8
- Bump @fluentui-react-native/experimental-tabs to v0.5.22
- Bump @fluentui-react-native/experimental-text to v0.11.10
- Bump @fluentui-react-native/framework to v0.8.8
- Bump @fluentui-react-native/icon to v0.13.13
- Bump @fluentui-react-native/interactive-hooks to v0.18.11
- Bump @fluentui-react-native/menu to v1.0.44
- Bump @fluentui-react-native/notification to v0.17.16
- Bump @fluentui-react-native/stack to v0.7.12
- Bump @fluentui-react-native/switch to v0.6.13
- Bump @fluentui-react-native/text to v0.15.4
- Bump @fluentui-react-native/win32-theme to v0.21.6
- Bump @fluentui/react-native to v0.32.30

## 0.99.9

Thu, 06 Oct 2022 14:01:15 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.16
- Bump @fluentui-react-native/badge to v0.1.39
- Bump @fluentui-react-native/dropdown to v0.4.6

## 0.99.8

Wed, 05 Oct 2022 14:33:50 GMT

### Patches

- Added Shadow to CounterBadge (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.15
- Bump @fluentui-react-native/badge to v0.1.38

## 0.99.7

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.5
- Bump @fluentui-react-native/apple-theme to v0.15.3
- Bump @fluentui-react-native/avatar to v1.2.14
- Bump @fluentui-react-native/badge to v0.1.37
- Bump @fluentui-react-native/button to v0.25.5
- Bump @fluentui-react-native/default-theme to v0.16.1
- Bump @fluentui-react-native/dropdown to v0.4.5
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.7
- Bump @fluentui-react-native/experimental-avatar to v0.16.10
- Bump @fluentui-react-native/experimental-button to v0.16.32
- Bump @fluentui-react-native/experimental-checkbox to v0.12.23
- Bump @fluentui-react-native/experimental-expander to v0.4.9
- Bump @fluentui-react-native/experimental-menu-button to v0.4.37
- Bump @fluentui-react-native/experimental-radio-group to v0.5.5
- Bump @fluentui-react-native/experimental-shadow to v0.2.25
- Bump @fluentui-react-native/experimental-shimmer to v0.7.7
- Bump @fluentui-react-native/experimental-tabs to v0.5.21
- Bump @fluentui-react-native/experimental-text to v0.11.9
- Bump @fluentui-react-native/framework to v0.8.7
- Bump @fluentui-react-native/icon to v0.13.12
- Bump @fluentui-react-native/interactive-hooks to v0.18.10
- Bump @fluentui-react-native/menu to v1.0.43
- Bump @fluentui-react-native/notification to v0.17.15
- Bump @fluentui-react-native/stack to v0.7.11
- Bump @fluentui-react-native/switch to v0.6.12
- Bump @fluentui-react-native/text to v0.15.3
- Bump @fluentui-react-native/win32-theme to v0.21.5
- Bump @fluentui/react-native to v0.32.29

## 0.99.6

Tue, 04 Oct 2022 17:24:59 GMT

### Patches

- Get Shadow working with layout props (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.25.4
- Bump @fluentui-react-native/experimental-button to v0.16.31
- Bump @fluentui-react-native/experimental-menu-button to v0.4.36
- Bump @fluentui-react-native/experimental-shadow to v0.2.24
- Bump @fluentui-react-native/menu to v1.0.42
- Bump @fluentui-react-native/notification to v0.17.14
- Bump @fluentui/react-native to v0.32.28

## 0.99.5

Tue, 04 Oct 2022 16:44:20 GMT

### Patches

- Set default theme to Office for win32 (ruaraki@microsoft.com)

## 0.99.4

Mon, 03 Oct 2022 16:40:48 GMT

### Patches

- Bump @fluentui-react-native/experimental-avatar to v0.16.9
- Bump @fluentui-react-native/experimental-checkbox to v0.12.22
- Bump @fluentui-react-native/experimental-expander to v0.4.8
- Bump @fluentui-react-native/experimental-menu-button to v0.4.35
- Bump @fluentui-react-native/experimental-radio-group to v0.5.4
- Bump @fluentui-react-native/experimental-tabs to v0.5.20
- Bump @fluentui-react-native/menu to v1.0.41
- Bump @fluentui/react-native to v0.32.27

## 0.99.3

Fri, 30 Sep 2022 20:38:11 GMT

### Patches

- Bump @fluentui-react-native/experimental-radio-group to v0.5.3

## 0.99.2

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.4
- Bump @fluentui-react-native/apple-theme to v0.15.2
- Bump @fluentui-react-native/avatar to v1.2.13
- Bump @fluentui-react-native/badge to v0.1.36
- Bump @fluentui-react-native/button to v0.25.3
- Bump @fluentui-react-native/default-theme to v0.16.0
- Bump @fluentui-react-native/dropdown to v0.4.4
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.6
- Bump @fluentui-react-native/experimental-avatar to v0.16.8
- Bump @fluentui-react-native/experimental-button to v0.16.30
- Bump @fluentui-react-native/experimental-checkbox to v0.12.21
- Bump @fluentui-react-native/experimental-expander to v0.4.7
- Bump @fluentui-react-native/experimental-menu-button to v0.4.34
- Bump @fluentui-react-native/experimental-radio-group to v0.5.2
- Bump @fluentui-react-native/experimental-shadow to v0.2.23
- Bump @fluentui-react-native/experimental-shimmer to v0.7.6
- Bump @fluentui-react-native/experimental-tabs to v0.5.19
- Bump @fluentui-react-native/experimental-text to v0.11.8
- Bump @fluentui-react-native/framework to v0.8.6
- Bump @fluentui-react-native/icon to v0.13.11
- Bump @fluentui-react-native/interactive-hooks to v0.18.9
- Bump @fluentui-react-native/menu to v1.0.40
- Bump @fluentui-react-native/notification to v0.17.13
- Bump @fluentui-react-native/stack to v0.7.10
- Bump @fluentui-react-native/switch to v0.6.11
- Bump @fluentui-react-native/text to v0.15.2
- Bump @fluentui-react-native/theme to v0.7.4
- Bump @fluentui-react-native/theme-types to v0.20.0
- Bump @fluentui-react-native/theming-utils to v0.16.0
- Bump @fluentui-react-native/win32-theme to v0.21.4
- Bump @fluentui/react-native to v0.32.26

## 0.99.1

Fri, 30 Sep 2022 00:54:36 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.12.3
- Bump @fluentui-react-native/apple-theme to v0.15.1
- Bump @fluentui-react-native/avatar to v1.2.12
- Bump @fluentui-react-native/badge to v0.1.35
- Bump @fluentui-react-native/button to v0.25.2
- Bump @fluentui-react-native/default-theme to v0.15.3
- Bump @fluentui-react-native/dropdown to v0.4.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.5
- Bump @fluentui-react-native/experimental-avatar to v0.16.7
- Bump @fluentui-react-native/experimental-button to v0.16.29
- Bump @fluentui-react-native/experimental-checkbox to v0.12.20
- Bump @fluentui-react-native/experimental-expander to v0.4.6
- Bump @fluentui-react-native/experimental-menu-button to v0.4.33
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.2
- Bump @fluentui-react-native/experimental-radio-group to v0.5.1
- Bump @fluentui-react-native/experimental-shadow to v0.2.22
- Bump @fluentui-react-native/experimental-shimmer to v0.7.5
- Bump @fluentui-react-native/experimental-tabs to v0.5.18
- Bump @fluentui-react-native/experimental-text to v0.11.7
- Bump @fluentui-react-native/framework to v0.8.5
- Bump @fluentui-react-native/icon to v0.13.10
- Bump @fluentui-react-native/interactive-hooks to v0.18.8
- Bump @fluentui-react-native/menu to v1.0.39
- Bump @fluentui-react-native/merge-props to v0.5.1
- Bump @fluentui-react-native/notification to v0.17.12
- Bump @fluentui-react-native/stack to v0.7.9
- Bump @fluentui-react-native/switch to v0.6.10
- Bump @fluentui-react-native/text to v0.15.1
- Bump @fluentui-react-native/theme to v0.7.3
- Bump @fluentui-react-native/theme-types to v0.19.2
- Bump @fluentui-react-native/themed-stylesheet to v1.4.1
- Bump @fluentui-react-native/theming-utils to v0.15.3
- Bump @fluentui-react-native/win32-theme to v0.21.3
- Bump @fluentui/react-native to v0.32.25

## 0.99.0

Tue, 27 Sep 2022 20:55:52 GMT

### Minor changes

- Added required RadioGroup to tester app (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.5.0

## 0.98.0

Tue, 27 Sep 2022 18:09:32 GMT

### Minor changes

- Added disabled RadioGroup to tester page (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.4.0

## 0.97.1

Mon, 26 Sep 2022 02:39:40 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.11
- Bump @fluentui-react-native/badge to v0.1.34
- Bump @fluentui-react-native/button to v0.25.1
- Bump @fluentui-react-native/dropdown to v0.4.2
- Bump @fluentui-react-native/experimental-button to v0.16.28
- Bump @fluentui-react-native/experimental-checkbox to v0.12.19
- Bump @fluentui-react-native/experimental-menu-button to v0.4.32
- Bump @fluentui-react-native/experimental-radio-group to v0.3.5
- Bump @fluentui-react-native/experimental-shadow to v0.2.21
- Bump @fluentui-react-native/experimental-tabs to v0.5.17
- Bump @fluentui-react-native/interactive-hooks to v0.18.7
- Bump @fluentui-react-native/menu to v1.0.38
- Bump @fluentui-react-native/notification to v0.17.11
- Bump @fluentui-react-native/switch to v0.6.9
- Bump @fluentui/react-native to v0.32.24

## 0.97.0

Fri, 23 Sep 2022 06:23:01 GMT

### Minor changes

- make fab collapsible, fix fab bugs (email not defined)
- Bump @fluentui-react-native/button to v0.25.0
- Bump @fluentui-react-native/experimental-button to v0.16.27
- Bump @fluentui-react-native/experimental-menu-button to v0.4.31
- Bump @fluentui-react-native/menu to v1.0.37
- Bump @fluentui-react-native/notification to v0.17.10
- Bump @fluentui/react-native to v0.32.23

## 0.96.3

Thu, 22 Sep 2022 18:51:04 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.12.18
- Bump @fluentui/react-native to v0.32.22

## 0.96.2

Thu, 22 Sep 2022 00:31:25 GMT

### Patches

- Bump @fluentui-react-native/experimental-tabs to v0.5.16
- Bump @fluentui/react-native to v0.32.21

## 0.96.1

Wed, 21 Sep 2022 23:44:22 GMT

### Patches

- Bump @fluentui-react-native/experimental-expander to v0.4.5

## 0.96.0

Wed, 21 Sep 2022 21:00:40 GMT

### Minor changes

- Add new iOS token tests (adam.gleitman@gmail.com)
- Bump @fluentui-react-native/android-theme to v0.12.2
- Bump @fluentui-react-native/apple-theme to v0.15.0
- Bump @fluentui-react-native/avatar to v1.2.10
- Bump @fluentui-react-native/badge to v0.1.33
- Bump @fluentui-react-native/button to v0.24.26
- Bump @fluentui-react-native/default-theme to v0.15.2
- Bump @fluentui-react-native/dropdown to v0.4.1
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.4
- Bump @fluentui-react-native/experimental-avatar to v0.16.6
- Bump @fluentui-react-native/experimental-button to v0.16.26
- Bump @fluentui-react-native/experimental-checkbox to v0.12.17
- Bump @fluentui-react-native/experimental-expander to v0.4.4
- Bump @fluentui-react-native/experimental-menu-button to v0.4.30
- Bump @fluentui-react-native/experimental-radio-group to v0.3.4
- Bump @fluentui-react-native/experimental-shadow to v0.2.20
- Bump @fluentui-react-native/experimental-shimmer to v0.7.4
- Bump @fluentui-react-native/experimental-tabs to v0.5.15
- Bump @fluentui-react-native/experimental-text to v0.11.6
- Bump @fluentui-react-native/framework to v0.8.4
- Bump @fluentui-react-native/icon to v0.13.9
- Bump @fluentui-react-native/interactive-hooks to v0.18.6
- Bump @fluentui-react-native/menu to v1.0.36
- Bump @fluentui-react-native/notification to v0.17.9
- Bump @fluentui-react-native/stack to v0.7.8
- Bump @fluentui-react-native/switch to v0.6.8
- Bump @fluentui-react-native/text to v0.15.0
- Bump @fluentui-react-native/theme to v0.7.2
- Bump @fluentui-react-native/theme-types to v0.19.1
- Bump @fluentui-react-native/theming-utils to v0.15.2
- Bump @fluentui-react-native/win32-theme to v0.21.2
- Bump @fluentui/react-native to v0.32.20

## 0.95.6

Tue, 20 Sep 2022 23:28:25 GMT

### Patches

- Bumping FUA version (sophialee.0416@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.16.5
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.1

## 0.95.5

Tue, 20 Sep 2022 20:05:27 GMT

### Patches

- Add border width test (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.24.25
- Bump @fluentui-react-native/experimental-button to v0.16.25
- Bump @fluentui-react-native/experimental-menu-button to v0.4.29
- Bump @fluentui-react-native/experimental-shadow to v0.2.19
- Bump @fluentui-react-native/menu to v1.0.35
- Bump @fluentui-react-native/notification to v0.17.8
- Bump @fluentui/react-native to v0.32.19

## 0.95.4

Tue, 20 Sep 2022 16:58:04 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.6.7

## 0.95.3

Sat, 17 Sep 2022 00:44:31 GMT

### Patches

- Add new test case (ruaraki@microsoft.com)
- Bump @fluentui-react-native/dropdown to v0.4.0

## 0.95.2

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.1
- Bump @fluentui-react-native/apple-theme to v0.14.1
- Bump @fluentui-react-native/avatar to v1.2.9
- Bump @fluentui-react-native/badge to v0.1.32
- Bump @fluentui-react-native/button to v0.24.24
- Bump @fluentui-react-native/default-theme to v0.15.1
- Bump @fluentui-react-native/dropdown to v0.3.2
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.3
- Bump @fluentui-react-native/experimental-avatar to v0.16.4
- Bump @fluentui-react-native/experimental-button to v0.16.24
- Bump @fluentui-react-native/experimental-checkbox to v0.12.16
- Bump @fluentui-react-native/experimental-expander to v0.4.3
- Bump @fluentui-react-native/experimental-menu-button to v0.4.28
- Bump @fluentui-react-native/experimental-radio-group to v0.3.3
- Bump @fluentui-react-native/experimental-shadow to v0.2.18
- Bump @fluentui-react-native/experimental-shimmer to v0.7.3
- Bump @fluentui-react-native/experimental-tabs to v0.5.14
- Bump @fluentui-react-native/experimental-text to v0.11.5
- Bump @fluentui-react-native/framework to v0.8.3
- Bump @fluentui-react-native/icon to v0.13.8
- Bump @fluentui-react-native/interactive-hooks to v0.18.5
- Bump @fluentui-react-native/menu to v1.0.34
- Bump @fluentui-react-native/notification to v0.17.7
- Bump @fluentui-react-native/stack to v0.7.7
- Bump @fluentui-react-native/switch to v0.6.6
- Bump @fluentui-react-native/text to v0.14.4
- Bump @fluentui-react-native/theme to v0.7.1
- Bump @fluentui-react-native/theme-types to v0.19.0
- Bump @fluentui-react-native/theming-utils to v0.15.1
- Bump @fluentui-react-native/win32-theme to v0.21.1
- Bump @fluentui/react-native to v0.32.18

## 0.95.1

Wed, 14 Sep 2022 23:07:41 GMT

### Patches

- Update RN Win32 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.8
- Bump @fluentui-react-native/badge to v0.1.31
- Bump @fluentui-react-native/button to v0.24.23
- Bump @fluentui-react-native/dropdown to v0.3.1
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.2
- Bump @fluentui-react-native/experimental-avatar to v0.16.3
- Bump @fluentui-react-native/experimental-button to v0.16.23
- Bump @fluentui-react-native/experimental-checkbox to v0.12.15
- Bump @fluentui-react-native/experimental-expander to v0.4.2
- Bump @fluentui-react-native/experimental-menu-button to v0.4.27
- Bump @fluentui-react-native/experimental-radio-group to v0.3.2
- Bump @fluentui-react-native/experimental-shadow to v0.2.17
- Bump @fluentui-react-native/experimental-shimmer to v0.7.2
- Bump @fluentui-react-native/experimental-tabs to v0.5.13
- Bump @fluentui-react-native/experimental-text to v0.11.4
- Bump @fluentui-react-native/framework to v0.8.2
- Bump @fluentui-react-native/icon to v0.13.7
- Bump @fluentui-react-native/interactive-hooks to v0.18.4
- Bump @fluentui-react-native/menu to v1.0.33
- Bump @fluentui-react-native/notification to v0.17.6
- Bump @fluentui-react-native/stack to v0.7.6
- Bump @fluentui-react-native/switch to v0.6.5
- Bump @fluentui-react-native/text to v0.14.3
- Bump @fluentui/react-native to v0.32.17

## 0.95.0

Wed, 14 Sep 2022 19:40:18 GMT

### Minor changes

- Adding Appium driver dependencies (safreibe@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.12.14
- Bump @fluentui-react-native/experimental-radio-group to v0.3.1
- Bump @fluentui/react-native to v0.32.16

## 0.94.0

Mon, 12 Sep 2022 21:48:46 GMT

### Minor changes

- Added new Radio component to test. (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.3.0

## 0.93.5

Mon, 12 Sep 2022 18:52:11 GMT

### Patches

- Bump @fluentui-react-native/button to v0.24.22
- Bump @fluentui-react-native/experimental-button to v0.16.22
- Bump @fluentui-react-native/experimental-menu-button to v0.4.26
- Bump @fluentui-react-native/experimental-shadow to v0.2.16
- Bump @fluentui-react-native/menu to v1.0.32
- Bump @fluentui-react-native/notification to v0.17.5
- Bump @fluentui/react-native to v0.32.15

## 0.93.4

Fri, 09 Sep 2022 23:54:15 GMT

### Patches

- Bump @fluentui-react-native/button to v0.24.21
- Bump @fluentui-react-native/experimental-button to v0.16.21
- Bump @fluentui-react-native/experimental-menu-button to v0.4.25
- Bump @fluentui-react-native/experimental-shadow to v0.2.15
- Bump @fluentui-react-native/menu to v1.0.31
- Bump @fluentui-react-native/notification to v0.17.4
- Bump @fluentui/react-native to v0.32.14

## 0.93.3

Fri, 09 Sep 2022 21:53:29 GMT

### Patches

- (macOS) Fix bug when FocusZone wraps a ScrollView (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.4.24
- Bump @fluentui-react-native/experimental-tabs to v0.5.12
- Bump @fluentui-react-native/experimental-radio-group to v0.2.4
- Bump @fluentui/react-native to v0.32.13

## 0.93.2

Fri, 09 Sep 2022 19:48:05 GMT

### Patches

- Bump @fluentui-react-native/dropdown to v0.3.0

## 0.93.1

Fri, 09 Sep 2022 01:08:39 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.0.30

## 0.93.0

Thu, 08 Sep 2022 23:05:17 GMT

### Minor changes

- "Adding iOS E2E Testing" (email not defined)

## 0.92.1

Thu, 08 Sep 2022 15:59:45 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.7

## 0.92.0

Wed, 07 Sep 2022 20:33:39 GMT

### Minor changes

- Pinning versions of WebDriverIO + Appium (safreibe@microsoft.com)
- Bump @fluentui-react-native/dropdown to v0.2.1

## 0.91.0

Tue, 06 Sep 2022 21:51:07 GMT

### Minor changes

- Add dropdown test page (ruaraki@microsoft.com)
- Updating from Sync E2E testing framework to Async (safreibe@microsoft.com)
- Bump @fluentui-react-native/dropdown to v0.2.0

## 0.90.11

Tue, 06 Sep 2022 18:22:03 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.2.6
- Bump @fluentui-react-native/badge to v0.1.30
- Bump @fluentui-react-native/button to v0.24.20
- Bump @fluentui-react-native/experimental-button to v0.16.20
- Bump @fluentui-react-native/experimental-checkbox to v0.12.13
- Bump @fluentui-react-native/experimental-menu-button to v0.4.23
- Bump @fluentui-react-native/experimental-tabs to v0.5.11
- Bump @fluentui-react-native/experimental-text to v0.11.3
- Bump @fluentui-react-native/experimental-radio-group to v0.2.3
- Bump @fluentui-react-native/icon to v0.13.6
- Bump @fluentui-react-native/interactive-hooks to v0.18.3
- Bump @fluentui-react-native/menu to v1.0.29
- Bump @fluentui-react-native/notification to v0.17.3
- Bump @fluentui-react-native/stack to v0.7.5
- Bump @fluentui-react-native/switch to v0.6.4
- Bump @fluentui-react-native/text to v0.14.2
- Bump @fluentui/react-native to v0.32.12

## 0.90.10

Tue, 06 Sep 2022 17:08:47 GMT

### Patches

- PR change (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.5
- Bump @fluentui-react-native/badge to v0.1.29

## 0.90.9

Thu, 01 Sep 2022 21:06:38 GMT

### Patches

- Upgrade WDIO to v7 (safreibe@microsoft.com)

## 0.90.8

Thu, 01 Sep 2022 17:00:15 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.14.0

## 0.90.7

Wed, 31 Aug 2022 12:11:39 GMT

### Patches

- Bump @fluentui-react-native/button to v0.24.19
- Bump @fluentui-react-native/experimental-button to v0.16.19
- Bump @fluentui-react-native/experimental-menu-button to v0.4.22
- Bump @fluentui-react-native/menu to v1.0.28
- Bump @fluentui-react-native/notification to v0.17.2
- Bump @fluentui/react-native to v0.32.11

## 0.90.6

Tue, 30 Aug 2022 18:36:15 GMT

### Patches

- Moved Badge to components folder. (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.4
- Bump @fluentui-react-native/badge to v0.1.28

## 0.90.5

Tue, 30 Aug 2022 08:26:56 GMT

### Patches

- Fixed customization (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.3
- Bump @fluentui-react-native/badge to v0.1.27

## 0.90.4

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.12.0
- Bump @fluentui-react-native/apple-theme to v0.13.3
- Bump @fluentui-react-native/avatar to v1.2.2
- Bump @fluentui-react-native/badge to v0.1.26
- Bump @fluentui-react-native/button to v0.24.18
- Bump @fluentui-react-native/default-theme to v0.15.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.1
- Bump @fluentui-react-native/experimental-avatar to v0.16.2
- Bump @fluentui-react-native/experimental-button to v0.16.18
- Bump @fluentui-react-native/experimental-checkbox to v0.12.12
- Bump @fluentui-react-native/experimental-expander to v0.4.1
- Bump @fluentui-react-native/experimental-menu-button to v0.4.21
- Bump @fluentui-react-native/experimental-shadow to v0.2.14
- Bump @fluentui-react-native/experimental-shimmer to v0.7.1
- Bump @fluentui-react-native/experimental-tabs to v0.5.10
- Bump @fluentui-react-native/experimental-text to v0.11.2
- Bump @fluentui-react-native/experimental-radio-group to v0.2.2
- Bump @fluentui-react-native/framework to v0.8.1
- Bump @fluentui-react-native/icon to v0.13.5
- Bump @fluentui-react-native/interactive-hooks to v0.18.2
- Bump @fluentui-react-native/menu to v1.0.27
- Bump @fluentui-react-native/notification to v0.17.1
- Bump @fluentui-react-native/stack to v0.7.4
- Bump @fluentui-react-native/switch to v0.6.3
- Bump @fluentui-react-native/text to v0.14.1
- Bump @fluentui-react-native/theming-utils to v0.15.0
- Bump @fluentui-react-native/win32-theme to v0.21.0
- Bump @fluentui/react-native to v0.32.10

## 0.90.3

Mon, 29 Aug 2022 22:11:28 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.12.11
- Bump @fluentui/react-native to v0.32.9

## 0.90.2

Mon, 29 Aug 2022 12:39:37 GMT

### Patches

- Fixed showing content for tiny and extraSmall badge (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.2.1
- Bump @fluentui-react-native/badge to v0.1.25

## 0.90.1

Sat, 27 Aug 2022 01:33:14 GMT

### Patches

- Tester style cleanup (ruaraki@microsoft.com)

## 0.90.0

Fri, 26 Aug 2022 22:09:56 GMT

### Minor changes

- add link to spec in FluentTester (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.17.0

## 0.89.0

Fri, 26 Aug 2022 19:52:23 GMT

### Minor changes

- fix issue where status definitions don't wrap (joannaquu@gmail.com)

## 0.88.0

Fri, 26 Aug 2022 18:15:17 GMT

### Minor changes

- update avatar hashing to match native avatar (joannaquu@gmail.com)
- Bump @fluentui-react-native/avatar to v1.2.0
- Bump @fluentui-react-native/badge to v0.1.24
- Bump @fluentui-react-native/button to v0.24.17
- Bump @fluentui-react-native/experimental-button to v0.16.17
- Bump @fluentui-react-native/experimental-menu-button to v0.4.20
- Bump @fluentui-react-native/experimental-shadow to v0.2.13
- Bump @fluentui-react-native/experimental-radio-group to v0.2.1
- Bump @fluentui-react-native/menu to v1.0.26
- Bump @fluentui-react-native/notification to v0.16.1
- Bump @fluentui-react-native/switch to v0.6.2
- Bump @fluentui/react-native to v0.32.8

### Patches

- Fixed PresenceBadge Tester page (vkozlova@microsoft.com)
- [Badge] Set relative position as the default one (vkozlova@microsoft.com)
- Added font-tokens, color as a prop. Had to rename it to badgeColor (the same reason as in Avatar). And added position as a prop (vkozlova@microsoft.com)

## 0.87.0

Fri, 19 Aug 2022 15:32:12 GMT

### Minor changes

- Added RadioGroup Experimental test page (gulnazsayed@microsoft.com)
- Bump @fluentui-react-native/experimental-radio-group to v0.2.0
- Bump @fluentui-react-native/switch to v0.6.1

### Patches

- Menu Picker for desktop is now using a FURN text element (nkhalil942@gmail.com)

## 0.86.2

Thu, 18 Aug 2022 18:41:33 GMT

### Patches

- Added more tests for Badge (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.40
- Bump @fluentui-react-native/badge to v0.1.23

## 0.86.1

Wed, 17 Aug 2022 20:36:34 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.16.0

## 0.86.0

Wed, 17 Aug 2022 18:45:52 GMT

### Minor changes

- Updated Switch onText/offText example (nkhalil942@gmail.com)
- Bump @fluentui-react-native/switch to v0.6.0

## 0.85.9

Wed, 17 Aug 2022 08:39:40 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.39
- Bump @fluentui-react-native/badge to v0.1.22

## 0.85.8

Tue, 16 Aug 2022 18:18:21 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.38
- Bump @fluentui-react-native/badge to v0.1.21

## 0.85.7

Mon, 15 Aug 2022 23:29:03 GMT

### Patches

- Bump @fluentui-react-native/button to v0.24.16
- Bump @fluentui-react-native/experimental-button to v0.16.16
- Bump @fluentui-react-native/experimental-menu-button to v0.4.19
- Bump @fluentui-react-native/experimental-shadow to v0.2.12
- Bump @fluentui-react-native/menu to v1.0.25
- Bump @fluentui-react-native/notification to v0.15.2
- Bump @fluentui/react-native to v0.32.7

## 0.85.6

Mon, 15 Aug 2022 22:12:03 GMT

### Patches

- Update platform status (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.24.15
- Bump @fluentui-react-native/experimental-button to v0.16.15
- Bump @fluentui-react-native/experimental-menu-button to v0.4.18
- Bump @fluentui-react-native/experimental-shadow to v0.2.11
- Bump @fluentui-react-native/menu to v1.0.24
- Bump @fluentui-react-native/notification to v0.15.1
- Bump @fluentui/react-native to v0.32.6

## 0.85.5

Mon, 15 Aug 2022 18:42:24 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.15.0

## 0.85.4

Fri, 12 Aug 2022 23:18:50 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.14.0

## 0.85.3

Fri, 12 Aug 2022 15:05:04 GMT

### Patches

- Added inner gap for the Avatar (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.37

## 0.85.2

Thu, 11 Aug 2022 22:49:12 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.5.0

## 0.85.1

Thu, 11 Aug 2022 11:02:07 GMT

### Patches

- Added dot to the CounterBadge (vkozlova@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.36
- Bump @fluentui-react-native/badge to v0.1.20

## 0.85.0

Wed, 10 Aug 2022 23:40:09 GMT

### Minor changes

- combine testPages (joannaquu@gmail.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.7.0

## 0.84.3

Wed, 10 Aug 2022 22:24:35 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.13.0

## 0.84.2

Wed, 10 Aug 2022 20:10:58 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.35

## 0.84.1

Wed, 10 Aug 2022 18:25:08 GMT

### Patches

- Bump @fluentui-react-native/switch to v0.4.1

## 0.84.0

Mon, 08 Aug 2022 21:40:41 GMT

### Minor changes

- Added Token Customization section for Switch (nkhalil942@gmail.com)
- Bump @fluentui-react-native/switch to v0.4.0

## 0.83.2

Mon, 08 Aug 2022 11:50:27 GMT

### Patches

- Added CounterBadge (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.34
- Bump @fluentui-react-native/badge to v0.1.19

## 0.83.1

Sun, 07 Aug 2022 20:38:13 GMT

### Patches

- undefined (sanajmi@microsoft.com)

## 0.83.0

Fri, 05 Aug 2022 23:22:37 GMT

### Minor changes

- add support for compact mode (joannaquu@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.33
- Bump @fluentui-react-native/badge to v0.1.18
- Bump @fluentui-react-native/button to v0.24.14
- Bump @fluentui-react-native/experimental-button to v0.16.14
- Bump @fluentui-react-native/experimental-checkbox to v0.12.10
- Bump @fluentui-react-native/experimental-menu-button to v0.4.17
- Bump @fluentui-react-native/experimental-tabs to v0.5.9
- Bump @fluentui-react-native/experimental-text to v0.11.1
- Bump @fluentui-react-native/icon to v0.13.4
- Bump @fluentui-react-native/interactive-hooks to v0.18.1
- Bump @fluentui-react-native/menu to v1.0.23
- Bump @fluentui-react-native/notification to v0.12.0
- Bump @fluentui-react-native/stack to v0.7.3
- Bump @fluentui-react-native/switch to v0.3.1
- Bump @fluentui-react-native/text to v0.14.0
- Bump @fluentui/react-native to v0.32.5

### Patches

- Update out of date documentation (sanajmi@microsoft.com)

## 0.82.14

Fri, 05 Aug 2022 20:00:03 GMT

### Patches

- update fua version (hyshin@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.16.1
- Bump @fluentui-react-native/experimental-native-date-picker to v0.6.1

## 0.82.13

Fri, 05 Aug 2022 18:02:32 GMT

### Patches

- BUILD_LIBRARY_FOR_DISTRIBUTION no clear benefit. remove. (hyshin@microsoft.com)
- Bump @fluentui/react-native to v0.32.4

## 0.82.12

Fri, 05 Aug 2022 07:16:25 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.4.16
- Bump @fluentui/react-native to v0.32.3

## 0.82.11

Fri, 05 Aug 2022 02:53:01 GMT

### Patches

- Added E2E tests for the Badge (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.32
- Bump @fluentui-react-native/badge to v0.1.17

## 0.82.10

Thu, 04 Aug 2022 19:24:58 GMT

### Patches

- Added Switch control for Win32 (nkhalil942@gmail.com)
- Bump @fluentui-react-native/switch to v0.3.0

## 0.82.9

Thu, 04 Aug 2022 11:02:42 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.31
- Bump @fluentui-react-native/badge to v0.1.16

## 0.82.8

Wed, 03 Aug 2022 19:25:34 GMT

### Patches

- Added Switch control for Win32 (nkhalil942@gmail.com)
- Bump @fluentui-react-native/switch to v0.2.0

## 0.82.7

Wed, 03 Aug 2022 11:09:58 GMT

### Patches

- Merge branch 'main' into badge-spec (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.30
- Bump @fluentui-react-native/badge to v0.1.15

## 0.82.6

Wed, 03 Aug 2022 07:45:46 GMT

### Patches

- Fix toggle test (ruaraki@microsoft.com)

## 0.82.5

Tue, 02 Aug 2022 22:19:18 GMT

### Patches

- Add test button for testing un-focusable button (nakambo@microsoft.com)
- Bump @fluentui-react-native/button to v0.24.13
- Bump @fluentui-react-native/experimental-button to v0.16.13
- Bump @fluentui-react-native/experimental-menu-button to v0.4.15
- Bump @fluentui-react-native/menu to v1.0.22
- Bump @fluentui-react-native/notification to v0.11.4
- Bump @fluentui/react-native to v0.32.2

## 0.82.4

Tue, 02 Aug 2022 20:08:43 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.29
- Bump @fluentui-react-native/button to v0.24.12
- Bump @fluentui-react-native/experimental-button to v0.16.12
- Bump @fluentui-react-native/experimental-checkbox to v0.12.9
- Bump @fluentui-react-native/experimental-menu-button to v0.4.14
- Bump @fluentui-react-native/menu to v1.0.21
- Bump @fluentui-react-native/notification to v0.11.3
- Bump @fluentui/react-native to v0.32.1

## 0.82.3

Mon, 01 Aug 2022 18:06:17 GMT

### Patches

- Added font/size tokens (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.28
- Bump @fluentui-react-native/badge to v0.1.14

## 0.82.2

Fri, 29 Jul 2022 22:47:07 GMT

### Patches

- Adding button to test buttons that also handle key presses (email not defined)
- Bump @fluentui-react-native/avatar to v1.1.27
- Bump @fluentui-react-native/badge to v0.1.13
- Bump @fluentui-react-native/button to v0.24.11
- Bump @fluentui-react-native/experimental-button to v0.16.11
- Bump @fluentui-react-native/experimental-checkbox to v0.12.8
- Bump @fluentui-react-native/experimental-menu-button to v0.4.13
- Bump @fluentui-react-native/experimental-tabs to v0.5.8
- Bump @fluentui-react-native/interactive-hooks to v0.18.0
- Bump @fluentui-react-native/menu to v1.0.20
- Bump @fluentui-react-native/notification to v0.11.2
- Bump @fluentui/react-native to v0.32.0

## 0.82.1

Fri, 29 Jul 2022 21:04:38 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.26
- Bump @fluentui-react-native/badge to v0.1.12
- Bump @fluentui-react-native/button to v0.24.10
- Bump @fluentui-react-native/experimental-button to v0.16.10
- Bump @fluentui-react-native/experimental-checkbox to v0.12.7
- Bump @fluentui-react-native/experimental-menu-button to v0.4.12
- Bump @fluentui-react-native/experimental-tabs to v0.5.7
- Bump @fluentui-react-native/experimental-text to v0.11.0
- Bump @fluentui-react-native/icon to v0.13.3
- Bump @fluentui-react-native/interactive-hooks to v0.17.5
- Bump @fluentui-react-native/menu to v1.0.19
- Bump @fluentui-react-native/notification to v0.11.1
- Bump @fluentui-react-native/stack to v0.7.2
- Bump @fluentui-react-native/text to v0.13.0
- Bump @fluentui/react-native to v0.31.12

## 0.82.0

Fri, 29 Jul 2022 18:26:04 GMT

### Minor changes

- add notification to android (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.11.0

## 0.81.2

Fri, 29 Jul 2022 02:14:20 GMT

### Patches

- Disable Flipper on iOS and macOS test apps (sanajmi@microsoft.com)

## 0.81.1

Thu, 28 Jul 2022 23:57:03 GMT

### Patches

- Add PlatformColor case (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.25
- Bump @fluentui-react-native/badge to v0.1.11
- Bump @fluentui-react-native/button to v0.24.9
- Bump @fluentui-react-native/experimental-button to v0.16.9
- Bump @fluentui-react-native/experimental-checkbox to v0.12.6
- Bump @fluentui-react-native/experimental-menu-button to v0.4.11
- Bump @fluentui-react-native/experimental-tabs to v0.5.6
- Bump @fluentui-react-native/icon to v0.13.2
- Bump @fluentui-react-native/interactive-hooks to v0.17.4
- Bump @fluentui-react-native/menu to v1.0.18
- Bump @fluentui-react-native/notification to v0.10.1
- Bump @fluentui-react-native/win32-theme to v0.20.1
- Bump @fluentui/react-native to v0.31.11

## 0.81.0

Thu, 28 Jul 2022 22:52:47 GMT

### Minor changes

- Add MacOS E2E Testing (safreibe@microsoft.com)

## 0.80.0

Thu, 28 Jul 2022 21:20:29 GMT

### Minor changes

- add initial animation to notification (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.10.0

## 0.79.7

Thu, 28 Jul 2022 16:25:20 GMT

### Patches

- Changed size tokens, added icon to the Tester for the Badge (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.24
- Bump @fluentui-react-native/badge to v0.1.10

## 0.79.6

Thu, 28 Jul 2022 08:03:43 GMT

### Patches

- Returned image prop to the Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.23

## 0.79.5

Wed, 27 Jul 2022 02:32:13 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.4.10
- Bump @fluentui/react-native to v0.31.10

## 0.79.4

Tue, 26 Jul 2022 19:30:23 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.22
- Bump @fluentui-react-native/badge to v0.1.9
- Bump @fluentui-react-native/button to v0.24.8
- Bump @fluentui-react-native/experimental-button to v0.16.8
- Bump @fluentui-react-native/experimental-checkbox to v0.12.5
- Bump @fluentui-react-native/experimental-menu-button to v0.4.9
- Bump @fluentui-react-native/experimental-tabs to v0.5.5
- Bump @fluentui-react-native/icon to v0.13.1
- Bump @fluentui-react-native/interactive-hooks to v0.17.3
- Bump @fluentui-react-native/menu to v1.0.17
- Bump @fluentui-react-native/notification to v0.9.2
- Bump @fluentui-react-native/stack to v0.7.1
- Bump @fluentui/react-native to v0.31.9

## 0.79.3

Tue, 26 Jul 2022 12:52:48 GMT

### Patches

- Added Badge colors (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.21
- Bump @fluentui-react-native/badge to v0.1.8

## 0.79.2

Tue, 26 Jul 2022 11:47:13 GMT

### Patches

- Changed Badge sizes according to Web (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.20
- Bump @fluentui-react-native/badge to v0.1.7

## 0.79.1

Tue, 26 Jul 2022 10:52:03 GMT

### Patches

- Fixed bug with size of font icon (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.19

## 0.79.0

Mon, 25 Jul 2022 21:27:20 GMT

### Minor changes

- Combine platform specific test apps (sanajmi@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.18
- Bump @fluentui-react-native/badge to v0.1.6
- Bump @fluentui-react-native/button to v0.24.7
- Bump @fluentui-react-native/experimental-button to v0.16.7
- Bump @fluentui-react-native/experimental-checkbox to v0.12.4
- Bump @fluentui-react-native/experimental-menu-button to v0.4.8
- Bump @fluentui-react-native/experimental-shadow to v0.2.10
- Bump @fluentui-react-native/experimental-tabs to v0.5.4
- Bump @fluentui-react-native/interactive-hooks to v0.17.2
- Bump @fluentui-react-native/menu to v1.0.16
- Bump @fluentui-react-native/notification to v0.9.1
- Bump @fluentui/react-native to v0.31.8

## 0.78.4

Mon, 25 Jul 2022 19:49:02 GMT

### Patches

- Add accessibilityLabels to all text inputs (ruaraki@microsoft.com)

## 0.78.3

Mon, 25 Jul 2022 18:59:03 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.9.0

## 0.78.2

Sun, 24 Jul 2022 01:24:23 GMT

### Patches

- remove flatlist usage (sanajmi@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.13.2
- Bump @fluentui-react-native/experimental-menu-button to v0.4.7
- Bump @fluentui/react-native to v0.31.7

## 0.78.1

Sat, 23 Jul 2022 00:28:48 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.17
- Bump @fluentui-react-native/badge to v0.1.5
- Bump @fluentui-react-native/button to v0.24.6
- Bump @fluentui-react-native/experimental-button to v0.16.6
- Bump @fluentui-react-native/experimental-checkbox to v0.12.3
- Bump @fluentui-react-native/experimental-menu-button to v0.4.6
- Bump @fluentui-react-native/experimental-tabs to v0.5.3
- Bump @fluentui-react-native/interactive-hooks to v0.17.1
- Bump @fluentui-react-native/menu to v1.0.15
- Bump @fluentui-react-native/notification to v0.8.1
- Bump @fluentui/react-native to v0.31.6

## 0.78.0

Wed, 20 Jul 2022 19:01:18 GMT

### Minor changes

- added dark mode support (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.8.0

## 0.77.1

Wed, 20 Jul 2022 17:46:19 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.16
- Bump @fluentui-react-native/badge to v0.1.4

## 0.77.0

Wed, 20 Jul 2022 16:24:28 GMT

### Minor changes

- MenuPicker can now have a custom key set (nkhalil942@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.15
- Bump @fluentui-react-native/badge to v0.1.3
- Bump @fluentui-react-native/button to v0.24.5
- Bump @fluentui-react-native/experimental-button to v0.16.5
- Bump @fluentui-react-native/experimental-menu-button to v0.4.5
- Bump @fluentui-react-native/experimental-shadow to v0.2.9
- Bump @fluentui-react-native/menu to v1.0.14
- Bump @fluentui-react-native/notification to v0.7.1
- Bump @fluentui/react-native to v0.31.5

### Patches

- Changed API of Badge according to latest Web component (v.kozova13@gmail.com)

## 0.76.0

Tue, 19 Jul 2022 18:10:02 GMT

### Minor changes

- updated notification button style (joannaquu@gmail.com)
- add support for onAccessibilityTap on Text (email not defined)
- Bump @fluentui-react-native/apple-theme to v0.13.1
- Bump @fluentui-react-native/avatar to v1.1.14
- Bump @fluentui-react-native/badge to v0.1.2
- Bump @fluentui-react-native/button to v0.24.4
- Bump @fluentui-react-native/experimental-button to v0.16.4
- Bump @fluentui-react-native/experimental-checkbox to v0.12.2
- Bump @fluentui-react-native/experimental-menu-button to v0.4.4
- Bump @fluentui-react-native/experimental-shadow to v0.2.8
- Bump @fluentui-react-native/experimental-tabs to v0.5.2
- Bump @fluentui-react-native/experimental-text to v0.10.2
- Bump @fluentui-react-native/menu to v1.0.13
- Bump @fluentui-react-native/notification to v0.7.0
- Bump @fluentui/react-native to v0.31.4

### Patches

- Fixed a11y test for the Avatar (v.kozova13@gmail.com)

## 0.75.3

Fri, 15 Jul 2022 01:22:54 GMT

### Patches

- Replace shadowDepth with shadowToken (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.24.3
- Bump @fluentui-react-native/experimental-button to v0.16.3
- Bump @fluentui-react-native/experimental-menu-button to v0.4.3
- Bump @fluentui-react-native/experimental-shadow to v0.2.7
- Bump @fluentui-react-native/menu to v1.0.12
- Bump @fluentui-react-native/notification to v0.6.7
- Bump @fluentui/react-native to v0.31.3

## 0.75.2

Fri, 15 Jul 2022 00:29:27 GMT

### Patches

- Add shadow to iOS FAB (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.24.2
- Bump @fluentui-react-native/experimental-button to v0.16.2
- Bump @fluentui-react-native/experimental-menu-button to v0.4.2
- Bump @fluentui-react-native/experimental-shadow to v0.2.6
- Bump @fluentui-react-native/menu to v1.0.11
- Bump @fluentui-react-native/notification to v0.6.6
- Bump @fluentui/react-native to v0.31.2

## 0.75.1

Thu, 14 Jul 2022 20:03:37 GMT

### Patches

- Revert "Add support for onAccessibilityTap on Text" (amchiu@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.13
- Bump @fluentui-react-native/badge to v0.1.1
- Bump @fluentui-react-native/button to v0.24.1
- Bump @fluentui-react-native/experimental-button to v0.16.1
- Bump @fluentui-react-native/experimental-checkbox to v0.12.1
- Bump @fluentui-react-native/experimental-menu-button to v0.4.1
- Bump @fluentui-react-native/experimental-tabs to v0.5.1
- Bump @fluentui-react-native/experimental-text to v0.10.1
- Bump @fluentui-react-native/menu to v1.0.10
- Bump @fluentui-react-native/notification to v0.6.5
- Bump @fluentui/react-native to v0.31.1

## 0.75.0

Thu, 14 Jul 2022 18:09:49 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.11.0
- Bump @fluentui-react-native/apple-theme to v0.13.0
- Bump @fluentui-react-native/avatar to v1.1.12
- Bump @fluentui-react-native/badge to v0.1.0
- Bump @fluentui-react-native/button to v0.24.0
- Bump @fluentui-react-native/default-theme to v0.14.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.6.0
- Bump @fluentui-react-native/experimental-avatar to v0.16.0
- Bump @fluentui-react-native/experimental-button to v0.16.0
- Bump @fluentui-react-native/experimental-checkbox to v0.12.0
- Bump @fluentui-react-native/experimental-drawer to v0.2.0
- Bump @fluentui-react-native/experimental-native-date-picker to v0.6.0
- Bump @fluentui-react-native/experimental-expander to v0.4.0
- Bump @fluentui-react-native/experimental-menu-button to v0.4.0
- Bump @fluentui-react-native/experimental-shadow to v0.2.5
- Bump @fluentui-react-native/experimental-shimmer to v0.7.0
- Bump @fluentui-react-native/experimental-tabs to v0.5.0
- Bump @fluentui-react-native/experimental-text to v0.10.0
- Bump @fluentui-react-native/framework to v0.8.0
- Bump @fluentui-react-native/icon to v0.13.0
- Bump @fluentui-react-native/interactive-hooks to v0.17.0
- Bump @fluentui-react-native/menu to v1.0.9
- Bump @fluentui-react-native/notification to v0.6.4
- Bump @fluentui-react-native/stack to v0.7.0
- Bump @fluentui-react-native/theme to v0.7.0
- Bump @fluentui-react-native/theme-types to v0.18.0
- Bump @fluentui-react-native/themed-stylesheet to v1.4.0
- Bump @fluentui-react-native/theming-utils to v0.14.0
- Bump @fluentui-react-native/win32-theme to v0.20.0
- Bump @fluentui/react-native to v0.31.0

## 0.74.0

Thu, 14 Jul 2022 17:13:16 GMT

### Minor changes

- add support for onAccessibilityTap on Text (email not defined)
- Bump @fluentui-react-native/avatar to v1.1.11
- Bump @fluentui-react-native/badge to v0.0.50
- Bump @fluentui-react-native/button to v0.23.2
- Bump @fluentui-react-native/experimental-button to v0.15.35
- Bump @fluentui-react-native/experimental-checkbox to v0.11.17
- Bump @fluentui-react-native/experimental-menu-button to v0.3.56
- Bump @fluentui-react-native/experimental-tabs to v0.4.55
- Bump @fluentui-react-native/experimental-text to v0.9.3
- Bump @fluentui-react-native/menu to v1.0.8
- Bump @fluentui-react-native/notification to v0.6.3
- Bump @fluentui/react-native to v0.30.10

## 0.73.2

Thu, 14 Jul 2022 16:13:45 GMT

### Patches

- Revert "Add shadows to iOS FAB (#1839)" (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.23.1
- Bump @fluentui-react-native/experimental-button to v0.15.34
- Bump @fluentui-react-native/experimental-menu-button to v0.3.55
- Bump @fluentui-react-native/experimental-shadow to v0.2.4
- Bump @fluentui-react-native/menu to v1.0.7
- Bump @fluentui-react-native/notification to v0.6.2
- Bump @fluentui/react-native to v0.30.9

## 0.73.1

Wed, 13 Jul 2022 23:23:59 GMT

### Patches

- Add shadow to FAB (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.23.0
- Bump @fluentui-react-native/experimental-button to v0.15.33
- Bump @fluentui-react-native/experimental-menu-button to v0.3.54
- Bump @fluentui-react-native/experimental-shadow to v0.2.3
- Bump @fluentui-react-native/menu to v1.0.6
- Bump @fluentui-react-native/notification to v0.6.1
- Bump @fluentui/react-native to v0.30.8

## 0.73.0

Tue, 12 Jul 2022 18:02:07 GMT

### Minor changes

- add optional icon (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.6.0

## 0.72.2

Tue, 12 Jul 2022 17:07:10 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.10
- Bump @fluentui-react-native/badge to v0.0.49

## 0.72.1

Tue, 12 Jul 2022 15:30:28 GMT

### Patches

- Bump @fluentui-react-native/menu to v1.0.5

## 0.72.0

Mon, 11 Jul 2022 18:16:56 GMT

### Minor changes

- add bar tests (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.5.0

## 0.71.4

Mon, 11 Jul 2022 15:40:06 GMT

### Patches

- Fixed tester with Toggle buttons (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.9

## 0.71.3

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.8
- Bump @fluentui-react-native/badge to v0.0.48
- Bump @fluentui-react-native/button to v0.22.31
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.31
- Bump @fluentui-react-native/experimental-avatar to v0.15.3
- Bump @fluentui-react-native/experimental-button to v0.15.32
- Bump @fluentui-react-native/experimental-checkbox to v0.11.16
- Bump @fluentui-react-native/experimental-drawer to v0.1.15
- Bump @fluentui-react-native/experimental-expander to v0.3.35
- Bump @fluentui-react-native/experimental-menu-button to v0.3.53
- Bump @fluentui-react-native/experimental-shadow to v0.2.2
- Bump @fluentui-react-native/experimental-shimmer to v0.6.35
- Bump @fluentui-react-native/experimental-tabs to v0.4.54
- Bump @fluentui-react-native/experimental-text to v0.9.2
- Bump @fluentui-react-native/framework to v0.7.32
- Bump @fluentui-react-native/icon to v0.12.3
- Bump @fluentui-react-native/interactive-hooks to v0.16.5
- Bump @fluentui-react-native/menu to v1.0.4
- Bump @fluentui-react-native/notification to v0.4.1
- Bump @fluentui-react-native/stack to v0.6.31
- Bump @fluentui/react-native to v0.30.7

## 0.71.2

Fri, 08 Jul 2022 18:26:51 GMT

### Patches

- Change shadowDepth type from '2' to 'shadow2' (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-shadow to v0.2.1

## 0.71.1

Fri, 08 Jul 2022 17:53:30 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.7
- Bump @fluentui-react-native/badge to v0.0.47

## 0.71.0

Thu, 07 Jul 2022 21:24:07 GMT

### Minor changes

- added letter spacing (joannaquu@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.6
- Bump @fluentui-react-native/badge to v0.0.46
- Bump @fluentui-react-native/button to v0.22.30
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.30
- Bump @fluentui-react-native/experimental-avatar to v0.15.2
- Bump @fluentui-react-native/experimental-button to v0.15.31
- Bump @fluentui-react-native/experimental-checkbox to v0.11.15
- Bump @fluentui-react-native/experimental-drawer to v0.1.14
- Bump @fluentui-react-native/experimental-expander to v0.3.34
- Bump @fluentui-react-native/experimental-menu-button to v0.3.52
- Bump @fluentui-react-native/experimental-shimmer to v0.6.34
- Bump @fluentui-react-native/experimental-tabs to v0.4.53
- Bump @fluentui-react-native/experimental-text to v0.9.1
- Bump @fluentui-react-native/framework to v0.7.31
- Bump @fluentui-react-native/icon to v0.12.2
- Bump @fluentui-react-native/interactive-hooks to v0.16.4
- Bump @fluentui-react-native/menu to v1.0.3
- Bump @fluentui-react-native/notification to v0.4.0
- Bump @fluentui-react-native/stack to v0.6.30
- Bump @fluentui/react-native to v0.30.6

## 0.70.2

Thu, 07 Jul 2022 17:57:30 GMT

### Patches

- Revert "Fire warning that ContextualMenu is deprecated on win32 (#1804)" (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.51
- Bump @fluentui/react-native to v0.30.5

## 0.70.1

Thu, 07 Jul 2022 12:16:12 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.5
- Bump @fluentui-react-native/badge to v0.0.45

## 0.70.0

Tue, 05 Jul 2022 20:47:13 GMT

### Minor changes

- add bar tests (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.3.0

## 0.69.7

Wed, 29 Jun 2022 21:55:35 GMT

### Patches

- Bump @fluentui-react-native/notification to v0.2.0

## 0.69.6

Wed, 29 Jun 2022 21:06:49 GMT

### Patches

- replaced deprecated RN picker controls for a community control for iOS/Android and MenuPicker for Win32/MacOS (nkhalil942@gmail.com)
- Bump @fluentui-react-native/menu to v1.0.2

## 0.69.5

Wed, 29 Jun 2022 17:36:04 GMT

### Patches

- Add warning that ContextualMenu is deprecated if loaded on win32. (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.50
- Bump @fluentui/react-native to v0.30.4

## 0.69.4

Tue, 28 Jun 2022 22:01:06 GMT

### Patches

- Update package.json version (ruaraki@microsoft.com)
- Bump @fluentui-react-native/avatar to v1.1.4
- Bump @fluentui-react-native/menu to v1.0.1

## 0.69.3

Tue, 28 Jun 2022 18:04:00 GMT

### Patches

- Modify a test (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.16.1

## 0.69.2

Tue, 28 Jun 2022 16:48:37 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.3
- Bump @fluentui-react-native/win32-theme to v0.19.2

## 0.69.1

Tue, 28 Jun 2022 08:52:48 GMT

### Patches

- Fixed busy icon, added HC icons and fixed Tester (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.2
- Bump @fluentui-react-native/badge to v0.0.44

## 0.69.0

Tue, 28 Jun 2022 00:53:43 GMT

### Minor changes

- New component made with the new component generator (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-shadow to v0.2.0

## 0.68.6

Mon, 27 Jun 2022 16:56:31 GMT

### Patches

- Bump @fluentui-react-native/avatar to v1.1.1

## 0.68.5

Mon, 27 Jun 2022 15:59:57 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.16.0

## 0.68.4

Fri, 24 Jun 2022 23:12:59 GMT

### Patches

- Add Customize test for (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.15.7

## 0.68.3

Fri, 24 Jun 2022 22:38:56 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.15.6

## 0.68.2

Fri, 24 Jun 2022 18:52:57 GMT

### Patches

- Bump @fluentui-react-native/win32-theme to v0.19.1

## 0.68.1

Thu, 23 Jun 2022 22:10:22 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.15.5

## 0.68.0

Thu, 23 Jun 2022 16:08:07 GMT

### Minor changes

- Add ability to set custom reference start/end dates (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-avatar to v0.15.1
- Bump @fluentui-react-native/experimental-native-date-picker to v0.5.0

## 0.67.0

Tue, 21 Jun 2022 23:39:02 GMT

### Minor changes

- added notification component (joannaquu@gmail.com)
- Bump @fluentui-react-native/notification to v0.1.0

## 0.66.1

Tue, 21 Jun 2022 21:43:45 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.15.4

## 0.66.0

Tue, 21 Jun 2022 21:07:14 GMT

### Minor changes

- Renamed Avatar to NativeAvatar, JSAvatar to Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/avatar to v1.1.0
- Bump @fluentui-react-native/experimental-avatar to v0.15.0

## 0.65.5

Tue, 21 Jun 2022 20:05:26 GMT

### Patches

- Bump @fluentui-react-native/experimental-avatar to v0.14.45

## 0.65.4

Tue, 21 Jun 2022 18:57:19 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.15.3

## 0.65.3

Fri, 17 Jun 2022 20:00:18 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.15.2

## 0.65.2

Fri, 17 Jun 2022 00:27:10 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.15.1

## 0.65.1

Thu, 16 Jun 2022 20:44:45 GMT

### Patches

- Fix MenuItemCheckbox/Radio (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.15.0

## 0.65.0

Thu, 16 Jun 2022 19:11:01 GMT

### Minor changes

- Added styled toasts (joannaquu@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.44

### Patches

- Added ring configuration (v.kozova13@gmail.com)

## 0.64.13

Thu, 16 Jun 2022 17:09:28 GMT

### Patches

- Bump @fluentui-react-native/experimental-avatar to v0.14.43
- Bump @fluentui-react-native/experimental-checkbox to v0.11.14
- Bump @fluentui-react-native/experimental-native-date-picker to v0.4.4
- Bump @fluentui-react-native/experimental-menu-button to v0.3.49
- Bump @fluentui-react-native/experimental-tabs to v0.4.52
- Bump @fluentui-react-native/menu to v0.14.8
- Bump @fluentui/react-native to v0.30.3

## 0.64.12

Thu, 16 Jun 2022 09:39:38 GMT

### Patches

- Updated presenceBadge icons according to Web (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.43
- Bump @fluentui-react-native/experimental-avatar to v0.14.42

## 0.64.11

Wed, 15 Jun 2022 18:26:37 GMT

### Patches

- Bump @fluentui-react-native/button to v0.22.29
- Bump @fluentui-react-native/experimental-button to v0.15.30
- Bump @fluentui-react-native/experimental-checkbox to v0.11.13
- Bump @fluentui-react-native/experimental-menu-button to v0.3.48
- Bump @fluentui-react-native/menu to v0.14.7
- Bump @fluentui/react-native to v0.30.2

## 0.64.10

Wed, 15 Jun 2022 07:59:57 GMT

### Patches

- Added a new example to Tester (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.42
- Bump @fluentui-react-native/experimental-avatar to v0.14.41

## 0.64.9

Wed, 15 Jun 2022 06:58:18 GMT

### Patches

- Added E2E Accessibility tests (v.kozova13@gmail.com)

## 0.64.8

Wed, 15 Jun 2022 00:46:04 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.47
- Bump @fluentui-react-native/menu to v0.14.6
- Bump @fluentui/react-native to v0.30.1

## 0.64.7

Tue, 14 Jun 2022 21:35:30 GMT

### Patches

- Bump @fluentui/react-native to v0.30.0

## 0.64.6

Tue, 14 Jun 2022 00:55:29 GMT

### Patches

- Fix some title typos (ruaraki@microsoft.com)

## 0.64.5

Mon, 13 Jun 2022 23:58:18 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.41
- Bump @fluentui-react-native/button to v0.22.28
- Bump @fluentui-react-native/experimental-avatar to v0.14.40
- Bump @fluentui-react-native/experimental-button to v0.15.29
- Bump @fluentui-react-native/experimental-checkbox to v0.11.12
- Bump @fluentui-react-native/experimental-menu-button to v0.3.46
- Bump @fluentui-react-native/experimental-tabs to v0.4.51
- Bump @fluentui-react-native/interactive-hooks to v0.16.3
- Bump @fluentui-react-native/menu to v0.14.5
- Bump @fluentui/react-native to v0.29.15

## 0.64.4

Mon, 13 Jun 2022 23:05:44 GMT

### Patches

- Fix selection not persisting between menu sessions, and API type (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.14.4

## 0.64.3

Mon, 13 Jun 2022 21:38:26 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.14.3

## 0.64.2

Wed, 08 Jun 2022 21:52:34 GMT

### Patches

- Added missing colors from PersonaCoin, exposed colors as props (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.39

## 0.64.1

Tue, 07 Jun 2022 22:59:24 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.11.11
- Bump @fluentui/react-native to v0.29.14

## 0.64.0

Tue, 07 Jun 2022 16:56:26 GMT

### Minor changes

- Add e2e tests (ruaraki@microsoft.com)

## 0.63.6

Mon, 06 Jun 2022 20:30:26 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.14.2

## 0.63.5

Mon, 06 Jun 2022 19:20:10 GMT

### Patches

- Fixed accessibility bug (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.40
- Bump @fluentui-react-native/button to v0.22.27
- Bump @fluentui-react-native/experimental-avatar to v0.14.38
- Bump @fluentui-react-native/experimental-button to v0.15.28
- Bump @fluentui-react-native/experimental-checkbox to v0.11.10
- Bump @fluentui-react-native/experimental-menu-button to v0.3.45
- Bump @fluentui-react-native/experimental-tabs to v0.4.50
- Bump @fluentui-react-native/icon to v0.12.1
- Bump @fluentui-react-native/interactive-hooks to v0.16.2
- Bump @fluentui-react-native/menu to v0.14.1
- Bump @fluentui/react-native to v0.29.13

## 0.63.4

Mon, 06 Jun 2022 18:30:37 GMT

### Patches

- Added Avatar migration and added image prop (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.37
- Bump @fluentui-react-native/menu to v0.14.0

## 0.63.3

Mon, 06 Jun 2022 08:34:26 GMT

### Patches

- Fixed SVG icon size and color for the Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.36

## 0.63.2

Fri, 03 Jun 2022 21:01:53 GMT

### Patches

- Add a test for infinite submenus (sanajmi@microsoft.com)

## 0.63.1

Fri, 03 Jun 2022 19:33:31 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.13.1

## 0.63.0

Fri, 03 Jun 2022 10:09:31 GMT

### Minor changes

- Initial empty test page for shadows (78454019+lyzhan7@users.noreply.github.com)

### Patches

- Added E2E tests for the Avatar (v.kozova13@gmail.com)

## 0.62.7

Fri, 03 Jun 2022 02:18:28 GMT

### Patches

- Bump @fluentui-react-native/experimental-expander to v0.3.33

## 0.62.6

Thu, 02 Jun 2022 09:23:22 GMT

### Patches

- Added font customization, fixed neutral, colorful and brand colors (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.35

## 0.62.5

Wed, 01 Jun 2022 18:18:40 GMT

### Patches

- Create a normal example of a menu (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.13.0

## 0.62.4

Wed, 01 Jun 2022 00:08:47 GMT

### Patches

- Create a normal example of a menu (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.12.0

## 0.62.3

Tue, 31 May 2022 20:37:12 GMT

### Patches

- Bump @fluentui-react-native/experimental-expander to v0.3.32

## 0.62.2

Thu, 26 May 2022 21:22:22 GMT

### Patches

- Icon accesibility update (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.39
- Bump @fluentui-react-native/button to v0.22.26
- Bump @fluentui-react-native/experimental-avatar to v0.14.34
- Bump @fluentui-react-native/experimental-button to v0.15.27
- Bump @fluentui-react-native/experimental-checkbox to v0.11.9
- Bump @fluentui-react-native/experimental-menu-button to v0.3.44
- Bump @fluentui-react-native/experimental-tabs to v0.4.49
- Bump @fluentui-react-native/icon to v0.12.0
- Bump @fluentui-react-native/interactive-hooks to v0.16.1
- Bump @fluentui-react-native/menu to v0.11.1
- Bump @fluentui/react-native to v0.29.12

## 0.62.1

Thu, 26 May 2022 00:33:11 GMT

### Patches

- Proper submenu test (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.38
- Bump @fluentui-react-native/button to v0.22.25
- Bump @fluentui-react-native/experimental-avatar to v0.14.33
- Bump @fluentui-react-native/experimental-button to v0.15.26
- Bump @fluentui-react-native/experimental-checkbox to v0.11.8
- Bump @fluentui-react-native/experimental-menu-button to v0.3.43
- Bump @fluentui-react-native/experimental-tabs to v0.4.48
- Bump @fluentui-react-native/interactive-hooks to v0.16.0
- Bump @fluentui-react-native/menu to v0.11.0
- Bump @fluentui/react-native to v0.29.11

## 0.62.0

Wed, 25 May 2022 18:43:09 GMT

### Minor changes

- [object Object] (email not defined)
- Bump @fluentui-react-native/android-theme to v0.10.0
- Bump @fluentui-react-native/apple-theme to v0.12.3
- Bump @fluentui-react-native/badge to v0.0.37
- Bump @fluentui-react-native/button to v0.22.24
- Bump @fluentui-react-native/default-theme to v0.13.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.29
- Bump @fluentui-react-native/experimental-avatar to v0.14.32
- Bump @fluentui-react-native/experimental-button to v0.15.25
- Bump @fluentui-react-native/experimental-checkbox to v0.11.7
- Bump @fluentui-react-native/experimental-drawer to v0.1.13
- Bump @fluentui-react-native/experimental-native-date-picker to v0.4.3
- Bump @fluentui-react-native/experimental-expander to v0.3.31
- Bump @fluentui-react-native/experimental-menu-button to v0.3.42
- Bump @fluentui-react-native/experimental-shimmer to v0.6.33
- Bump @fluentui-react-native/experimental-tabs to v0.4.47
- Bump @fluentui-react-native/experimental-text to v0.9.0
- Bump @fluentui-react-native/framework to v0.7.30
- Bump @fluentui-react-native/icon to v0.11.25
- Bump @fluentui-react-native/interactive-hooks to v0.15.10
- Bump @fluentui-react-native/menu to v0.10.0
- Bump @fluentui-react-native/stack to v0.6.29
- Bump @fluentui-react-native/theme to v0.6.11
- Bump @fluentui-react-native/theme-types to v0.17.0
- Bump @fluentui-react-native/theming-utils to v0.13.0
- Bump @fluentui-react-native/win32-theme to v0.19.0
- Bump @fluentui/react-native to v0.29.10

### Patches

- Add MenuItemRadio test (ruaraki@microsoft.com)
- Add method to set default calendar configuration (78454019+lyzhan7@users.noreply.github.com)
- beachball sync (krsiler@microsoft.com)

## 0.61.10

Tue, 24 May 2022 00:36:43 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.9.3

## 0.61.9

Sat, 21 May 2022 17:39:28 GMT

### Patches

- Fixed size customization (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.31

## 0.61.8

Sat, 21 May 2022 16:18:06 GMT

### Patches

- fixed Tester activeAppearance props (v.kozova13@gmail.com)
- Bump @fluentui-react-native/apple-theme to v0.12.1
- Bump @fluentui-react-native/badge to v0.0.36
- Bump @fluentui-react-native/button to v0.22.23
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.27
- Bump @fluentui-react-native/experimental-avatar to v0.14.30
- Bump @fluentui-react-native/experimental-button to v0.15.24
- Bump @fluentui-react-native/experimental-checkbox to v0.11.6
- Bump @fluentui-react-native/experimental-drawer to v0.1.11
- Bump @fluentui-react-native/experimental-expander to v0.3.29
- Bump @fluentui-react-native/experimental-menu-button to v0.3.41
- Bump @fluentui-react-native/experimental-shimmer to v0.6.31
- Bump @fluentui-react-native/experimental-tabs to v0.4.46
- Bump @fluentui-react-native/experimental-text to v0.7.28
- Bump @fluentui-react-native/framework to v0.7.28
- Bump @fluentui-react-native/icon to v0.11.23
- Bump @fluentui-react-native/interactive-hooks to v0.15.8
- Bump @fluentui-react-native/menu to v0.9.2
- Bump @fluentui-react-native/stack to v0.6.28
- Bump @fluentui/react-native to v0.29.9

## 0.61.7

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.8.0
- Bump @fluentui-react-native/apple-theme to v0.12.0
- Bump @fluentui-react-native/badge to v0.0.35
- Bump @fluentui-react-native/button to v0.22.22
- Bump @fluentui-react-native/default-theme to v0.11.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.26
- Bump @fluentui-react-native/experimental-avatar to v0.14.29
- Bump @fluentui-react-native/experimental-button to v0.15.23
- Bump @fluentui-react-native/experimental-checkbox to v0.11.5
- Bump @fluentui-react-native/experimental-drawer to v0.1.10
- Bump @fluentui-react-native/experimental-expander to v0.3.28
- Bump @fluentui-react-native/experimental-menu-button to v0.3.40
- Bump @fluentui-react-native/experimental-shimmer to v0.6.30
- Bump @fluentui-react-native/experimental-tabs to v0.4.45
- Bump @fluentui-react-native/experimental-text to v0.7.27
- Bump @fluentui-react-native/framework to v0.7.27
- Bump @fluentui-react-native/icon to v0.11.22
- Bump @fluentui-react-native/interactive-hooks to v0.15.7
- Bump @fluentui-react-native/menu to v0.9.1
- Bump @fluentui-react-native/stack to v0.6.27
- Bump @fluentui-react-native/theme to v0.6.9
- Bump @fluentui-react-native/theme-types to v0.15.0
- Bump @fluentui-react-native/theming-utils to v0.11.0
- Bump @fluentui-react-native/win32-theme to v0.17.0
- Bump @fluentui/react-native to v0.29.8

## 0.61.6

Fri, 20 May 2022 19:53:48 GMT

### Patches

- Implement MenuDivider (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.9.0

## 0.61.5

Fri, 20 May 2022 18:23:41 GMT

### Patches

- Fix bug, add test (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.8.0

## 0.61.4

Thu, 19 May 2022 20:09:25 GMT

### Patches

- Added more icons to the Tester, added more options to customize, (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.34
- Bump @fluentui-react-native/experimental-avatar to v0.14.28

## 0.61.3

Tue, 17 May 2022 16:41:49 GMT

### Patches

- Added getInitials method and tests for that (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.27

## 0.61.2

Mon, 16 May 2022 17:35:49 GMT

### Patches

- Add standup code for hasCheckmarks (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.7.0

## 0.61.1

Fri, 13 May 2022 18:55:00 GMT

### Patches

- Bump @fluentui/react-native to v0.29.7

## 0.61.0

Wed, 11 May 2022 22:26:25 GMT

### Minor changes

- Dismiss and openOnHover (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.6.0

## 0.60.1

Wed, 11 May 2022 19:33:59 GMT

### Patches

- Bump @fluentui-react-native/menu to v0.5.2

## 0.60.0

Tue, 10 May 2022 20:49:25 GMT

### Minor changes

- Add doNotTakeCapture example with a hover callout test page entry (patboyd@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.39
- Bump @fluentui-react-native/menu to v0.5.1
- Bump @fluentui/react-native to v0.29.6

## 0.59.40

Tue, 10 May 2022 18:33:23 GMT

### Patches

- Added font and color tokens (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.26

## 0.59.39

Tue, 10 May 2022 17:20:22 GMT

### Patches

- Changed badge appearance according to the spec, changed sizes to align with Web (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.25

## 0.59.38

Thu, 05 May 2022 19:08:12 GMT

### Patches

- Added Avatar to Windows platform (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.24

## 0.59.37

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Change components used in MenuTest (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.33
- Bump @fluentui-react-native/button to v0.22.21
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.25
- Bump @fluentui-react-native/experimental-avatar to v0.14.23
- Bump @fluentui-react-native/experimental-button to v0.15.22
- Bump @fluentui-react-native/experimental-checkbox to v0.11.4
- Bump @fluentui-react-native/experimental-drawer to v0.1.9
- Bump @fluentui-react-native/experimental-expander to v0.3.27
- Bump @fluentui-react-native/experimental-menu-button to v0.3.38
- Bump @fluentui-react-native/experimental-shimmer to v0.6.29
- Bump @fluentui-react-native/experimental-tabs to v0.4.44
- Bump @fluentui-react-native/experimental-text to v0.7.26
- Bump @fluentui-react-native/framework to v0.7.26
- Bump @fluentui-react-native/icon to v0.11.21
- Bump @fluentui-react-native/interactive-hooks to v0.15.6
- Bump @fluentui-react-native/menu to v0.5.0
- Bump @fluentui-react-native/stack to v0.6.26
- Bump @fluentui/react-native to v0.29.5

## 0.59.36

Wed, 04 May 2022 09:56:42 GMT

### Patches

- Changed colors for the Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.22

## 0.59.35

Mon, 02 May 2022 23:05:40 GMT

### Patches

- Use SvgUri instead of SvgCssUri (ruaraki@microsoft.com)

## 0.59.34

Mon, 02 May 2022 22:14:40 GMT

### Patches

- Implement submenu proto (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.21
- Bump @fluentui-react-native/menu to v0.4.0

## 0.59.33

Sat, 30 Apr 2022 06:33:42 GMT

### Patches

- Bump @fluentui-react-native/experimental-avatar to v0.14.20
- Bump @fluentui-react-native/experimental-native-date-picker to v0.4.2

## 0.59.32

Fri, 29 Apr 2022 21:54:17 GMT

### Patches

- Added sizes to the Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.32
- Bump @fluentui-react-native/experimental-avatar to v0.14.19

## 0.59.31

Fri, 29 Apr 2022 01:39:17 GMT

### Patches

- Use ButtonV1 in ContextualMenu (78454019+lyzhan7@users.noreply.github.com)

## 0.59.30

Thu, 28 Apr 2022 22:00:29 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.11.3
- Bump @fluentui/react-native to v0.29.4

## 0.59.29

Thu, 28 Apr 2022 20:16:39 GMT

### Patches

- Use ButtonV1 in FluentTester (78454019+lyzhan7@users.noreply.github.com)

## 0.59.28

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Revert "Add Text props and test new Variant types (#1615)" (sanajmi@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.7.2
- Bump @fluentui-react-native/apple-theme to v0.11.5
- Bump @fluentui-react-native/badge to v0.0.31
- Bump @fluentui-react-native/button to v0.22.20
- Bump @fluentui-react-native/default-theme to v0.10.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.24
- Bump @fluentui-react-native/experimental-avatar to v0.14.18
- Bump @fluentui-react-native/experimental-button to v0.15.21
- Bump @fluentui-react-native/experimental-checkbox to v0.11.2
- Bump @fluentui-react-native/experimental-drawer to v0.1.8
- Bump @fluentui-react-native/experimental-expander to v0.3.26
- Bump @fluentui-react-native/experimental-menu-button to v0.3.37
- Bump @fluentui-react-native/experimental-shimmer to v0.6.28
- Bump @fluentui-react-native/experimental-tabs to v0.4.43
- Bump @fluentui-react-native/experimental-text to v0.7.25
- Bump @fluentui-react-native/framework to v0.7.25
- Bump @fluentui-react-native/icon to v0.11.20
- Bump @fluentui-react-native/interactive-hooks to v0.15.5
- Bump @fluentui-react-native/menu to v0.3.2
- Bump @fluentui-react-native/stack to v0.6.25
- Bump @fluentui-react-native/theme to v0.6.8
- Bump @fluentui-react-native/theme-types to v0.14.3
- Bump @fluentui-react-native/theming-utils to v0.10.2
- Bump @fluentui-react-native/win32-theme to v0.16.4
- Bump @fluentui/react-native to v0.29.3

## 0.59.27

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- initial Text implementation (email not defined)
- Bump @fluentui-react-native/android-theme to v0.7.1
- Bump @fluentui-react-native/apple-theme to v0.11.4
- Bump @fluentui-react-native/badge to v0.0.30
- Bump @fluentui-react-native/button to v0.22.19
- Bump @fluentui-react-native/default-theme to v0.10.2
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.23
- Bump @fluentui-react-native/experimental-avatar to v0.14.17
- Bump @fluentui-react-native/experimental-button to v0.15.20
- Bump @fluentui-react-native/experimental-checkbox to v0.11.1
- Bump @fluentui-react-native/experimental-drawer to v0.1.7
- Bump @fluentui-react-native/experimental-expander to v0.3.25
- Bump @fluentui-react-native/experimental-menu-button to v0.3.36
- Bump @fluentui-react-native/experimental-shimmer to v0.6.27
- Bump @fluentui-react-native/experimental-tabs to v0.4.42
- Bump @fluentui-react-native/experimental-text to v0.7.24
- Bump @fluentui-react-native/framework to v0.7.24
- Bump @fluentui-react-native/icon to v0.11.19
- Bump @fluentui-react-native/interactive-hooks to v0.15.4
- Bump @fluentui-react-native/menu to v0.3.1
- Bump @fluentui-react-native/stack to v0.6.24
- Bump @fluentui-react-native/theme to v0.6.7
- Bump @fluentui-react-native/theme-types to v0.14.2
- Bump @fluentui-react-native/theming-utils to v0.10.1
- Bump @fluentui-react-native/win32-theme to v0.16.3
- Bump @fluentui/react-native to v0.29.2

## 0.59.26

Tue, 26 Apr 2022 20:45:13 GMT

### Patches

- Changed props according to the spec (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.29
- Bump @fluentui-react-native/experimental-avatar to v0.14.16

## 0.59.25

Tue, 26 Apr 2022 06:35:28 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.35
- Bump @fluentui/react-native to v0.29.1

## 0.59.24

Mon, 25 Apr 2022 18:31:09 GMT

### Patches

- Add Menu to MacOS test page (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.3.0

## 0.59.23

Mon, 25 Apr 2022 17:11:13 GMT

### Patches

- Bump @fluentui-react-native/experimental-button to v0.15.19
- Bump @fluentui-react-native/experimental-checkbox to v0.11.0
- Bump @fluentui-react-native/experimental-menu-button to v0.3.34
- Bump @fluentui/react-native to v0.29.0

## 0.59.22

Fri, 22 Apr 2022 22:51:25 GMT

### Patches

- Let's add a test page (ruaraki@microsoft.com)
- Bump @fluentui-react-native/menu to v0.2.0

## 0.59.21

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.11.3
- Bump @fluentui-react-native/badge to v0.0.28
- Bump @fluentui-react-native/button to v0.22.18
- Bump @fluentui-react-native/default-theme to v0.10.1
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.22
- Bump @fluentui-react-native/experimental-avatar to v0.14.15
- Bump @fluentui-react-native/experimental-button to v0.15.18
- Bump @fluentui-react-native/experimental-checkbox to v0.10.16
- Bump @fluentui-react-native/experimental-drawer to v0.1.6
- Bump @fluentui-react-native/experimental-expander to v0.3.24
- Bump @fluentui-react-native/experimental-menu-button to v0.3.33
- Bump @fluentui-react-native/experimental-shimmer to v0.6.26
- Bump @fluentui-react-native/experimental-tabs to v0.4.41
- Bump @fluentui-react-native/experimental-text to v0.7.23
- Bump @fluentui-react-native/framework to v0.7.23
- Bump @fluentui-react-native/icon to v0.11.18
- Bump @fluentui-react-native/interactive-hooks to v0.15.3
- Bump @fluentui-react-native/stack to v0.6.23
- Bump @fluentui-react-native/win32-theme to v0.16.2
- Bump @fluentui/react-native to v0.28.13

## 0.59.20

Wed, 20 Apr 2022 10:53:38 GMT

### Patches

- Replaced presence prop from PersonaCoin with the new PresenceBadge (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.27
- Bump @fluentui-react-native/experimental-avatar to v0.14.14

## 0.59.19

Tue, 19 Apr 2022 18:03:34 GMT

### Patches

- Fix some errors (ruaraki@microsoft.com)

## 0.59.18

Tue, 19 Apr 2022 16:54:55 GMT

### Patches

- Fix dependencies (ruaraki@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.11.2
- Bump @fluentui-react-native/badge to v0.0.26
- Bump @fluentui-react-native/button to v0.22.17
- Bump @fluentui-react-native/default-theme to v0.10.0
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.21
- Bump @fluentui-react-native/experimental-avatar to v0.14.13
- Bump @fluentui-react-native/experimental-button to v0.15.17
- Bump @fluentui-react-native/experimental-checkbox to v0.10.15
- Bump @fluentui-react-native/experimental-drawer to v0.1.5
- Bump @fluentui-react-native/experimental-expander to v0.3.23
- Bump @fluentui-react-native/experimental-menu-button to v0.3.32
- Bump @fluentui-react-native/experimental-shimmer to v0.6.25
- Bump @fluentui-react-native/experimental-tabs to v0.4.40
- Bump @fluentui-react-native/experimental-text to v0.7.22
- Bump @fluentui-react-native/framework to v0.7.22
- Bump @fluentui-react-native/icon to v0.11.17
- Bump @fluentui-react-native/interactive-hooks to v0.15.2
- Bump @fluentui-react-native/stack to v0.6.22
- Bump @fluentui-react-native/theming-utils to v0.10.0
- Bump @fluentui-react-native/win32-theme to v0.16.1
- Bump @fluentui/react-native to v0.28.12

## 0.59.17

Mon, 18 Apr 2022 17:51:06 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.25
- Bump @fluentui-react-native/button to v0.22.16
- Bump @fluentui-react-native/experimental-button to v0.15.16
- Bump @fluentui-react-native/experimental-checkbox to v0.10.14
- Bump @fluentui-react-native/experimental-menu-button to v0.3.31
- Bump @fluentui-react-native/experimental-tabs to v0.4.39
- Bump @fluentui-react-native/interactive-hooks to v0.15.1
- Bump @fluentui/react-native to v0.28.11

## 0.59.16

Thu, 14 Apr 2022 23:16:07 GMT

### Patches

- Fix asserting tests (ruaraki@microsoft.com)

## 0.59.15

Thu, 14 Apr 2022 20:25:15 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.11.1

## 0.59.14

Wed, 13 Apr 2022 23:44:28 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.24
- Bump @fluentui-react-native/button to v0.22.15
- Bump @fluentui-react-native/experimental-button to v0.15.15
- Bump @fluentui-react-native/experimental-checkbox to v0.10.13
- Bump @fluentui-react-native/experimental-menu-button to v0.3.30
- Bump @fluentui-react-native/experimental-tabs to v0.4.38
- Bump @fluentui-react-native/interactive-hooks to v0.15.0
- Bump @fluentui/react-native to v0.28.10

## 0.59.13

Wed, 13 Apr 2022 15:51:04 GMT

### Patches

- Add more checkbox tests (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.22.14
- Bump @fluentui-react-native/experimental-button to v0.15.14
- Bump @fluentui-react-native/experimental-checkbox to v0.10.12
- Bump @fluentui-react-native/experimental-menu-button to v0.3.29
- Bump @fluentui/react-native to v0.28.9

## 0.59.12

Tue, 12 Apr 2022 21:53:04 GMT

### Patches

- Scroll scrollView when Focus moves out of viewport (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.28
- Bump @fluentui-react-native/experimental-tabs to v0.4.37
- Bump @fluentui/react-native to v0.28.8

## 0.59.11

Tue, 12 Apr 2022 19:32:57 GMT

### Patches

- Bump @fluentui/react-native to v0.28.7

## 0.59.10

Tue, 12 Apr 2022 00:35:08 GMT

### Patches

- Add support for nested focus zones (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.27
- Bump @fluentui-react-native/experimental-tabs to v0.4.36
- Bump @fluentui/react-native to v0.28.6

## 0.59.9

Mon, 11 Apr 2022 19:26:38 GMT

### Patches

- Bump @fluentui-react-native/experimental-drawer to v0.1.4

## 0.59.8

Mon, 11 Apr 2022 17:07:32 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.10.11

## 0.59.7

Fri, 08 Apr 2022 18:53:12 GMT

### Patches

- Handle FocusZone edge cases (amchiu@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.26
- Bump @fluentui-react-native/experimental-tabs to v0.4.35
- Bump @fluentui/react-native to v0.28.5

## 0.59.6

Fri, 08 Apr 2022 17:13:26 GMT

### Patches

- Update MenuButton to use new V1 Button (email not defined)
- Bump @fluentui/react-native to v0.28.4

## 0.59.5

Thu, 07 Apr 2022 18:40:10 GMT

### Patches

- Finished component-generator (v.kozova13@gmail.com)

## 0.59.4

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.7.0
- Bump @fluentui-react-native/apple-theme to v0.11.0
- Bump @fluentui-react-native/badge to v0.0.23
- Bump @fluentui-react-native/button to v0.22.13
- Bump @fluentui-react-native/default-theme to v0.9.15
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.20
- Bump @fluentui-react-native/experimental-avatar to v0.14.12
- Bump @fluentui-react-native/experimental-button to v0.15.13
- Bump @fluentui-react-native/experimental-checkbox to v0.10.10
- Bump @fluentui-react-native/experimental-drawer to v0.1.3
- Bump @fluentui-react-native/experimental-expander to v0.3.22
- Bump @fluentui-react-native/experimental-menu-button to v0.3.25
- Bump @fluentui-react-native/experimental-shimmer to v0.6.24
- Bump @fluentui-react-native/experimental-tabs to v0.4.34
- Bump @fluentui-react-native/experimental-text to v0.7.21
- Bump @fluentui-react-native/framework to v0.7.21
- Bump @fluentui-react-native/icon to v0.11.16
- Bump @fluentui-react-native/interactive-hooks to v0.14.8
- Bump @fluentui-react-native/stack to v0.6.21
- Bump @fluentui-react-native/theming-utils to v0.9.4
- Bump @fluentui-react-native/win32-theme to v0.16.0
- Bump @fluentui/react-native to v0.28.3

## 0.59.3

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.6.0
- Bump @fluentui-react-native/apple-theme to v0.10.0
- Bump @fluentui-react-native/badge to v0.0.22
- Bump @fluentui-react-native/button to v0.22.12
- Bump @fluentui-react-native/default-theme to v0.9.14
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.19
- Bump @fluentui-react-native/experimental-avatar to v0.14.11
- Bump @fluentui-react-native/experimental-button to v0.15.12
- Bump @fluentui-react-native/experimental-checkbox to v0.10.9
- Bump @fluentui-react-native/experimental-drawer to v0.1.2
- Bump @fluentui-react-native/experimental-expander to v0.3.21
- Bump @fluentui-react-native/experimental-menu-button to v0.3.24
- Bump @fluentui-react-native/experimental-shimmer to v0.6.23
- Bump @fluentui-react-native/experimental-tabs to v0.4.33
- Bump @fluentui-react-native/experimental-text to v0.7.20
- Bump @fluentui-react-native/framework to v0.7.20
- Bump @fluentui-react-native/icon to v0.11.15
- Bump @fluentui-react-native/interactive-hooks to v0.14.7
- Bump @fluentui-react-native/stack to v0.6.20
- Bump @fluentui-react-native/theming-utils to v0.9.3
- Bump @fluentui-react-native/win32-theme to v0.15.0
- Bump @fluentui/react-native to v0.28.2

## 0.59.2

Mon, 04 Apr 2022 23:40:49 GMT

### Patches

- Factor duplicate code and remove dependencies on deprecated components (patboyd@microsoft.com)

## 0.59.1

Mon, 04 Apr 2022 18:41:35 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.9.15

## 0.59.0

Thu, 31 Mar 2022 21:43:56 GMT

### Minor changes

- Upgrade appium (ruaraki@microsoft.com)

## 0.58.16

Thu, 31 Mar 2022 07:27:47 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/android-theme to v0.5.6
- Bump @fluentui-react-native/apple-theme to v0.9.14
- Bump @fluentui-react-native/badge to v0.0.21
- Bump @fluentui-react-native/button to v0.22.11
- Bump @fluentui-react-native/default-theme to v0.9.13
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.18
- Bump @fluentui-react-native/experimental-avatar to v0.14.10
- Bump @fluentui-react-native/experimental-button to v0.15.11
- Bump @fluentui-react-native/experimental-checkbox to v0.10.8
- Bump @fluentui-react-native/experimental-drawer to v0.1.1
- Bump @fluentui-react-native/experimental-expander to v0.3.20
- Bump @fluentui-react-native/experimental-menu-button to v0.3.23
- Bump @fluentui-react-native/experimental-shimmer to v0.6.22
- Bump @fluentui-react-native/experimental-tabs to v0.4.32
- Bump @fluentui-react-native/experimental-text to v0.7.19
- Bump @fluentui-react-native/framework to v0.7.19
- Bump @fluentui-react-native/icon to v0.11.14
- Bump @fluentui-react-native/interactive-hooks to v0.14.6
- Bump @fluentui-react-native/stack to v0.6.19
- Bump @fluentui-react-native/theme to v0.6.6
- Bump @fluentui-react-native/theme-types to v0.14.1
- Bump @fluentui-react-native/themed-stylesheet to v1.3.3
- Bump @fluentui-react-native/theming-utils to v0.9.2
- Bump @fluentui-react-native/win32-theme to v0.14.15
- Bump @fluentui/react-native to v0.28.1

## 0.58.15

Wed, 30 Mar 2022 16:31:51 GMT

### Patches

- Switch tests to use core package for Button (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.28.0

## 0.58.14

Mon, 28 Mar 2022 15:02:37 GMT

### Patches

- temp fix e2e testing error for menuButton (email not defined)
- Bump @fluentui-react-native/badge to v0.0.20
- Bump @fluentui-react-native/button to v0.22.10
- Bump @fluentui-react-native/experimental-button to v0.15.10
- Bump @fluentui-react-native/experimental-checkbox to v0.10.7
- Bump @fluentui-react-native/experimental-drawer to v0.1.0
- Bump @fluentui-react-native/experimental-menu-button to v0.3.22
- Bump @fluentui-react-native/experimental-tabs to v0.4.31
- Bump @fluentui-react-native/interactive-hooks to v0.14.5
- Bump @fluentui/react-native to v0.27.44

## 0.58.13

Fri, 25 Mar 2022 20:06:21 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.10.6

## 0.58.12

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Update minimum rn svg version (ruaraki@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.9.13
- Bump @fluentui-react-native/badge to v0.0.19
- Bump @fluentui-react-native/button to v0.22.9
- Bump @fluentui-react-native/default-theme to v0.9.12
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.17
- Bump @fluentui-react-native/experimental-avatar to v0.14.9
- Bump @fluentui-react-native/experimental-button to v0.15.9
- Bump @fluentui-react-native/experimental-checkbox to v0.10.5
- Bump @fluentui-react-native/experimental-expander to v0.3.19
- Bump @fluentui-react-native/experimental-menu-button to v0.3.21
- Bump @fluentui-react-native/experimental-shimmer to v0.6.21
- Bump @fluentui-react-native/experimental-tabs to v0.4.30
- Bump @fluentui-react-native/experimental-text to v0.7.18
- Bump @fluentui-react-native/framework to v0.7.18
- Bump @fluentui-react-native/icon to v0.11.13
- Bump @fluentui-react-native/interactive-hooks to v0.14.4
- Bump @fluentui-react-native/stack to v0.6.18
- Bump @fluentui-react-native/theming-utils to v0.9.1
- Bump @fluentui-react-native/win32-theme to v0.14.14
- Bump @fluentui/react-native to v0.27.43

## 0.58.11

Mon, 21 Mar 2022 17:17:36 GMT

### Patches

- Bump @fluentui/react-native to v0.27.42

## 0.58.10

Mon, 21 Mar 2022 01:47:54 GMT

### Patches

- Add more menu items to ContextualMenuTest (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.20
- Bump @fluentui-react-native/experimental-tabs to v0.4.29
- Bump @fluentui/react-native to v0.27.41

## 0.58.9

Fri, 18 Mar 2022 07:19:17 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.19
- Bump @fluentui/react-native to v0.27.40

## 0.58.8

Wed, 16 Mar 2022 23:37:24 GMT

### Patches

- Bump @fluentui-react-native/experimental-expander to v0.3.18

## 0.58.7

Wed, 16 Mar 2022 16:43:32 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.10.4

## 0.58.6

Fri, 11 Mar 2022 00:34:53 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.18
- Bump @fluentui-react-native/experimental-tabs to v0.4.28
- Bump @fluentui/react-native to v0.27.39

## 0.58.5

Wed, 09 Mar 2022 01:43:50 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.9.12

## 0.58.4

Mon, 07 Mar 2022 19:15:33 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.18
- Bump @fluentui-react-native/button to v0.22.8
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.16
- Bump @fluentui-react-native/experimental-avatar to v0.14.8
- Bump @fluentui-react-native/experimental-button to v0.15.8
- Bump @fluentui-react-native/experimental-checkbox to v0.10.3
- Bump @fluentui-react-native/experimental-expander to v0.3.17
- Bump @fluentui-react-native/experimental-menu-button to v0.3.17
- Bump @fluentui-react-native/experimental-shimmer to v0.6.20
- Bump @fluentui-react-native/experimental-tabs to v0.4.27
- Bump @fluentui-react-native/experimental-text to v0.7.17
- Bump @fluentui-react-native/framework to v0.7.17
- Bump @fluentui-react-native/icon to v0.11.12
- Bump @fluentui-react-native/interactive-hooks to v0.14.3
- Bump @fluentui-react-native/stack to v0.6.17
- Bump @fluentui/react-native to v0.27.38

## 0.58.3

Fri, 04 Mar 2022 23:43:10 GMT

### Patches

- Bump @rnx-kit/eslint-plugin from 0.2.10 to 0.2.11 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.17
- Bump @fluentui-react-native/button to v0.22.7
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.15
- Bump @fluentui-react-native/experimental-avatar to v0.14.7
- Bump @fluentui-react-native/experimental-button to v0.15.7
- Bump @fluentui-react-native/experimental-checkbox to v0.10.2
- Bump @fluentui-react-native/experimental-expander to v0.3.16
- Bump @fluentui-react-native/experimental-menu-button to v0.3.16
- Bump @fluentui-react-native/experimental-shimmer to v0.6.19
- Bump @fluentui-react-native/experimental-tabs to v0.4.26
- Bump @fluentui-react-native/experimental-text to v0.7.16
- Bump @fluentui-react-native/framework to v0.7.16
- Bump @fluentui-react-native/icon to v0.11.11
- Bump @fluentui-react-native/interactive-hooks to v0.14.2
- Bump @fluentui-react-native/stack to v0.6.16
- Bump @fluentui/react-native to v0.27.37

## 0.58.2

Fri, 04 Mar 2022 21:17:46 GMT

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.10.1
- Bump @fluentui-react-native/win32-theme to v0.14.13

## 0.58.1

Thu, 03 Mar 2022 20:20:09 GMT

### Patches

- Add tests and fix bugs (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.5.5
- Bump @fluentui-react-native/apple-theme to v0.9.11
- Bump @fluentui-react-native/badge to v0.0.16
- Bump @fluentui-react-native/button to v0.22.6
- Bump @fluentui-react-native/default-theme to v0.9.11
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.14
- Bump @fluentui-react-native/experimental-avatar to v0.14.6
- Bump @fluentui-react-native/experimental-button to v0.15.6
- Bump @fluentui-react-native/experimental-checkbox to v0.10.0
- Bump @fluentui-react-native/experimental-expander to v0.3.15
- Bump @fluentui-react-native/experimental-menu-button to v0.3.15
- Bump @fluentui-react-native/experimental-shimmer to v0.6.18
- Bump @fluentui-react-native/experimental-tabs to v0.4.25
- Bump @fluentui-react-native/experimental-text to v0.7.15
- Bump @fluentui-react-native/framework to v0.7.15
- Bump @fluentui-react-native/icon to v0.11.10
- Bump @fluentui-react-native/interactive-hooks to v0.14.1
- Bump @fluentui-react-native/stack to v0.6.15
- Bump @fluentui-react-native/theme to v0.6.5
- Bump @fluentui-react-native/theme-types to v0.14.0
- Bump @fluentui-react-native/theming-utils to v0.9.0
- Bump @fluentui-react-native/win32-theme to v0.14.12
- Bump @fluentui/react-native to v0.27.36

## 0.58.0

Tue, 01 Mar 2022 20:18:31 GMT

### Minor changes

- Bump @fluentui-react-native/badge to v0.0.15
- Bump @fluentui-react-native/button to v0.22.5
- Bump @fluentui-react-native/experimental-button to v0.15.5
- Bump @fluentui-react-native/experimental-checkbox to v0.9.0
- Bump @fluentui-react-native/experimental-menu-button to v0.3.14
- Bump @fluentui-react-native/experimental-tabs to v0.4.24
- Bump @fluentui-react-native/interactive-hooks to v0.14.0
- Bump @fluentui/react-native to v0.27.35

### Patches

- Fix types (ruaraki@microsoft.com)

## 0.57.0

Tue, 01 Mar 2022 04:11:39 GMT

### Minor changes

- Add tests to codify testing requirements (safreibe@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.14
- Bump @fluentui-react-native/experimental-checkbox to v0.8.0
- Bump @fluentui-react-native/experimental-shimmer to v0.6.17

### Patches

- Change circular to shape prop (ruaraki@microsoft.com)
- Move a few components (ruaraki@microsoft.com)
- Fix ActivityIndicator customize test (sanajmi@microsoft.com)
- Add shimmer customization and prop examples to the test page and correct a build break (patboyd@microsoft.com)

## 0.56.1

Wed, 23 Feb 2022 22:41:19 GMT

### Patches

- Fix iconColor token being no-op (amchiu@microsoft.com)
- Add test (ruaraki@microsoft.com)
- Add functional tests (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.22.4
- Bump @fluentui-react-native/experimental-button to v0.15.4
- Bump @fluentui-react-native/experimental-checkbox to v0.7.0
- Bump @fluentui-react-native/experimental-menu-button to v0.3.13
- Bump @fluentui/react-native to v0.27.34

## 0.56.0

Fri, 18 Feb 2022 23:27:10 GMT

### Minor changes

- Fix ActivityIndicator test constants (safreibe@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.13
- Bump @fluentui-react-native/button to v0.22.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.13
- Bump @fluentui-react-native/experimental-avatar to v0.14.5
- Bump @fluentui-react-native/experimental-button to v0.15.3
- Bump @fluentui-react-native/experimental-checkbox to v0.6.9
- Bump @fluentui-react-native/experimental-expander to v0.3.14
- Bump @fluentui-react-native/experimental-menu-button to v0.3.12
- Bump @fluentui-react-native/experimental-shimmer to v0.6.16
- Bump @fluentui-react-native/experimental-tabs to v0.4.23
- Bump @fluentui-react-native/experimental-text to v0.7.14
- Bump @fluentui-react-native/framework to v0.7.14
- Bump @fluentui-react-native/icon to v0.11.9
- Bump @fluentui-react-native/interactive-hooks to v0.13.3
- Bump @fluentui-react-native/stack to v0.6.14
- Bump @fluentui/react-native to v0.27.33

## 0.55.2

Thu, 17 Feb 2022 02:13:07 GMT

### Patches

- Update svg-transformer version (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.12
- Bump @fluentui-react-native/button to v0.22.2
- Bump @fluentui-react-native/experimental-button to v0.15.2
- Bump @fluentui-react-native/experimental-checkbox to v0.6.8
- Bump @fluentui-react-native/experimental-menu-button to v0.3.11
- Bump @fluentui-react-native/experimental-tabs to v0.4.22
- Bump @fluentui-react-native/icon to v0.11.8
- Bump @fluentui-react-native/interactive-hooks to v0.13.2
- Bump @fluentui/react-native to v0.27.32

## 0.55.1

Thu, 17 Feb 2022 01:22:01 GMT

### Patches

- Update RNTA dependency (sanajmi@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.9.10
- Bump @fluentui-react-native/badge to v0.0.11
- Bump @fluentui-react-native/button to v0.22.1
- Bump @fluentui-react-native/default-theme to v0.9.10
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.12
- Bump @fluentui-react-native/experimental-avatar to v0.14.4
- Bump @fluentui-react-native/experimental-button to v0.15.1
- Bump @fluentui-react-native/experimental-checkbox to v0.6.7
- Bump @fluentui-react-native/experimental-expander to v0.3.13
- Bump @fluentui-react-native/experimental-menu-button to v0.3.10
- Bump @fluentui-react-native/experimental-shimmer to v0.6.15
- Bump @fluentui-react-native/experimental-tabs to v0.4.21
- Bump @fluentui-react-native/experimental-text to v0.7.13
- Bump @fluentui-react-native/framework to v0.7.13
- Bump @fluentui-react-native/icon to v0.11.7
- Bump @fluentui-react-native/interactive-hooks to v0.13.1
- Bump @fluentui-react-native/stack to v0.6.13
- Bump @fluentui-react-native/theming-utils to v0.8.10
- Bump @fluentui-react-native/win32-theme to v0.14.11
- Bump @fluentui/react-native to v0.27.31

## 0.55.0

Wed, 16 Feb 2022 21:58:21 GMT

### Minor changes

- Adding Experimental Button Functional E2E Tests (safreibe@microsoft.com)

## 0.54.0

Tue, 15 Feb 2022 22:48:31 GMT

### Minor changes

- Move experimental button tests to button test (ruaraki@microsoft.com)
- Changing location of assets (safreibe@microsoft.com)
- Bump @fluentui-react-native/button to v0.22.0
- Bump @fluentui-react-native/experimental-button to v0.15.0
- Bump @fluentui-react-native/experimental-menu-button to v0.3.9
- Bump @fluentui/react-native to v0.27.30

## 0.53.3

Mon, 14 Feb 2022 23:29:33 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.8
- Bump @fluentui/react-native to v0.27.29

## 0.53.2

Thu, 10 Feb 2022 17:13:16 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.7
- Bump @fluentui/react-native to v0.27.28

## 0.53.1

Wed, 09 Feb 2022 20:14:50 GMT

### Patches

- Fix test (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.10
- Bump @fluentui-react-native/button to v0.21.20
- Bump @fluentui-react-native/experimental-button to v0.14.0
- Bump @fluentui-react-native/experimental-checkbox to v0.6.6
- Bump @fluentui-react-native/experimental-menu-button to v0.3.6
- Bump @fluentui-react-native/experimental-tabs to v0.4.20
- Bump @fluentui-react-native/interactive-hooks to v0.13.0
- Bump @fluentui/react-native to v0.27.27

## 0.53.0

Mon, 07 Feb 2022 19:47:54 GMT

### Minor changes

- Adding assert checking to BasePage and integrating with all spec files (safreibe@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.3.5
- Bump @fluentui/react-native to v0.27.26

## 0.52.2

Fri, 04 Feb 2022 20:31:52 GMT

### Patches

- Implement some test improvements (ruaraki@microsoft.com)
- Make brands in HC not show in tester (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.13.1
- Bump @fluentui-react-native/experimental-menu-button to v0.3.4
- Bump @fluentui-react-native/experimental-tabs to v0.4.19
- Bump @fluentui/react-native to v0.27.25

## 0.52.1

Wed, 02 Feb 2022 22:09:55 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.9
- Bump @fluentui-react-native/experimental-button to v0.13.0
- Bump @fluentui-react-native/experimental-menu-button to v0.3.3

## 0.52.0

Wed, 02 Feb 2022 02:29:07 GMT

### Minor changes

- Adding additional E2E Functional tests (safreibe@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.9.9
- Bump @fluentui-react-native/badge to v0.0.8
- Bump @fluentui-react-native/button to v0.21.19
- Bump @fluentui-react-native/default-theme to v0.9.9
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.11
- Bump @fluentui-react-native/experimental-avatar to v0.14.3
- Bump @fluentui-react-native/experimental-button to v0.12.1
- Bump @fluentui-react-native/experimental-checkbox to v0.6.5
- Bump @fluentui-react-native/experimental-expander to v0.3.12
- Bump @fluentui-react-native/experimental-menu-button to v0.3.2
- Bump @fluentui-react-native/experimental-shimmer to v0.6.14
- Bump @fluentui-react-native/experimental-tabs to v0.4.18
- Bump @fluentui-react-native/experimental-text to v0.7.12
- Bump @fluentui-react-native/framework to v0.7.12
- Bump @fluentui-react-native/icon to v0.11.6
- Bump @fluentui-react-native/interactive-hooks to v0.12.2
- Bump @fluentui-react-native/stack to v0.6.12
- Bump @fluentui-react-native/theming-utils to v0.8.9
- Bump @fluentui-react-native/win32-theme to v0.14.10
- Bump @fluentui/react-native to v0.27.24

## 0.51.5

Fri, 28 Jan 2022 20:52:39 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.3.1
- Bump @fluentui/react-native to v0.27.23

## 0.51.4

Thu, 27 Jan 2022 10:39:35 GMT

### Patches

- Added Presence Badge (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.7

## 0.51.3

Wed, 26 Jan 2022 20:31:04 GMT

### Patches

- Let's add some tests (ruaraki@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.6
- Bump @fluentui-react-native/button to v0.21.18
- Bump @fluentui-react-native/experimental-button to v0.12.0
- Bump @fluentui-react-native/experimental-checkbox to v0.6.4
- Bump @fluentui-react-native/experimental-menu-button to v0.3.0
- Bump @fluentui-react-native/experimental-tabs to v0.4.17
- Bump @fluentui-react-native/interactive-hooks to v0.12.1
- Bump @fluentui/react-native to v0.27.22

## 0.51.2

Wed, 26 Jan 2022 17:02:27 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.5
- Bump @fluentui-react-native/button to v0.21.17
- Bump @fluentui-react-native/experimental-button to v0.11.21
- Bump @fluentui-react-native/experimental-checkbox to v0.6.3
- Bump @fluentui-react-native/experimental-menu-button to v0.2.25
- Bump @fluentui-react-native/experimental-tabs to v0.4.16
- Bump @fluentui-react-native/interactive-hooks to v0.12.0
- Bump @fluentui/react-native to v0.27.21

## 0.51.1

Tue, 25 Jan 2022 21:55:31 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.4
- Bump @fluentui-react-native/button to v0.21.16
- Bump @fluentui-react-native/experimental-button to v0.11.20
- Bump @fluentui-react-native/experimental-checkbox to v0.6.2
- Bump @fluentui-react-native/experimental-menu-button to v0.2.24
- Bump @fluentui-react-native/experimental-tabs to v0.4.15
- Bump @fluentui-react-native/interactive-hooks to v0.11.15
- Bump @fluentui/react-native to v0.27.20

## 0.51.0

Tue, 25 Jan 2022 16:48:23 GMT

### Minor changes

- Adding Text A11y Tests (safreibe@microsoft.com)
- Adding Button/Checkbox functional tests (safreibe@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.3
- Bump @fluentui-react-native/button to v0.21.15
- Bump @fluentui-react-native/experimental-button to v0.11.19
- Bump @fluentui-react-native/experimental-checkbox to v0.6.1
- Bump @fluentui-react-native/experimental-menu-button to v0.2.23
- Bump @fluentui-react-native/experimental-tabs to v0.4.14
- Bump @fluentui-react-native/interactive-hooks to v0.11.14
- Bump @fluentui/react-native to v0.27.19

## 0.50.28

Thu, 20 Jan 2022 21:05:25 GMT

### Patches

- Added Badge component. (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.2
- Bump @fluentui-react-native/experimental-button to v0.11.18
- Bump @fluentui-react-native/experimental-menu-button to v0.2.22

## 0.50.27

Thu, 20 Jan 2022 20:21:28 GMT

### Patches

- Bump @fluentui-react-native/experimental-shimmer to v0.6.13

## 0.50.26

Wed, 19 Jan 2022 00:57:04 GMT

### Patches

- Disable checkbox test in uwp (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.6.0

## 0.50.25

Tue, 18 Jan 2022 20:49:22 GMT

### Patches

- Bump @fluentui-react-native/experimental-button to v0.11.17
- Bump @fluentui-react-native/experimental-menu-button to v0.2.21

## 0.50.24

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.9.8
- Bump @fluentui-react-native/button to v0.21.14
- Bump @fluentui-react-native/default-theme to v0.9.8
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.10
- Bump @fluentui-react-native/experimental-avatar to v0.14.2
- Bump @fluentui-react-native/experimental-button to v0.11.16
- Bump @fluentui-react-native/experimental-checkbox to v0.5.2
- Bump @fluentui-react-native/experimental-expander to v0.3.11
- Bump @fluentui-react-native/experimental-menu-button to v0.2.20
- Bump @fluentui-react-native/experimental-shimmer to v0.6.12
- Bump @fluentui-react-native/experimental-tabs to v0.4.13
- Bump @fluentui-react-native/experimental-text to v0.7.11
- Bump @fluentui-react-native/framework to v0.7.11
- Bump @fluentui-react-native/icon to v0.11.5
- Bump @fluentui-react-native/interactive-hooks to v0.11.13
- Bump @fluentui-react-native/stack to v0.6.11
- Bump @fluentui-react-native/theming-utils to v0.8.8
- Bump @fluentui-react-native/win32-theme to v0.14.9
- Bump @fluentui/react-native to v0.27.18

## 0.50.23

Fri, 14 Jan 2022 01:00:03 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/android-theme to v0.5.4
- Bump @fluentui-react-native/apple-theme to v0.9.7
- Bump @fluentui-react-native/button to v0.21.13
- Bump @fluentui-react-native/default-theme to v0.9.7
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.9
- Bump @fluentui-react-native/experimental-avatar to v0.14.1
- Bump @fluentui-react-native/experimental-button to v0.11.15
- Bump @fluentui-react-native/experimental-checkbox to v0.5.1
- Bump @fluentui-react-native/experimental-expander to v0.3.10
- Bump @fluentui-react-native/experimental-menu-button to v0.2.19
- Bump @fluentui-react-native/experimental-shimmer to v0.6.11
- Bump @fluentui-react-native/experimental-tabs to v0.4.12
- Bump @fluentui-react-native/experimental-text to v0.7.10
- Bump @fluentui-react-native/framework to v0.7.10
- Bump @fluentui-react-native/icon to v0.11.4
- Bump @fluentui-react-native/interactive-hooks to v0.11.12
- Bump @fluentui-react-native/stack to v0.6.10
- Bump @fluentui-react-native/theme to v0.6.4
- Bump @fluentui-react-native/theme-types to v0.13.3
- Bump @fluentui-react-native/theming-utils to v0.8.7
- Bump @fluentui-react-native/win32-theme to v0.14.8
- Bump @fluentui/react-native to v0.27.17

## 0.50.22

Fri, 14 Jan 2022 00:10:21 GMT

### Patches

- Bump @fluentui-react-native/button to v0.21.12
- Bump @fluentui/react-native to v0.27.16

## 0.50.21

Tue, 11 Jan 2022 12:27:30 GMT

### Patches

- added active and activeAppearance props (vkozlova@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.14.0

## 0.50.20

Fri, 07 Jan 2022 23:38:55 GMT

### Patches

- Implement circular styling (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.5.0

## 0.50.19

Fri, 07 Jan 2022 21:27:06 GMT

### Patches

- Bump @fluentui-react-native/experimental-button to v0.11.14
- Bump @fluentui-react-native/experimental-menu-button to v0.2.18

## 0.50.18

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/android-theme to v0.5.3
- Bump @fluentui-react-native/apple-theme to v0.9.6
- Bump @fluentui-react-native/button to v0.21.11
- Bump @fluentui-react-native/default-theme to v0.9.6
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.8
- Bump @fluentui-react-native/experimental-avatar to v0.13.10
- Bump @fluentui-react-native/experimental-button to v0.11.13
- Bump @fluentui-react-native/experimental-checkbox to v0.4.11
- Bump @fluentui-react-native/experimental-expander to v0.3.9
- Bump @fluentui-react-native/experimental-menu-button to v0.2.17
- Bump @fluentui-react-native/experimental-shimmer to v0.6.10
- Bump @fluentui-react-native/experimental-tabs to v0.4.11
- Bump @fluentui-react-native/experimental-text to v0.7.9
- Bump @fluentui-react-native/framework to v0.7.9
- Bump @fluentui-react-native/icon to v0.11.3
- Bump @fluentui-react-native/interactive-hooks to v0.11.11
- Bump @fluentui-react-native/stack to v0.6.9
- Bump @fluentui-react-native/theme to v0.6.3
- Bump @fluentui-react-native/theme-types to v0.13.2
- Bump @fluentui-react-native/theming-utils to v0.8.6
- Bump @fluentui-react-native/win32-theme to v0.14.7
- Bump @fluentui/react-native to v0.27.15

## 0.50.17

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.9.5
- Bump @fluentui-react-native/button to v0.21.10
- Bump @fluentui-react-native/default-theme to v0.9.5
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.7
- Bump @fluentui-react-native/experimental-avatar to v0.13.9
- Bump @fluentui-react-native/experimental-button to v0.11.12
- Bump @fluentui-react-native/experimental-checkbox to v0.4.10
- Bump @fluentui-react-native/experimental-expander to v0.3.8
- Bump @fluentui-react-native/experimental-menu-button to v0.2.16
- Bump @fluentui-react-native/experimental-shimmer to v0.6.9
- Bump @fluentui-react-native/experimental-tabs to v0.4.10
- Bump @fluentui-react-native/experimental-text to v0.7.8
- Bump @fluentui-react-native/framework to v0.7.8
- Bump @fluentui-react-native/icon to v0.11.2
- Bump @fluentui-react-native/interactive-hooks to v0.11.10
- Bump @fluentui-react-native/stack to v0.6.8
- Bump @fluentui-react-native/theming-utils to v0.8.5
- Bump @fluentui-react-native/win32-theme to v0.14.6
- Bump @fluentui/react-native to v0.27.14

## 0.50.16

Wed, 05 Jan 2022 23:53:54 GMT

### Patches

- Fix tests (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.21.9
- Bump @fluentui-react-native/experimental-button to v0.11.11
- Bump @fluentui-react-native/experimental-checkbox to v0.4.9
- Bump @fluentui-react-native/experimental-menu-button to v0.2.15
- Bump @fluentui-react-native/experimental-tabs to v0.4.9
- Bump @fluentui-react-native/interactive-hooks to v0.11.9
- Bump @fluentui/react-native to v0.27.13

## 0.50.15

Wed, 05 Jan 2022 19:33:53 GMT

### Patches

- Bump @fluentui-react-native/win32-theme to v0.14.5

## 0.50.14

Tue, 04 Jan 2022 23:05:12 GMT

### Patches

- Bump @fluentui-react-native/experimental-button to v0.11.10
- Bump @fluentui-react-native/experimental-menu-button to v0.2.14

## 0.50.13

Thu, 23 Dec 2021 02:03:45 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.2.13
- Bump @fluentui/react-native to v0.27.12

## 0.50.12

Tue, 21 Dec 2021 22:47:33 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.2.12
- Bump @fluentui-react-native/experimental-shimmer to v0.6.8
- Bump @fluentui/react-native to v0.27.11

## 0.50.11

Tue, 21 Dec 2021 20:56:31 GMT

### Patches

- Remove content prop (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.21.8
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.6
- Bump @fluentui-react-native/experimental-avatar to v0.13.8
- Bump @fluentui-react-native/experimental-button to v0.11.9
- Bump @fluentui-react-native/experimental-checkbox to v0.4.8
- Bump @fluentui-react-native/experimental-expander to v0.3.7
- Bump @fluentui-react-native/experimental-menu-button to v0.2.11
- Bump @fluentui-react-native/experimental-shimmer to v0.6.7
- Bump @fluentui-react-native/experimental-tabs to v0.4.8
- Bump @fluentui-react-native/experimental-text to v0.7.7
- Bump @fluentui-react-native/framework to v0.7.7
- Bump @fluentui-react-native/icon to v0.11.1
- Bump @fluentui-react-native/interactive-hooks to v0.11.8
- Bump @fluentui-react-native/stack to v0.6.7
- Bump @fluentui/react-native to v0.27.10

## 0.50.10

Mon, 20 Dec 2021 22:56:01 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.5.2
- Bump @fluentui-react-native/apple-theme to v0.9.4
- Bump @fluentui-react-native/button to v0.21.7
- Bump @fluentui-react-native/default-theme to v0.9.4
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.5
- Bump @fluentui-react-native/experimental-avatar to v0.13.7
- Bump @fluentui-react-native/experimental-button to v0.11.8
- Bump @fluentui-react-native/experimental-checkbox to v0.4.7
- Bump @fluentui-react-native/experimental-native-date-picker to v0.4.1
- Bump @fluentui-react-native/experimental-expander to v0.3.6
- Bump @fluentui-react-native/experimental-menu-button to v0.2.10
- Bump @fluentui-react-native/experimental-shimmer to v0.6.6
- Bump @fluentui-react-native/experimental-tabs to v0.4.7
- Bump @fluentui-react-native/experimental-text to v0.7.6
- Bump @fluentui-react-native/framework to v0.7.6
- Bump @fluentui-react-native/icon to v0.11.0
- Bump @fluentui-react-native/interactive-hooks to v0.11.7
- Bump @fluentui-react-native/stack to v0.6.6
- Bump @fluentui-react-native/theme to v0.6.2
- Bump @fluentui-react-native/theme-types to v0.13.1
- Bump @fluentui-react-native/themed-stylesheet to v1.3.2
- Bump @fluentui-react-native/theming-utils to v0.8.4
- Bump @fluentui-react-native/win32-theme to v0.14.4
- Bump @fluentui/react-native to v0.27.9

## 0.50.9

Sun, 19 Dec 2021 05:07:36 GMT

### Patches

- Update rnx-kit packages. Turn typechecking and duplicate package detection failures off, as they reveal errors that already exist in the monorepo. (afoxman@microsoft.com)
- Bump @fluentui-react-native/button to v0.21.6
- Bump @fluentui-react-native/experimental-button to v0.11.7
- Bump @fluentui-react-native/experimental-checkbox to v0.4.6
- Bump @fluentui-react-native/experimental-menu-button to v0.2.9
- Bump @fluentui-react-native/experimental-tabs to v0.4.6
- Bump @fluentui-react-native/interactive-hooks to v0.11.6
- Bump @fluentui/react-native to v0.27.8

## 0.50.8

Sat, 18 Dec 2021 04:15:04 GMT

### Patches

- Update to TypeScript 4.5.4. (afoxman@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.5.1
- Bump @fluentui-react-native/apple-theme to v0.9.3
- Bump @fluentui-react-native/button to v0.21.5
- Bump @fluentui-react-native/default-theme to v0.9.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.4
- Bump @fluentui-react-native/experimental-avatar to v0.13.6
- Bump @fluentui-react-native/experimental-button to v0.11.6
- Bump @fluentui-react-native/experimental-checkbox to v0.4.5
- Bump @fluentui-react-native/experimental-expander to v0.3.5
- Bump @fluentui-react-native/experimental-menu-button to v0.2.8
- Bump @fluentui-react-native/experimental-shimmer to v0.6.5
- Bump @fluentui-react-native/experimental-tabs to v0.4.5
- Bump @fluentui-react-native/experimental-text to v0.7.5
- Bump @fluentui-react-native/framework to v0.7.5
- Bump @fluentui-react-native/icon to v0.10.4
- Bump @fluentui-react-native/interactive-hooks to v0.11.5
- Bump @fluentui-react-native/stack to v0.6.5
- Bump @fluentui-react-native/theme to v0.6.1
- Bump @fluentui-react-native/themed-stylesheet to v1.3.1
- Bump @fluentui-react-native/theming-utils to v0.8.3
- Bump @fluentui-react-native/win32-theme to v0.14.3
- Bump @fluentui/react-native to v0.27.7

## 0.50.7

Sat, 18 Dec 2021 01:46:05 GMT

### Patches

- Bump @fluentui-react-native/experimental-button to v0.11.5
- Bump @fluentui-react-native/experimental-menu-button to v0.2.7

## 0.50.6

Fri, 17 Dec 2021 22:42:38 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.2.6
- Bump @fluentui/react-native to v0.27.6

## 0.50.5

Fri, 17 Dec 2021 22:06:58 GMT

### Patches

- Revert "Remove content prop (#1257)" (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.21.4
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.3
- Bump @fluentui-react-native/experimental-avatar to v0.13.5
- Bump @fluentui-react-native/experimental-button to v0.11.4
- Bump @fluentui-react-native/experimental-checkbox to v0.4.4
- Bump @fluentui-react-native/experimental-expander to v0.3.4
- Bump @fluentui-react-native/experimental-menu-button to v0.2.5
- Bump @fluentui-react-native/experimental-shimmer to v0.6.4
- Bump @fluentui-react-native/experimental-tabs to v0.4.4
- Bump @fluentui-react-native/experimental-text to v0.7.4
- Bump @fluentui-react-native/framework to v0.7.4
- Bump @fluentui-react-native/icon to v0.10.3
- Bump @fluentui-react-native/interactive-hooks to v0.11.4
- Bump @fluentui-react-native/stack to v0.6.4
- Bump @fluentui/react-native to v0.27.5

## 0.50.4

Fri, 17 Dec 2021 19:53:21 GMT

### Patches

- Remove content prop (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.21.3
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.2
- Bump @fluentui-react-native/experimental-avatar to v0.13.4
- Bump @fluentui-react-native/experimental-button to v0.11.3
- Bump @fluentui-react-native/experimental-checkbox to v0.4.3
- Bump @fluentui-react-native/experimental-expander to v0.3.3
- Bump @fluentui-react-native/experimental-menu-button to v0.2.4
- Bump @fluentui-react-native/experimental-shimmer to v0.6.3
- Bump @fluentui-react-native/experimental-tabs to v0.4.3
- Bump @fluentui-react-native/experimental-text to v0.7.3
- Bump @fluentui-react-native/framework to v0.7.3
- Bump @fluentui-react-native/icon to v0.10.2
- Bump @fluentui-react-native/interactive-hooks to v0.11.3
- Bump @fluentui-react-native/stack to v0.6.3
- Bump @fluentui/react-native to v0.27.4

## 0.50.3

Fri, 17 Dec 2021 18:39:08 GMT

### Patches

- Bump @fluentui-react-native/experimental-menu-button to v0.2.3
- Bump @fluentui/react-native to v0.27.3

## 0.50.2

Fri, 17 Dec 2021 14:04:45 GMT

### Patches

- Fixed duplicated content and icon for CompoundButton (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/experimental-button to v0.11.2
- Bump @fluentui-react-native/experimental-menu-button to v0.2.2

## 0.50.1

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/apple-theme to v0.9.2
- Bump @fluentui-react-native/button to v0.21.2
- Bump @fluentui-react-native/default-theme to v0.9.2
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.1
- Bump @fluentui-react-native/experimental-avatar to v0.13.3
- Bump @fluentui-react-native/experimental-button to v0.11.1
- Bump @fluentui-react-native/experimental-checkbox to v0.4.2
- Bump @fluentui-react-native/experimental-expander to v0.3.2
- Bump @fluentui-react-native/experimental-menu-button to v0.2.1
- Bump @fluentui-react-native/experimental-shimmer to v0.6.2
- Bump @fluentui-react-native/experimental-tabs to v0.4.2
- Bump @fluentui-react-native/experimental-text to v0.7.2
- Bump @fluentui-react-native/framework to v0.7.2
- Bump @fluentui-react-native/icon to v0.10.1
- Bump @fluentui-react-native/interactive-hooks to v0.11.2
- Bump @fluentui-react-native/stack to v0.6.2
- Bump @fluentui-react-native/theming-utils to v0.8.2
- Bump @fluentui-react-native/win32-theme to v0.14.2
- Bump @fluentui/react-native to v0.27.2

## 0.50.0

Thu, 16 Dec 2021 23:23:23 GMT

### Minor changes

- Adding MacOS E2E testing to CI pipeline (safreibe@microsoft.com)

## 0.49.0

Thu, 16 Dec 2021 19:10:25 GMT

### Minor changes

- Removed content prop from Button component. (v.kozlova13@gmail.com)
- Adding E2E functional testing for rest of phase 2 components (safreibe@microsoft.com)
- Stub button for non-mobile platforms (ruaraki@microsoft.com)
- Changing UWP to new framework (safreibe@microsoft.com)
- Removed content prop from Toggle, Compound Buttons and FAB (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/apple-theme to v0.9.1
- Bump @fluentui-react-native/button to v0.21.1
- Bump @fluentui-react-native/default-theme to v0.9.1
- Bump @fluentui-react-native/experimental-activity-indicator to v0.5.0
- Bump @fluentui-react-native/experimental-avatar to v0.13.2
- Bump @fluentui-react-native/experimental-button to v0.11.0
- Bump @fluentui-react-native/experimental-checkbox to v0.4.1
- Bump @fluentui-react-native/experimental-expander to v0.3.1
- Bump @fluentui-react-native/experimental-menu-button to v0.2.0
- Bump @fluentui-react-native/experimental-shimmer to v0.6.1
- Bump @fluentui-react-native/experimental-tabs to v0.4.1
- Bump @fluentui-react-native/experimental-text to v0.7.1
- Bump @fluentui-react-native/framework to v0.7.1
- Bump @fluentui-react-native/icon to v0.10.0
- Bump @fluentui-react-native/interactive-hooks to v0.11.1
- Bump @fluentui-react-native/stack to v0.6.1
- Bump @fluentui-react-native/theming-utils to v0.8.1
- Bump @fluentui-react-native/win32-theme to v0.14.1
- Bump @fluentui/react-native to v0.27.1

### Patches

- Only show chevron test when SVGs are supported (ruaraki@microsoft.com)
- Fixed paddings, color for Selected state (Toggle Button/src/ButtonTokens.ts), icon sizes (v.kozlova13@gmail.com)
- Added loading prop (v.kozlova13@gmail.com)
- Add e2e tests for experimental button (ruaraki@microsoft.com)
- Allow maxHeight prop to be set on menu and submenu for Scrollview (email not defined)
- Use Core ActivityIndicator as a fallback for FluentActivityIndicator (sanajmi@microsoft.com)
- Add simple drawer module without methods (email not defined)
- Added new props for Button (shape, icon-position) (v.kozlova13@gmail.com)
- Added shape prop to Avatar (v.kozlova13@gmail.com)

## 0.48.1

Wed, 17 Nov 2021 21:07:06 GMT

### Patches

- Fix Avatar not working on iOS (sanajmi@microsoft.com)

## 0.48.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Adding E2E Testing Pages for each Component (safreibe@microsoft.com)
- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Change button props to add appearance (ruaraki@microsoft.com)
- Moved Avatar (PersonaCoin) to framework v2. (v.kozlova13@gmail.com)
- Rename fluid to block (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.27.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/button to v0.21.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.1.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.4.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/stack to v0.6.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/icon to v0.9.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.10.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-tabs to v0.4.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.11.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.13.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.7.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.6.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.4.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.3.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.5.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.9.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/default-theme to v0.9.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/win32-theme to v0.14.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.4.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/theme to v0.6.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/theming-utils to v0.8.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.13.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/themed-stylesheet to v1.3.0 (afoxman@microsoft.com)

## 0.47.3

Fri, 12 Nov 2021 16:07:20 GMT

### Patches

- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.27 (4123478+tido64@users.noreply.github.com)

## 0.47.2

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @fluentui/react-native to v0.26.9 (67026167+chiuam@users.noreply.github.com)

## 0.47.1

Mon, 08 Nov 2021 20:52:15 GMT

### Patches

- Added macOS Callout and ContextualMenu tests (sanajmi@microsoft.com)

## 0.47.0

Mon, 01 Nov 2021 18:53:37 GMT

### Minor changes

- Checkbox macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Checkbox redesign (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/apple-theme to v0.8.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.9.4 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.0.9 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.3.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.22 (patboyd@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.53 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/button to v0.20.15 (sanajmi@microsoft.com)
- Bump @fluentui/react-native to v0.26.7 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-tabs to v0.3.6 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/default-theme to v0.8.10 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/stack to v0.5.42 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.29 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.6.5 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.25 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.17 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.22 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.6.27 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/win32-theme to v0.13.9 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.12.4 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme to v0.5.23 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.4.18 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theming-utils to v0.7.8 (ruaraki@microsoft.com)

## 0.46.0

Mon, 25 Oct 2021 19:24:43 GMT

### Minor changes

- Transferring E2E Improvements to this branch. Other branch had weird CI errors (safreibe@microsoft.com)
- Adding callout+Scrollview to callout test page (safreibe@microsoft.com)

### Patches

- Use tslib where spreadArray is used (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.20.14 (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.26.6 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.0.8 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/stack to v0.5.41 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.28 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.21 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/win32-theme to v0.13.8 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.9.3 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.2.8 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-tabs to v0.3.5 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.6.26 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.6.4 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.24 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.16 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.21 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme to v0.5.22 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.4.17 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.7.29 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/default-theme to v0.8.9 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.52 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/themed-stylesheet to v1.2.5 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theming-utils to v0.7.7 (ruaraki@microsoft.com)

## 0.45.1

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.3 (ruaraki@microsoft.com)

## 0.45.0

Tue, 19 Oct 2021 20:23:36 GMT

### Minor changes

- Increasing timeouts and number of retry attempts for failed E2E runs. This will reduce the risk of intermittent failures engineers will see in our CI pipeline, because usually it corrects itself after the first failed attempt (if it is indeed a false-negative) (safreibe@microsoft.com)

### Patches

- Change the minimum react-native-macos dependency to 0.63.41 to pull in bug fixes (sanajmi@microsoft.com)
- Bump @fluentui-react-native/button to v0.20.12 (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.26.4 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.0.6 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.2.6 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/stack to v0.5.39 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.26 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.9.1 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-tabs to v0.3.3 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.19 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.6.2 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.22 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.14 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.19 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.6.24 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.50 (sanajmi@microsoft.com)

## 0.44.2

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Fixing the Experimental Tabs integration for E2E Testing (safreibe@microsoft.com)
- Slight adjustment, add new test section (ruaraki@microsoft.com)

## 0.44.1

Fri, 01 Oct 2021 17:52:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.0 (ruaraki@microsoft.com)

## 0.44.0

Tue, 28 Sep 2021 21:08:25 GMT

### Minor changes

- Add Tabs Experimental for macOS + windows (krsiler@microsoft.com)
- Moving continueOnError to be specific to the E2E testing task (safreibe@microsoft.com)

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)
- Add experimental button test to windows (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-tabs to v0.3.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui/react-native to v0.26.1 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/android-theme to v0.4.16 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/apple-theme to v0.7.26 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.20.9 (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/default-theme to v0.8.6 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.19 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.11 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-button to v0.8.24 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-checkbox to v0.2.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.16 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-menu-button to v0.0.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.3.7 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.16 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-text to v0.6.21 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.5.40 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/icon to v0.8.23 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.47 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/themed-stylesheet to v1.2.4 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/stack to v0.5.36 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/theme to v0.5.21 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.12.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/theming-utils to v0.7.4 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/win32-theme to v0.13.5 (67026167+chiuam@users.noreply.github.com)

## 0.43.3

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- Added Experimental MenuButton (v.kozlova13@gmail.com)

## 0.43.2

Tue, 14 Sep 2021 19:31:04 GMT

### Patches

- Bump @fluentui-react-native/stack to v0.5.34 (ruaraki@microsoft.com)

## 0.43.1

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Bump @fluentui-react-native/theming-utils to v0.7.2 (ruaraki@microsoft.com)

## 0.43.0

Fri, 10 Sep 2021 21:30:12 GMT

### Minor changes

- Add Experimental Checkbox to FURN (krsiler@microsoft.com)

### Patches

- Bump @fluentui-react-native/experimental-checkbox to v0.2.0 (ruaraki@microsoft.com)

## 0.42.2

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- fix tester (ruaraki@microsoft.com)

## 0.42.1

Thu, 09 Sep 2021 22:12:19 GMT

### Patches

- Integrate Office alias tokens into Tokens test (ruaraki@microsoft.com)

## 0.42.0

Thu, 09 Sep 2021 20:03:01 GMT

### Minor changes

- Moved tabs to the experimental framework. (nkhalil942@gmail.com)
- Tabs Control for Windows (dake.3601@gmail.com)
- Dynamic TabsItem (dake.3601@gmail.com)

### Patches

- fixed comments, styling, and made props const (sriyaaluru@gmail.com)
- Removed non-working components from the tester app (dake.3601@gmail.com)
- Fix Font error in Text iOS (67026167+chiuam@users.noreply.github.com)
- changed name of one line from pivot to tabs (sriyaaluru@gmail.com)
- Bump @fluentui-react-native/button to v0.20.4 (v.kozlova13@gmail.com)
- Bump @fluentui/react-native to v0.25.11 (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/experimental-tabs to v0.2.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.8.19 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.21 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/default-theme to v0.8.1 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/stack to v0.5.31 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.18 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.41 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.5.35 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.14 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.6 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.11 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.11 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.6.16 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.7.21 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/win32-theme to v0.12.1 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.12.1 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme to v0.5.19 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.4.14 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theming-utils to v0.6.1 (ruaraki@microsoft.com)

## 0.41.0

Tue, 31 Aug 2021 18:48:34 GMT

### Minor changes

- tabs control for macos (sriyaaluru@gmail.com)

### Patches

- Bump @fluentui/react-native to v0.25.10 (chripear@microsoft.com)

## 0.40.1

Fri, 27 Aug 2021 15:48:49 GMT

### Patches

- Bump @fluentui-react-native/button to v0.20.3 (v.kozlova13@gmail.com)

## 0.40.0

Thu, 26 Aug 2021 21:02:08 GMT

### Minor changes

- Add FocusZone Test to testPages.macos.ts (chripear@microsoft.com)

### Patches

- Remove macOS style override for MenuButton (sanajmi@microsoft.com)
- Fix some things to get the tester to show well (ruaraki@microsoft.com)
- Update picker again (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.20.2 (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.25.8 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/stack to v0.5.30 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.17 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.40 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.6.15 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.10 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.5.34 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.13 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.5 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.10 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.20 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/android-theme to v0.4.13 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/default-theme to v0.8.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/apple-theme to v0.7.20 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/win32-theme to v0.12.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.8.18 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theming-utils to v0.6.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.12.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme to v0.5.18 (ruaraki@microsoft.com)

## 0.39.1

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- Bump @fluentui/react-native to v0.25.7 (67026167+chiuam@users.noreply.github.com)

## 0.39.0

Wed, 25 Aug 2021 21:36:58 GMT

### Minor changes

- Renamed icon to start icon (v.kozlova13@gmail.com)

### Patches

- Bump @fluentui-react-native/button to v0.20.0 (sanajmi@microsoft.com)
- Bump @fluentui/react-native to v0.25.6 (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.8 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.15 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.8.16 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.18 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.38 (sanajmi@microsoft.com)

## 0.38.1

Tue, 24 Aug 2021 18:08:30 GMT

### Patches

- Use exported IconSourcesType from Icon package (sanajmi@microsoft.com)
- add experimental text test page (jasonmo@microsoft.com)
- move testid to fix text (ruaraki@microsoft.com)

## 0.38.0

Mon, 23 Aug 2021 23:35:47 GMT

### Minor changes

- react-native-windows to 0.64 (dake.3601@gmail.com)
- Deprecate aria- prefix properties (krsiler@microsoft.com)
- Changed styling for the Button. Added new exampled to MenuButton (v.kozlova13@gmail.com)

### Patches

- Bump @fluentui-react-native/button to v0.19.0 (sanajmi@microsoft.com)
- Bump @fluentui/react-native to v0.25.4 (dake.3601@gmail.com)
- Bump @fluentui-react-native/stack to v0.5.28 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-text to v0.6.13 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-button to v0.8.14 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.16 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.8 (dake.3601@gmail.com)
- Bump @fluentui-react-native/framework to v0.5.32 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.11 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.12.3 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.6 (dake.3601@gmail.com)
- Bump @fluentui-react-native/icon to v0.8.13 (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.36 (sanajmi@microsoft.com)

## 0.37.2

Thu, 19 Aug 2021 18:31:21 GMT

### Patches

- Bump @fluentui/react-native to v0.25.3 (email not defined)

## 0.37.1

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Rename tokens to avoid name clash, initial token re-population (ruaraki@microsoft.com)

## 0.37.0

Wed, 18 Aug 2021 20:17:46 GMT

### Minor changes

- fix for radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @fluentui-react-native/experimental-avatar to v0.12.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.3 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.3.5 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/icon to v0.8.10 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/button to v0.18.10 (ruaraki@microsoft.com)
- Bump @fluentui/react-native to v0.25.1 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.8.11 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.13 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.33 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/win32-theme to v0.11.2 (ruaraki@microsoft.com)

## 0.36.0

Tue, 17 Aug 2021 20:02:00 GMT

### Minor changes

- Implemented Tabs Control (dake.3601@gmail.com)

### Patches

- Bump @fluentui/react-native to v0.25.0 (dake.3601@gmail.com)
- Bump @fluentui-react-native/experimental-avatar to v0.11.9 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-expander to v0.2.2 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.12 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.3.4 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/native-radio-button to v0.1.12 (sanajmi@microsoft.com)

## 0.35.9

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.35.8

Fri, 13 Aug 2021 14:54:33 GMT

### Patches

- Add Expander component test (amdingler694@gmail.com)

## 0.35.7

Fri, 13 Aug 2021 09:05:57 GMT

### Patches

- Update apple native code and build flags (sanajmi@microsoft.com)

## 0.35.6

Thu, 12 Aug 2021 17:23:44 GMT

### Patches

- Patch up the tester (ruaraki@microsoft.com)

## 0.35.5

Wed, 11 Aug 2021 18:38:07 GMT

### Patches

- Bump @fluentui-react-native/native-radio-button to v0.1.8 (chripear@microsoft.com)

## 0.35.4

Wed, 11 Aug 2021 04:24:12 GMT

### Patches

- Bump @fluentui/react-native to v0.24.33 (chripear@microsoft.com)

## 0.35.3

Tue, 10 Aug 2021 21:12:30 GMT

### Patches

- Patch tester (ruaraki@microsoft.com)

## 0.35.2

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Bump @fluentui-react-native/theming-utils to v0.3.8 (ruaraki@microsoft.com)

## 0.35.1

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @fluentui/react-native to v0.24.30 (ruaraki@microsoft.com)

## 0.35.0

Sat, 07 Aug 2021 02:50:29 GMT

### Minor changes

- Win32 Shimmer control and unifying changes for commonJS Shimmer (patboyd@microsoft.com)

### Patches

- Bump @fluentui/react-native to v0.24.29 (patboyd@microsoft.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.5.0 (patboyd@microsoft.com)
- Bump @fluentui-react-native/experimental-text to v0.6.5 (patboyd@microsoft.com)
- Bump @fluentui-react-native/experimental-button to v0.8.5 (patboyd@microsoft.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.5 (patboyd@microsoft.com)

## 0.34.6

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.34.5

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @fluentui/react-native to v0.24.27 (ruaraki@microsoft.com)

## 0.34.4

Fri, 06 Aug 2021 20:26:18 GMT

### Patches

- Update test code with brand changes (ruaraki@microsoft.com)

## 0.34.3

Fri, 06 Aug 2021 00:36:02 GMT

### Patches

- Fixed broken link (dake.3601@gmail.com)
- Add actions for changing default tabbable (nakambo@microsoft.com)
- Update Avatar tests (sanajmi@microsoft.com)

## 0.34.2

Wed, 04 Aug 2021 18:11:46 GMT

### Patches

- Bump @fluentui/react-native to v0.24.25 (lehon@microsoft.com)

## 0.34.1

Wed, 04 Aug 2021 16:54:20 GMT

### Patches

- move experimental Text to be written as compressible (jasonmo@microsoft.com)

## 0.34.0

Wed, 04 Aug 2021 06:26:25 GMT

### Minor changes

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @fluentui/react-native to v0.24.23 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/button to v0.18.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/stack to v0.5.17 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/icon to v0.8.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-button to v0.8.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-native-button to v0.7.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-text to v0.6.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/android-theme to v0.4.7 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/apple-theme to v0.7.9 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/native-radio-button to v0.1.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-avatar to v0.10.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/default-theme to v0.7.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-activity-indicator to v0.3.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-native-date-picker to v0.3.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/experimental-shimmer to v0.4.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.5.20 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.23 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/theme to v0.5.12 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.9.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/themed-stylesheet to v1.2.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/theming-utils to v0.3.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/win32-theme to v0.7.13 (67026167+chiuam@users.noreply.github.com)

## 0.33.8

Wed, 04 Aug 2021 00:59:42 GMT

### Patches

- Add MenuButton for macOS (sanajmi@microsoft.com)

## 0.33.7

Tue, 03 Aug 2021 23:48:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.19 (jasonmo@microsoft.com)

## 0.33.6

Tue, 03 Aug 2021 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.18 (jasonmo@microsoft.com)

## 0.33.5

Fri, 30 Jul 2021 19:17:43 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.7.17 (email not defined)

## 0.33.4

Thu, 29 Jul 2021 17:53:12 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.17 (jasonmo@microsoft.com)

## 0.33.3

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.33.2

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)
- Add ariaPosInSet and ariaSetSize to RadioButton (krsiler@microsoft.com)

## 0.33.1

Sun, 25 Jul 2021 16:30:17 GMT

### Patches

- Bump @fluentui-react-native/button to v0.17.15 (email not defined)

## 0.33.0

Sat, 24 Jul 2021 00:28:25 GMT

### Minor changes

- Add test for alias tokens (email not defined)

## 0.32.4

Fri, 23 Jul 2021 17:28:27 GMT

### Patches

- Fix @types/react to be less than 16.14.0 since our react version is less than 16.14 (email not defined)

## 0.32.3

Fri, 23 Jul 2021 08:20:11 GMT

### Patches

- Added supporting tokens for MenuButton (v.kozlova13@gmail.com)

## 0.32.2

Thu, 22 Jul 2021 20:55:49 GMT

### Patches

- Moved react-native-svg to peer dependencies (4123478+tido64@users.noreply.github.com)

## 0.32.1

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.32.0

Wed, 21 Jul 2021 21:46:12 GMT

### Minor changes

- Add dismiss behaviors and appropriate test page changes (ppatboyd@outlook.com)
- Add more features to contextualMenu test (lehon@microsoft.com)

## 0.31.1

Sat, 17 Jul 2021 00:39:49 GMT

### Patches

- Version bump for packages to attempt to fix NPM publish pipeline (chripear@microsoft.com)

## 0.31.0

Fri, 16 Jul 2021 18:25:45 GMT

### Minor changes

- Add ActivityIndicator Component Test (t-lindaweng@microsoft.com)

## 0.30.7

Thu, 15 Jul 2021 17:54:30 GMT

### Patches

- Added Submenu Items to MenuButton component. (v.kozlova13@gmail.com)

## 0.30.2

Tue, 13 Jul 2021 17:19:22 GMT

### Patches

- Possible fix for wrong UIViewController in Excel card view (chripear@microsoft.com)

## 0.30.1

Tue, 13 Jul 2021 15:41:10 GMT

### Patches

- add icon button with menu example to tester (lehon@microsoft.com)

## 0.30.0

Tue, 13 Jul 2021 10:45:30 GMT

### Minor changes

- Added FluentUI Standard MenuButton (without Submenu items) (vkozlova@microsoft.com)

## 0.29.0

Fri, 25 Jun 2021 19:39:16 GMT

### Minor changes

- Add chevron to submenu (lehon@microsoft.com)

## 0.28.0

Fri, 25 Jun 2021 06:21:11 GMT

### Minor changes

- 📦 applying package updates **_NO_CI_** (tamasane@gmail.com)

## 0.27.0

Wed, 23 Jun 2021 18:53:56 GMT

### Minor changes

- Add new PersonaCoinFluentColor prop (ruaraki@microsoft.com)

## 0.26.0

Wed, 23 Jun 2021 17:46:02 GMT

### Minor changes

- Add tests for NativeDatePicker (chripear@microsoft.com)

## 0.25.5

Mon, 21 Jun 2021 11:19:28 GMT

### Patches

- Comment out tests that crash the app for iOS and macOS (#706) (tamasane@gmail.com)

## 0.25.4

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Enable on Fluent Tester directory and run (ruaraki@microsoft.com)

## 0.25.3

Wed, 16 Jun 2021 21:31:58 GMT

### Patches

- Add FTZ underneath root view to set initial focus (krsiler@microsoft.com)

## 0.25.2

Wed, 16 Jun 2021 04:20:49 GMT

### Patches

- Remove apple theme native module (sanajmi@microsoft.com)

## 0.25.1

Tue, 15 Jun 2021 17:13:57 GMT

### Patches

- Return default theme of tester to Default (ruaraki@microsoft.com)

## 0.25.0

Tue, 15 Jun 2021 00:55:36 GMT

### Minor changes

- Allow ThemePicker in Android to handle ColorValue (ruaraki@microsoft.com)

## 0.24.2

Wed, 02 Jun 2021 17:30:36 GMT

### Patches

- Comment out tests that crash the app for iOS and macOS (t-lindaweng@microsoft.com)
- Fix theme picker on FURN tester (ruaraki@microsoft.com)

## 0.24.1

Tue, 25 May 2021 00:42:50 GMT

### Patches

- Fixed ButtonIconTest (tamasane@gmail.com)
- Add react-native-svg-transformer to iOS and macOS (adam.gleitman@gmail.com)
- Add hideInsideGapForBorder prop to experimental avatar (sanajmi@microsoft.com)

## 0.24.0

Wed, 19 May 2021 07:04:54 GMT

### Minor changes

- add submenu component to menu (lehon@microsoft.com)

## 0.23.4

Thu, 13 May 2021 06:18:23 GMT

### Patches

- Force a package update to sync npm version and repo version (sanajmi@microsoft.com)

## 0.23.3

Wed, 12 May 2021 10:34:05 GMT

### Patches

- patch (sanajmi@microsoft.com)

## 0.23.2

Wed, 12 May 2021 10:18:25 GMT

### Patches

- patch (sanajmi@microsoft.com)

## 0.23.1

Fri, 07 May 2021 18:12:16 GMT

### Patches

- update android-text theme and test (tamasane@gmail.com)
- updated themepicker for android (tamasane@gmail.com)
- Adding tooltip to Checkbox (safreibe@microsoft.com)

## 0.23.0

Thu, 15 Apr 2021 20:08:17 GMT

### Minor changes

- Upgrade react-native-svg to 12.1.1-0 everywhere (adam.gleitman@gmail.com)

## 0.22.0

Wed, 07 Apr 2021 23:41:02 GMT

### Minor changes

- added svg, transformer to android (tamasane@gmail.com)

## 0.21.1

Wed, 07 Apr 2021 22:19:35 GMT

### Patches

- Add test case for custom border image (sanajmi@microsoft.com)

## 0.21.0

Mon, 15 Mar 2021 06:53:17 GMT

### Minor changes

- initial android theme (tamasane@gmail.com)

## 0.20.0

Fri, 12 Mar 2021 01:25:13 GMT

### Minor changes

- Get FURN Icon working on iOS (adam.gleitman@gmail.com)

## 0.19.0

Thu, 11 Mar 2021 19:48:16 GMT

### Minor changes

- Revamp ThemePickers in Header (saadnajmi2@gmail.com)

## 0.18.1

Wed, 10 Mar 2021 04:33:26 GMT

### Patches

- Add a native theming module for iOS (saadnajmi2@gmail.com)

## 0.18.0

Mon, 08 Mar 2021 21:55:00 GMT

### Minor changes

- initial two pager layout (tamasane@gmail.com)

## 0.17.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Base theme on macOS changed to apple theme (saadnajmi2@gmail.com)
- Fixed a lot of layout bugs (saadnajmi2@gmail.com)
- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

### Patches

- Add Experimental Button to iOS tests (saadnajmi2@gmail.com)

## 0.16.3

Mon, 01 Mar 2021 22:53:12 GMT

### Patches

- Update deps (warleu@microsoft.com)

## 0.16.2

Mon, 01 Mar 2021 17:28:32 GMT

### Patches

- Remove metro logic from FURN, replacing it with calls to the @rnx-kit CLI. Use rnx-bundle for bundling, and rnx-start for running a bundle server. (afoxman@microsoft.com)

## 0.16.0

Fri, 19 Feb 2021 18:36:13 GMT

### Minor changes

- add tooltip support for native button (67026167+chiuam@users.noreply.github.com)

## 0.15.0

Fri, 05 Feb 2021 08:02:13 GMT

### Minor changes

- Added an Apple Theme (saadnajmi2@gmail.com)

## 0.14.0

Wed, 13 Jan 2021 20:04:26 GMT

### Minor changes

- mac native button (67026167+chiuam@users.noreply.github.com)

## 0.13.12

Wed, 13 Jan 2021 16:44:06 GMT

### Patches

- Added macOS implementation of experimental avatar (saadnajmi2@gmail.com)

## 0.13.11

Wed, 06 Jan 2021 18:41:50 GMT

### Patches

- Bump react-native-win32 (krsiler@microsoft.com)

## 0.13.9

Sat, 12 Dec 2020 04:27:11 GMT

### Patches

- Updated Avatar test to use xxLarge size (saadnajmi2@gmail.com)

## 0.13.8

Thu, 10 Dec 2020 08:37:43 GMT

### Patches

- Updated experimental avatar test (saadnajmi2@gmail.com)

## 0.13.2

Tue, 27 Oct 2020 00:28:29 GMT

### Patches

- Remove Segoe Script from customized text examples (email not defined)

## 0.13.1

Sat, 24 Oct 2020 06:35:04 GMT

### Patches

- Add Shimmer dependency to package.json (saadnajmi2@gmail.com)

## 0.13.0

Fri, 23 Oct 2020 22:27:37 GMT

### Minor changes

- Saving icon work (warleu@microsoft.com)

## 0.12.0

Thu, 22 Oct 2020 00:57:39 GMT

### Minor changes

- Enhancing RadioGroup test page (safreibe@microsoft.com)

## 0.11.1

Mon, 19 Oct 2020 22:06:02 GMT

### Patches

- rework theme usage in tester (jasonmo@microsoft.com)

## 0.11.0

Mon, 19 Oct 2020 18:16:36 GMT

### Minor changes

- New experimental component avatar (saadnajmi2@gmail.com)

## 0.10.2

Mon, 12 Oct 2020 04:09:31 GMT

### Patches

- new test pages (email not defined)

## 0.10.1

Wed, 07 Oct 2020 18:52:49 GMT

### Patches

- Removed references to fabric tester (saadnajmi2@gmail.com)

## 0.10.0

Wed, 07 Oct 2020 17:29:29 GMT

### Minor changes

- Fixing up RadioGroup/FocusZone test pages (safreibe@microsoft.com)

## 0.9.4

Fri, 02 Oct 2020 22:37:51 GMT

### Patches

- convert themed stylesheet to use memo-cache (jasonmo@microsoft.com)

## 0.9.3

Fri, 02 Oct 2020 22:17:48 GMT

### Patches

- fix web tester (jasonmo@microsoft.com)

## 0.9.2

Thu, 01 Oct 2020 16:54:19 GMT

### Patches

- switch Separator to new framework (jasonmo@microsoft.com)

## 0.9.1

Tue, 29 Sep 2020 18:14:46 GMT

### Patches

- remove extra componentTokens reference and route everything to components (jasonmo@microsoft.com)

## 0.9.0

Mon, 28 Sep 2020 20:32:21 GMT

### Minor changes

- 🎨 Apply theme shim to host.colors, fix theme picker (aliciakds88@gmail.com)

## 0.8.0

Mon, 28 Sep 2020 19:03:01 GMT

### Minor changes

- Adding FocusZone Tests (safreibe@microsoft.com)

## 0.7.5

Fri, 25 Sep 2020 19:21:43 GMT

### Patches

- Update react-native-win32 versions - enable logbox (acoates-ms@noreply.github.com)

## 0.7.0

Tue, 22 Sep 2020 04:57:02 GMT

### Minor changes

- Update button snapshot and test (krsiler@microsoft.com)

## 0.6.1

Wed, 09 Sep 2020 21:36:19 GMT

### Patches

- Disabled prop-types validation rule (saadnajmi2@gmail.com)

## 0.6.0

Wed, 09 Sep 2020 08:18:37 GMT

### Minor changes

- Added new test (saadnajmi2@gmail.com)

## 0.5.2

Wed, 09 Sep 2020 07:28:42 GMT

### Patches

- Fix Button icon color props (tomun@microsoft.com)

## 0.5.1

Tue, 01 Sep 2020 06:53:40 GMT

### Patches

- Implement iconSizeStrokeWidth and iconSizeStrokeColor tokens for PersonaCoin (tomun@microsoft.com)

## 0.5.0

Fri, 28 Aug 2020 05:03:51 GMT

### Minor changes

- only allow menu container to focus on mount (lehon@microsoft.com)

## 0.4.0

Fri, 21 Aug 2020 03:35:36 GMT

### Minor changes

- support shouldFocusOnMount and shouldFocusOnContainer props (lehon@microsoft.com)

## 0.3.6

Mon, 17 Aug 2020 22:08:34 GMT

### Patches

- fix dependency errors (jasonmo@microsoft.com)

## 0.3.3

Thu, 13 Aug 2020 19:49:20 GMT

### Patches

- change text color (email not defined)

## 0.3.0

Tue, 11 Aug 2020 19:53:33 GMT

### Minor changes

- Removing from UWP because it doesn't work (safreibe@microsoft.com)

### Patches

- status definitions (email not defined)

## 0.2.0

Sat, 08 Aug 2020 05:35:23 GMT

### Minor changes

- Add item click indicator in ContextualMenuTest (lehon@microsoft.com)

## 0.1.1

Wed, 05 Aug 2020 22:50:11 GMT

### Patches

- added descriptions (email not defined)

## 0.1.0

Sat, 01 Aug 2020 00:34:34 GMT

### Minor changes

- Make FLURN tester package public (krsiler@microsoft.com)
