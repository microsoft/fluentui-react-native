# Change Log - @fluentui-react-native/callout

## 0.29.15

### Patch Changes

- Updated dependencies [cbb2b4b]
- Updated dependencies [cbb2b4b]
- Updated dependencies [6a3ac91]
  - @fluentui-react-native/native-core@0.3.0

## 0.29.14

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/native-core@0.2.6

## 0.29.13

### Patch Changes

- @fluentui-react-native/native-core@0.2.5

## 0.29.12

### Patch Changes

- Updated dependencies [25b6af6]
  - @fluentui-react-native/native-core@0.2.4

## 0.29.11

### Patch Changes

- Updated dependencies [24d3972]
- Updated dependencies [c10baa5]
  - @fluentui-react-native/native-core@0.2.3

## 0.29.10

### Patch Changes

- @fluentui-react-native/native-core@0.2.2

## 0.29.9

### Patch Changes

- Updated dependencies [8574d22]
  - @fluentui-react-native/native-core@0.2.1

## 0.29.8

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- cfa4c66: Add package-owned agent guidance, user entry points, and indexed references to
  components and native-core. The agentic component recipes and contract source
  adapters move into the components package, the desktop focus plan is replaced
  by `references/remaining-work.md`, and both packages publish their guidance.
  Components now restricts published contents with a `files` allowlist, and the
  callout and focus-zone shims link to native-core's architecture reference.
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

## 0.29.7

### Patch Changes

- c547395: Move Callout and FocusZone implementations into native-core and retain the existing packages as JS-only compatibility shims under packages/shim. Native applications must directly depend on native-core and regenerate native autolinking/Pods; macOS now uses the shared FRNNativeCore pod and Windows uses one Fabric library for both components. Public APIs and native registration names are unchanged.
- c547395: Isolate the existing Callout and FocusZone JavaScript wrappers under native-core/legacy instead of the package root. Compatibility shims retain their exports through this submodule; native implementations and codegen specifications are unchanged.
- Updated dependencies [c547395]
- Updated dependencies [c547395]
- Updated dependencies [c547395]
  - @fluentui-react-native/native-core@0.1.0

## 0.29.6

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1

## 0.29.5

### Patch Changes

- 65245b4: Use native focus visuals on all platforms by default while retaining the custom
  FocusVisual implementation behind a shared evaluation switch. Require React
  Native Windows 0.81.35 or newer for the native focus visual crash fix.
  Refresh the Windows Callout and FocusZone NuGet locks to the same runtime version.
- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0

## 0.29.4

### Patch Changes

- 6259f5d: Fix macOS placement directions and anchor Windows Callouts to the requested target edge.
- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0

## 0.29.3

### Patch Changes

- 34bdf23: Version updates for security

## 0.29.2

### Patch Changes

- 853f1fd: Moved the location of callout, with links to new location
- 5bc9e81: Fix the macOS Fabric build for Callout.

  `codegenConfig.includesGeneratedCode` is read by React Native core's codegen executor rather than by
  `react-native-windows`, so it told React Native that Callout ships generated code for every platform. Callout only ships
  generated code for Windows, so Apple codegen stopped emitting
  `react/renderer/components/FRNCalloutSpec/*`. `RCTCalloutComponentView.mm` then failed to compile, `libFRNCallout.a` was
  never produced, and consuming apps failed at the link step with `library 'FRNCallout' not found`.

  Removed the flag and updated the macOS component view for the `RCTCallout` to `Callout` component rename: the generated
  types are now `CalloutProps`, `CalloutEventEmitter`, `CalloutState`, `CalloutDirectionalHint`,
  `RCTCalloutViewProtocol`, and `RCTCalloutHandleCommand`. The view no longer redeclares the component name, shadow node,
  or component descriptor by hand and imports them from the generated headers instead, which also removes a duplicate
  `CalloutComponentName` definition.

- 5bc9e81: Normalize component controlled and uncontrolled state patterns and utilities
- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1

## 0.29.1

### Patch Changes

- 2cb34bb: Use generated Windows Fabric bindings for Callout while preserving the native popup implementation.
- 3405262: Very initial framework for RNW fabric callout implementation

## 0.29.0

### Minor Changes

- 0f2b987: Reauthor Callout as an unstyled native primitive with modern props and command handle types

### Patch Changes

- a99b3a8: Add macOS and Windows Fabric component views and interactive Callout stories
- 0f2b987: Use the RCTCallout native component name on macOS and share its native component definition across platforms
- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0

## 0.28.6

### Patch Changes

- 801d8b1: Switch to the released typescript 7
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes
- Updated dependencies [801d8b1]
- Updated dependencies [e2a4065]
- Updated dependencies [5b5afea]
- Updated dependencies [d2690c9]
- Updated dependencies [9d2bb3e]
  - @uifabricshared/foundation-composable@0.15.0
  - @uifabricshared/foundation-settings@0.16.6
  - @uifabricshared/foundation-compose@1.16.6
  - @fluentui-react-native/adapters@0.15.0
  - @fluentui-react-native/tokens@0.24.6

## 0.28.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @uifabricshared/foundation-composable@0.14.5
  - @uifabricshared/foundation-settings@0.16.5
  - @uifabricshared/foundation-compose@1.16.5
  - @fluentui-react-native/adapters@0.14.5
  - @fluentui-react-native/tokens@0.24.5

## 0.28.4

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- 23aa900: Explicitly declare `react-native` exports condition
- 51ee2fe: Bump win32 to 0.81
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings
- Updated dependencies [ce37a6d]
- Updated dependencies [ad85949]
- Updated dependencies [51ee2fe]
- Updated dependencies [f10715d]
- Updated dependencies [1598157]
  - @uifabricshared/foundation-composable@0.14.4
  - @uifabricshared/foundation-settings@0.16.4
  - @uifabricshared/foundation-compose@1.16.4
  - @fluentui-react-native/adapters@0.14.4
  - @fluentui-react-native/tokens@0.24.4

## 0.28.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @uifabricshared/foundation-composable@0.14.3
  - @uifabricshared/foundation-settings@0.16.3
  - @uifabricshared/foundation-compose@1.16.3
  - @fluentui-react-native/adapters@0.14.3
  - @fluentui-react-native/tokens@0.24.3

## 0.28.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @uifabricshared/foundation-composable@0.14.2
  - @uifabricshared/foundation-settings@0.16.2
  - @uifabricshared/foundation-compose@1.16.2
  - @fluentui-react-native/adapters@0.14.2
  - @fluentui-react-native/tokens@0.24.2

## 0.28.1

### Patch Changes

- f72b43a: Fix codegen definitions for native components in repo
- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @uifabricshared/foundation-composable@0.14.1
  - @uifabricshared/foundation-settings@0.16.1
  - @uifabricshared/foundation-compose@1.16.1
  - @fluentui-react-native/adapters@0.14.1
  - @fluentui-react-native/tokens@0.24.1

## 0.28.0

### Minor Changes

- d7adbdd: # Migration from Beachball to Changesets

  This changeset represents the migration from Beachball to Changesets for version management and consolidates all changes from 440+ beachball change files that were in the `change/` directory.

  All 75 affected packages receive a minor version bump to acknowledge the accumulated changes from the beachball era.

  ## What Changed

  Going forward, all version management uses Changesets via `yarn changeset`. The following beachball infrastructure has been removed:

  - ❌ 440+ beachball change files from `change/` directory
  - ❌ `beachball` package dependency
  - ❌ Beachball scripts from `package.json`
  - ❌ `beachball.config.js` configuration file
  - ❌ Beachball publish steps from Azure Pipelines

  ## New Workflow

  ✅ **Create changes**: Run `yarn changeset` to document changes
  ✅ **Version bump PRs**: Automatically created by GitHub Actions
  ✅ **Publishing**: Handled by Azure Pipelines using `changeset publish`
  ✅ **Validation**: CI validates changesets and blocks major version bumps

  For details, see `CHANGESETS_SETUP.md` and `CONTRIBUTING.md`.

### Patch Changes

- d1d8c26: We were pinning @types/react and react-native-macos via resolutions. This fixes that which uncovered a bunch of type inconsistencies that needed to be addressed.
- Updated dependencies [d7adbdd]
- Updated dependencies [d1d8c26]
  - @fluentui-react-native/adapters@0.14.0
  - @fluentui-react-native/tokens@0.24.0
  - @uifabricshared/foundation-composable@0.14.0
  - @uifabricshared/foundation-compose@1.16.0
  - @uifabricshared/foundation-settings@0.16.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:44 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.27.12

Tue, 05 Aug 2025 18:50:44 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.27.6

Tue, 15 Jul 2025 23:27:28 GMT

### Patches

- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)

## 0.27.3

Thu, 10 Jul 2025 19:20:27 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.27.2

Wed, 29 Jan 2025 23:43:54 GMT

### Patches

- fix tsconfig for jest types (sanajmi@microsoft.com)

## 0.27.0

Fri, 27 Sep 2024 05:53:19 GMT

### Minor changes

- Add focusWindow and blurWindow command APIs to the Callout componentRef interface (ppatboyd@outlook.com)

## 0.26.1

Mon, 15 Apr 2024 21:31:43 GMT

### Patches

- Ensure build output has the generated view configs (30809111+acoates-ms@users.noreply.github.com)

## 0.26.0

Thu, 11 Apr 2024 18:08:41 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.25.16

Fri, 29 Mar 2024 18:06:59 GMT

### Patches

- Use codegenNativeComponent so JS View configs can be generated for all native components (30809111+acoates-ms@users.noreply.github.com)

## 0.25.14

Fri, 15 Mar 2024 16:26:18 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.25.11

Fri, 01 Mar 2024 20:39:09 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.25.10

Fri, 23 Feb 2024 03:22:29 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.26.0

## 0.25.9

Thu, 22 Feb 2024 23:27:44 GMT

### Patches

- Rework package json version notation (rofang@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.25.8
- Bump @fluentui-react-native/tokens to v0.22.6
- Bump @uifabricshared/foundation-compose to v1.14.21

## 0.25.8

Thu, 01 Feb 2024 20:54:31 GMT

### Patches

- fix rtl bug in macos callout/menu controls going offscreen (7664112+FalseLobster@users.noreply.github.com)

## 0.25.7

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.7
- Bump @uifabricshared/foundation-compose to v1.14.20

## 0.25.6

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.6
- Bump @fluentui-react-native/tokens to v0.22.5
- Bump @uifabricshared/foundation-compose to v1.14.19

## 0.25.5

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.5
- Bump @fluentui-react-native/tokens to v0.22.4
- Bump @uifabricshared/foundation-compose to v1.14.18

## 0.25.4

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.4
- Bump @fluentui-react-native/tokens to v0.22.3
- Bump @uifabricshared/foundation-compose to v1.14.17

## 0.25.3

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.3
- Bump @fluentui-react-native/tokens to v0.22.2
- Bump @uifabricshared/foundation-compose to v1.14.16

## 0.25.2

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.2
- Bump @uifabricshared/foundation-compose to v1.14.15

## 0.25.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.1
- Bump @fluentui-react-native/tokens to v0.22.1
- Bump @uifabricshared/foundation-compose to v1.14.14

## 0.25.0

Thu, 09 Nov 2023 02:39:07 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.12.0
- Bump @fluentui-react-native/component-cache to v1.6.0
- Bump @fluentui-react-native/interactive-hooks to v0.25.0
- Bump @fluentui-react-native/tokens to v0.22.0
- Bump @uifabricshared/foundation-composable to v0.12.3
- Bump @uifabricshared/foundation-compose to v1.14.13
- Bump @uifabricshared/foundation-settings to v0.14.0

## 0.24.19

Tue, 07 Nov 2023 20:20:32 GMT

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.24.12
- Bump @fluentui-react-native/tokens to v0.21.6
- Bump @uifabricshared/foundation-compose to v1.14.12

## 0.24.17

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.10
- Bump @fluentui-react-native/tokens to v0.21.4
- Bump @uifabricshared/foundation-compose to v1.14.10

## 0.24.16

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.9
- Bump @uifabricshared/foundation-compose to v1.14.9

## 0.24.15

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.3
- Bump @fluentui-react-native/interactive-hooks to v0.24.8
- Bump @fluentui-react-native/tokens to v0.21.3
- Bump @uifabricshared/foundation-compose to v1.14.8

## 0.24.14

Wed, 23 Aug 2023 18:55:24 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.14.7

## 0.24.13

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.2
- Bump @fluentui-react-native/interactive-hooks to v0.24.7
- Bump @fluentui-react-native/tokens to v0.21.2
- Bump @uifabricshared/foundation-compose to v1.14.6

## 0.24.12

Wed, 09 Aug 2023 22:02:13 GMT

### Patches

- [Callout][macOS] Support Border Tokens (saadnajmi2@gmail.com)
- Bump @fluentui-react-native/interactive-hooks to v0.24.6
- Bump @uifabricshared/foundation-composable to v0.12.2
- Bump @uifabricshared/foundation-compose to v1.14.5
- Bump @uifabricshared/foundation-settings to v0.13.2

## 0.24.11

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.5
- Bump @uifabricshared/foundation-compose to v1.14.4

## 0.24.10

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.4
- Bump @uifabricshared/foundation-compose to v1.14.3

## 0.24.9

Sat, 15 Jul 2023 23:01:27 GMT

### Patches

- [macOS] [FRNCallout] Fix switching betwen `target` and `anchorRect` (nakambo@microsoft.com)

## 0.24.8

Fri, 14 Jul 2023 23:32:22 GMT

### Patches

- [Callout] Fix anchor not updating when going from `target` to `anchorRect` (email not defined)

## 0.24.7

Mon, 10 Jul 2023 23:39:34 GMT

### Patches

- [macOS] [Callout] Fixing anchor rect (nakambo@microsoft.com)

## 0.24.6

Mon, 10 Jul 2023 17:25:04 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.5.1

## 0.24.5

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.1
- Bump @fluentui-react-native/interactive-hooks to v0.24.3
- Bump @fluentui-react-native/tokens to v0.21.1
- Bump @uifabricshared/foundation-compose to v1.14.2

## 0.24.4

Mon, 19 Jun 2023 18:37:35 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.2

## 0.24.3

Sat, 17 Jun 2023 00:00:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.1

## 0.24.2

Mon, 12 Jun 2023 17:46:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.0
- Bump @uifabricshared/foundation-composable to v0.12.1
- Bump @uifabricshared/foundation-compose to v1.14.1
- Bump @uifabricshared/foundation-settings to v0.13.1

## 0.24.1

Fri, 09 Jun 2023 21:35:03 GMT

### Patches

- [Callout] Implement setInitialFocus for macOS (saadnajmi2@gmail.com)

## 0.24.0

Mon, 05 Jun 2023 19:26:22 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.11.0
- Bump @fluentui-react-native/component-cache to v1.5.0
- Bump @fluentui-react-native/interactive-hooks to v0.23.0
- Bump @fluentui-react-native/tokens to v0.21.0
- Bump @uifabricshared/foundation-composable to v0.12.0
- Bump @uifabricshared/foundation-compose to v1.14.0
- Bump @uifabricshared/foundation-settings to v0.13.0

## 0.23.14

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.31
- Bump @fluentui-react-native/tokens to v0.20.16
- Bump @uifabricshared/foundation-compose to v1.13.10

## 0.23.13

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.30
- Bump @fluentui-react-native/tokens to v0.20.15
- Bump @uifabricshared/foundation-compose to v1.13.9

## 0.23.12

Mon, 10 Apr 2023 19:48:24 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.29

## 0.23.11

Thu, 23 Mar 2023 20:49:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.28

## 0.23.10

Tue, 21 Mar 2023 21:53:45 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.22.27
- Bump @fluentui-react-native/tokens to v0.20.14
- Bump @uifabricshared/foundation-compose to v1.13.8

## 0.23.9

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.26
- Bump @fluentui-react-native/tokens to v0.20.13
- Bump @uifabricshared/foundation-compose to v1.13.7

## 0.23.8

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.25
- Bump @fluentui-react-native/tokens to v0.20.12
- Bump @uifabricshared/foundation-compose to v1.13.6

## 0.23.7

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.24
- Bump @uifabricshared/foundation-compose to v1.13.5

## 0.23.6

Sat, 04 Mar 2023 00:02:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.23

## 0.23.5

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.22
- Bump @fluentui-react-native/tokens to v0.20.11
- Bump @uifabricshared/foundation-compose to v1.13.4

## 0.23.4

Tue, 28 Feb 2023 21:34:10 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.21

## 0.23.3

Fri, 24 Feb 2023 20:39:57 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.10.2
- Bump @fluentui-react-native/component-cache to v1.4.4
- Bump @fluentui-react-native/interactive-hooks to v0.22.20
- Bump @fluentui-react-native/tokens to v0.20.10
- Bump @uifabricshared/foundation-composable to v0.11.3
- Bump @uifabricshared/foundation-compose to v1.13.3
- Bump @uifabricshared/foundation-settings to v0.12.3

## 0.23.2

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.19
- Bump @fluentui-react-native/tokens to v0.20.9
- Bump @uifabricshared/foundation-compose to v1.13.2

## 0.23.1

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.18
- Bump @fluentui-react-native/tokens to v0.20.8
- Bump @uifabricshared/foundation-compose to v1.13.1

## 0.23.0

Thu, 09 Feb 2023 22:42:47 GMT

### Minor changes

- support minwidth for menu (email not defined)

## 0.22.0

Mon, 06 Feb 2023 05:53:20 GMT

### Minor changes

- support menu scroll in win32 (email not defined)

## 0.21.59

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.17
- Bump @uifabricshared/foundation-compose to v1.13.0

## 0.21.58

Thu, 02 Feb 2023 01:29:39 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.16
- Bump @uifabricshared/foundation-compose to v1.12.39

## 0.21.57

Wed, 01 Feb 2023 22:33:15 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.10.1
- Bump @fluentui-react-native/component-cache to v1.4.3
- Bump @fluentui-react-native/interactive-hooks to v0.22.15
- Bump @fluentui-react-native/tokens to v0.20.7
- Bump @uifabricshared/foundation-composable to v0.11.2
- Bump @uifabricshared/foundation-compose to v1.12.38
- Bump @uifabricshared/foundation-settings to v0.12.2

## 0.21.56

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.14
- Bump @fluentui-react-native/tokens to v0.20.6
- Bump @uifabricshared/foundation-compose to v1.12.37

## 0.21.55

Wed, 25 Jan 2023 21:31:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.13
- Bump @fluentui-react-native/tokens to v0.20.5
- Bump @uifabricshared/foundation-compose to v1.12.36

## 0.21.54

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.12
- Bump @uifabricshared/foundation-compose to v1.12.35

## 0.21.53

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.11
- Bump @fluentui-react-native/tokens to v0.20.4
- Bump @uifabricshared/foundation-compose to v1.12.34

## 0.21.52

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.10
- Bump @fluentui-react-native/tokens to v0.20.3
- Bump @uifabricshared/foundation-compose to v1.12.33

## 0.21.51

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.9
- Bump @uifabricshared/foundation-compose to v1.12.32

## 0.21.50

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.8
- Bump @uifabricshared/foundation-compose to v1.12.31

## 0.21.49

Wed, 04 Jan 2023 16:55:53 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.7

## 0.21.48

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.6

## 0.21.47

Fri, 30 Dec 2022 03:49:05 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.5

## 0.21.46

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.4
- Bump @fluentui-react-native/tokens to v0.20.2
- Bump @uifabricshared/foundation-compose to v1.12.30

## 0.21.45

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.3
- Bump @fluentui-react-native/tokens to v0.20.1
- Bump @uifabricshared/foundation-compose to v1.12.29

## 0.21.44

Tue, 27 Dec 2022 10:18:14 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.2
- Bump @uifabricshared/foundation-compose to v1.12.28

## 0.21.43

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.1
- Bump @fluentui-react-native/tokens to v0.20.0
- Bump @uifabricshared/foundation-compose to v1.12.27

## 0.21.42

Fri, 09 Dec 2022 05:23:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.0
- Bump @fluentui-react-native/tokens to v0.19.1
- Bump @uifabricshared/foundation-compose to v1.12.26

## 0.21.41

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.5
- Bump @uifabricshared/foundation-compose to v1.12.25

## 0.21.40

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.4
- Bump @fluentui-react-native/tokens to v0.19.0
- Bump @uifabricshared/foundation-compose to v1.12.24

## 0.21.39

Thu, 01 Dec 2022 03:12:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.3
- Bump @fluentui-react-native/tokens to v0.18.1
- Bump @uifabricshared/foundation-compose to v1.12.23

## 0.21.38

Tue, 29 Nov 2022 20:39:49 GMT

### Patches

- Update config (ruaraki@microsoft.com)

## 0.21.37

Mon, 28 Nov 2022 11:51:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.2
- Bump @fluentui-react-native/tokens to v0.18.0
- Bump @uifabricshared/foundation-compose to v1.12.22

## 0.21.36

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.1
- Bump @uifabricshared/foundation-compose to v1.12.21

## 0.21.35

Sun, 13 Nov 2022 09:17:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.0

## 0.21.34

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.20.2
- Bump @uifabricshared/foundation-compose to v1.12.20

## 0.21.33

Wed, 09 Nov 2022 22:52:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.20.1

## 0.21.32

Tue, 08 Nov 2022 22:18:44 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.10.0
- Bump @fluentui-react-native/interactive-hooks to v0.20.0
- Bump @fluentui-react-native/tokens to v0.17.8
- Bump @uifabricshared/foundation-compose to v1.12.19

## 0.21.31

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.7
- Bump @uifabricshared/foundation-compose to v1.12.18

## 0.21.30

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.6
- Bump @fluentui-react-native/tokens to v0.17.7
- Bump @uifabricshared/foundation-compose to v1.12.17

## 0.21.29

Tue, 01 Nov 2022 16:30:56 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.5

## 0.21.28

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.4
- Bump @fluentui-react-native/tokens to v0.17.6
- Bump @uifabricshared/foundation-compose to v1.12.16

## 0.21.27

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.3
- Bump @uifabricshared/foundation-compose to v1.12.15

## 0.21.26

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.2
- Bump @uifabricshared/foundation-compose to v1.12.14

## 0.21.25

Thu, 20 Oct 2022 18:30:02 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.1

## 0.21.24

Tue, 18 Oct 2022 04:06:27 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.0

## 0.21.23

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.15
- Bump @uifabricshared/foundation-compose to v1.12.13

## 0.21.22

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.9.3
- Bump @fluentui-react-native/interactive-hooks to v0.18.14
- Bump @fluentui-react-native/tokens to v0.17.5
- Bump @uifabricshared/foundation-compose to v1.12.12

## 0.21.21

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.13
- Bump @fluentui-react-native/tokens to v0.17.4
- Bump @uifabricshared/foundation-compose to v1.12.11

## 0.21.20

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.12
- Bump @fluentui-react-native/tokens to v0.17.3
- Bump @uifabricshared/foundation-compose to v1.12.10

## 0.21.19

Mon, 10 Oct 2022 23:26:12 GMT

### Patches

- Fix callout bug (email not defined)

## 0.21.18

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.11
- Bump @uifabricshared/foundation-compose to v1.12.9

## 0.21.17

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.10
- Bump @uifabricshared/foundation-compose to v1.12.8

## 0.21.16

Mon, 03 Oct 2022 16:40:48 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.4.2

## 0.21.15

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.9
- Bump @fluentui-react-native/tokens to v0.17.2
- Bump @uifabricshared/foundation-compose to v1.12.7

## 0.21.14

Fri, 30 Sep 2022 00:54:35 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.9.2
- Bump @fluentui-react-native/component-cache to v1.4.1
- Bump @fluentui-react-native/interactive-hooks to v0.18.8
- Bump @fluentui-react-native/tokens to v0.17.1
- Bump @uifabricshared/foundation-composable to v0.11.1
- Bump @uifabricshared/foundation-compose to v1.12.6
- Bump @uifabricshared/foundation-settings to v0.12.1

## 0.21.13

Mon, 26 Sep 2022 02:39:40 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.7

## 0.21.12

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.6
- Bump @fluentui-react-native/tokens to v0.17.0
- Bump @uifabricshared/foundation-compose to v1.12.5

## 0.21.11

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.5
- Bump @fluentui-react-native/tokens to v0.16.2
- Bump @uifabricshared/foundation-compose to v1.12.4

## 0.21.10

Wed, 14 Sep 2022 23:07:42 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.9.1
- Bump @fluentui-react-native/interactive-hooks to v0.18.4
- Bump @fluentui-react-native/tokens to v0.16.1
- Bump @uifabricshared/foundation-compose to v1.12.3

## 0.21.9

Tue, 06 Sep 2022 18:22:03 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.3

## 0.21.8

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.2
- Bump @uifabricshared/foundation-compose to v1.12.2

## 0.21.7

Fri, 05 Aug 2022 23:22:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.1

## 0.21.6

Fri, 29 Jul 2022 22:47:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.0

## 0.21.5

Fri, 29 Jul 2022 21:04:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.5

## 0.21.4

Thu, 28 Jul 2022 23:57:03 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.4

## 0.21.3

Tue, 26 Jul 2022 19:30:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.3
- Bump @uifabricshared/foundation-compose to v1.12.1

## 0.21.2

Mon, 25 Jul 2022 21:27:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.2

## 0.21.1

Sat, 23 Jul 2022 00:28:48 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.1

## 0.21.0

Thu, 14 Jul 2022 18:09:50 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.9.0
- Bump @fluentui-react-native/component-cache to v1.4.0
- Bump @fluentui-react-native/interactive-hooks to v0.17.0
- Bump @fluentui-react-native/tokens to v0.16.0
- Bump @uifabricshared/foundation-composable to v0.11.0
- Bump @uifabricshared/foundation-compose to v1.12.0
- Bump @uifabricshared/foundation-settings to v0.12.0

## 0.20.10

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.5
- Bump @fluentui-react-native/tokens to v0.15.1
- Bump @uifabricshared/foundation-compose to v1.11.23

## 0.20.9

Thu, 07 Jul 2022 21:24:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.4
- Bump @fluentui-react-native/tokens to v0.15.0

## 0.20.8

Thu, 16 Jun 2022 17:09:27 GMT

### Patches

- apple: remove unneccesary build settings from podspec (sanajmi@microsoft.com)

## 0.20.7

Mon, 13 Jun 2022 23:58:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.3

## 0.20.6

Mon, 06 Jun 2022 19:20:10 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.2

## 0.20.5

Thu, 26 May 2022 21:22:22 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.1

## 0.20.4

Thu, 26 May 2022 00:33:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.0

## 0.20.3

Wed, 25 May 2022 18:43:08 GMT

### Patches

- beachball sync (krsiler@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.15.10
- Bump @fluentui-react-native/tokens to v0.14.0
- Bump @uifabricshared/foundation-compose to v1.11.22

## 0.20.2

Sat, 21 May 2022 16:18:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.8
- Bump @fluentui-react-native/tokens to v0.12.2

## 0.20.1

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.7
- Bump @fluentui-react-native/tokens to v0.12.1
- Bump @uifabricshared/foundation-compose to v1.11.20

## 0.20.0

Tue, 10 May 2022 20:49:25 GMT

### Minor changes

- Add doNotTakePointerCapture prop to Callout interface (patboyd@microsoft.com)

## 0.19.46

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.6
- Bump @fluentui-react-native/tokens to v0.12.0

## 0.19.45

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.5
- Bump @fluentui-react-native/tokens to v0.11.11
- Bump @uifabricshared/foundation-compose to v1.11.19

## 0.19.44

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.4
- Bump @fluentui-react-native/tokens to v0.11.10
- Bump @uifabricshared/foundation-compose to v1.11.18

## 0.19.43

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.3
- Bump @uifabricshared/foundation-compose to v1.11.17

## 0.19.42

Tue, 19 Apr 2022 16:54:55 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.2
- Bump @uifabricshared/foundation-compose to v1.11.16

## 0.19.41

Mon, 18 Apr 2022 17:51:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.1

## 0.19.40

Wed, 13 Apr 2022 23:44:28 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.0

## 0.19.39

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.8
- Bump @uifabricshared/foundation-compose to v1.11.15

## 0.19.38

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.7
- Bump @uifabricshared/foundation-compose to v1.11.14

## 0.19.37

Thu, 31 Mar 2022 07:27:47 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.8.5
- Bump @fluentui-react-native/component-cache to v1.3.2
- Bump @fluentui-react-native/interactive-hooks to v0.14.6
- Bump @fluentui-react-native/tokens to v0.11.9
- Bump @uifabricshared/foundation-composable to v0.10.3
- Bump @uifabricshared/foundation-compose to v1.11.13
- Bump @uifabricshared/foundation-settings to v0.11.3

## 0.19.36

Mon, 28 Mar 2022 15:02:37 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.5

## 0.19.35

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.4
- Bump @uifabricshared/foundation-compose to v1.11.12

## 0.19.34

Mon, 21 Mar 2022 01:47:54 GMT

### Patches

- width -> maxWidth (sanajmi@microsoft.com)

## 0.19.33

Fri, 18 Mar 2022 07:19:17 GMT

### Patches

- ContextualMenu macOS: Improve lifecycle management (sanajmi@microsoft.com)

## 0.19.32

Fri, 11 Mar 2022 00:34:53 GMT

### Patches

- ContextualMenu macOS: Focus on menu rather than first menu item (sanajmi@microsoft.com)

## 0.19.31

Mon, 07 Mar 2022 19:15:33 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.8.4
- Bump @fluentui-react-native/interactive-hooks to v0.14.3
- Bump @fluentui-react-native/tokens to v0.11.8

## 0.19.30

Fri, 04 Mar 2022 23:43:10 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.2

## 0.19.29

Thu, 03 Mar 2022 20:20:09 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.1
- Bump @fluentui-react-native/tokens to v0.11.7
- Bump @uifabricshared/foundation-compose to v1.11.11

## 0.19.28

Tue, 01 Mar 2022 20:18:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.0

## 0.19.27

Fri, 18 Feb 2022 23:27:11 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.8.3
- Bump @fluentui-react-native/interactive-hooks to v0.13.3
- Bump @fluentui-react-native/tokens to v0.11.6

## 0.19.26

Thu, 17 Feb 2022 02:13:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.2

## 0.19.25

Thu, 17 Feb 2022 01:22:02 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.1
- Bump @uifabricshared/foundation-compose to v1.11.10

## 0.19.24

Thu, 10 Feb 2022 17:13:16 GMT

### Patches

- macOS: Add Childwindow support (sanajmi@microsoft.com)

## 0.19.23

Wed, 09 Feb 2022 20:14:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.0

## 0.19.22

Wed, 02 Feb 2022 02:29:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.12.2
- Bump @uifabricshared/foundation-compose to v1.11.9

## 0.19.21

Fri, 28 Jan 2022 20:52:39 GMT

### Patches

- ContextualMenu macOS: fix focus shifting on click (sanajmi@microsoft.com)

## 0.19.20

Wed, 26 Jan 2022 20:31:04 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.12.1

## 0.19.19

Wed, 26 Jan 2022 17:02:27 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.12.0

## 0.19.18

Tue, 25 Jan 2022 21:55:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.15

## 0.19.17

Tue, 25 Jan 2022 16:48:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.14

## 0.19.16

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.13
- Bump @uifabricshared/foundation-compose to v1.11.8

## 0.19.15

Fri, 14 Jan 2022 01:00:01 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/interactive-hooks to v0.11.12
- Bump @fluentui-react-native/tokens to v0.11.5
- Bump @uifabricshared/foundation-compose to v1.11.7

## 0.19.14

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.11
- Bump @fluentui-react-native/tokens to v0.11.4
- Bump @uifabricshared/foundation-compose to v1.11.6

## 0.19.13

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.10
- Bump @uifabricshared/foundation-compose to v1.11.5

## 0.19.12

Wed, 05 Jan 2022 23:53:54 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.9

## 0.19.11

Thu, 23 Dec 2021 02:03:45 GMT

### Patches

- Fix RTL for ContextualMenu on macOS (sanajmi@microsoft.com)

## 0.19.10

Tue, 21 Dec 2021 20:56:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.8

## 0.19.9

Mon, 20 Dec 2021 22:56:00 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.8.2
- Bump @fluentui-react-native/component-cache to v1.3.1
- Bump @fluentui-react-native/interactive-hooks to v0.11.7
- Bump @fluentui-react-native/tokens to v0.11.3
- Bump @uifabricshared/foundation-composable to v0.10.2
- Bump @uifabricshared/foundation-compose to v1.11.4
- Bump @uifabricshared/foundation-settings to v0.11.2

## 0.19.8

Sun, 19 Dec 2021 05:07:36 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.6

## 0.19.7

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.5
- Bump @fluentui-react-native/tokens to v0.11.2
- Bump @uifabricshared/foundation-composable to v0.10.1
- Bump @uifabricshared/foundation-compose to v1.11.3
- Bump @uifabricshared/foundation-settings to v0.11.1

## 0.19.6

Fri, 17 Dec 2021 22:42:38 GMT

### Patches

- remove carbon header (sanajmi@microsoft.com)

## 0.19.5

Fri, 17 Dec 2021 22:06:58 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.4

## 0.19.4

Fri, 17 Dec 2021 19:53:21 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.3

## 0.19.3

Fri, 17 Dec 2021 18:39:08 GMT

### Patches

- Documentation fixes (sanajmi@microsoft.com)

## 0.19.2

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.2
- Bump @uifabricshared/foundation-compose to v1.11.2

## 0.19.1

Thu, 16 Dec 2021 19:10:30 GMT

### Patches

- Add up/down arrow key support to macOS ContextualMenu (sanajmi@microsoft.com)
- remove focus style overrides for macOS contextual menu items (sanajmi@microsoft.com)
- Rename Jest snapshots to be platform agnostic (sanajmi@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.8.1
- Bump @fluentui-react-native/interactive-hooks to v0.11.1
- Bump @fluentui-react-native/tokens to v0.11.1
- Bump @uifabricshared/foundation-compose to v1.11.1

## 0.19.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/tokens to v0.11.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.3.0 (afoxman@microsoft.com)
- Bump @uifabricshared/foundation-compose to v1.11.0 (afoxman@microsoft.com)
- Bump @uifabricshared/foundation-composable to v0.10.0 (afoxman@microsoft.com)
- Bump @uifabricshared/foundation-settings to v0.11.0 (afoxman@microsoft.com)

## 0.18.1

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.22 (67026167+chiuam@users.noreply.github.com)

## 0.18.0

Mon, 08 Nov 2021 20:52:15 GMT

### Minor changes

- Added macOS support (sanajmi@microsoft.com)

### Patches

- Bump macOS minimum version to 10.15 (sanajmi@microsoft.com)
- Use "FRN" prefix over "RCT" for macOS Callout native code (sanajmi@microsoft.com)

## 0.17.29

Mon, 01 Nov 2021 18:53:37 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.53 (sanajmi@microsoft.com)

## 0.17.28

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.10.2 (ruaraki@microsoft.com)

## 0.17.27

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.51 (ruaraki@microsoft.com)

## 0.17.26

Tue, 19 Oct 2021 20:23:36 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.10.1 (ruaraki@microsoft.com)

## 0.17.25

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.18 (ruaraki@microsoft.com)

## 0.17.24

Fri, 01 Oct 2021 17:52:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.48 (ruaraki@microsoft.com)

## 0.17.23

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.17.22

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- adding an adapter for macOS (67026167+chiuam@users.noreply.github.com)

## 0.17.21

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.45 (ruaraki@microsoft.com)

## 0.17.20

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.14 (ruaraki@microsoft.com)

## 0.17.19

Thu, 09 Sep 2021 22:12:19 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.13 (ruaraki@microsoft.com)

## 0.17.18

Thu, 09 Sep 2021 20:03:01 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.12 (ruaraki@microsoft.com)

## 0.17.17

Thu, 26 Aug 2021 21:02:08 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.40 (ruaraki@microsoft.com)

## 0.17.16

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- fix text truncation for radio button (67026167+chiuam@users.noreply.github.com)

## 0.17.15

Wed, 25 Aug 2021 21:36:58 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.38 (sanajmi@microsoft.com)

## 0.17.14

Tue, 24 Aug 2021 18:08:30 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.37 (sanajmi@microsoft.com)

## 0.17.13

Mon, 23 Aug 2021 23:35:47 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.9.20 (dake.3601@gmail.com)

## 0.17.12

Thu, 19 Aug 2021 18:31:21 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.9.19 (ruaraki@microsoft.com)

## 0.17.11

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.9 (ruaraki@microsoft.com)

## 0.17.10

Wed, 18 Aug 2021 20:17:46 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.33 (ruaraki@microsoft.com)

## 0.17.9

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.17.8

Thu, 12 Aug 2021 17:23:44 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.7 (ruaraki@microsoft.com)

## 0.17.7

Tue, 10 Aug 2021 21:12:30 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.6 (ruaraki@microsoft.com)

## 0.17.6

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.29 (ruaraki@microsoft.com)

## 0.17.5

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.4 (ruaraki@microsoft.com)

## 0.17.4

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.17.3

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.2 (ruaraki@microsoft.com)

## 0.17.2

Fri, 06 Aug 2021 00:36:02 GMT

### Patches

- Bump @uifabricshared/foundation-compose to v1.10.1 (ruaraki@microsoft.com)

## 0.17.1

Wed, 04 Aug 2021 16:54:20 GMT

### Patches

- move experimental Text to be written as compressible (jasonmo@microsoft.com)

## 0.17.0

Wed, 04 Aug 2021 06:26:25 GMT

### Minor changes

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @fluentui-react-native/component-cache to v1.2.3 (67026167+chiuam@users.noreply.github.com)
- Bump @uifabricshared/foundation-compose to v1.10.0 (67026167+chiuam@users.noreply.github.com)
- Bump @uifabricshared/foundation-settings to v0.10.0 (67026167+chiuam@users.noreply.github.com)
- Bump @uifabricshared/foundation-composable to v0.9.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.23 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/tokens to v0.9.13 (67026167+chiuam@users.noreply.github.com)

## 0.16.11

Tue, 03 Aug 2021 23:48:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.22 (jasonmo@microsoft.com)

## 0.16.10

Tue, 03 Aug 2021 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.21 (jasonmo@microsoft.com)

## 0.16.9

Fri, 30 Jul 2021 19:17:43 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.20 (email not defined)

## 0.16.8

Thu, 29 Jul 2021 17:53:12 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.19 (jasonmo@microsoft.com)

## 0.16.7

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.16.6

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.16.5

Sun, 25 Jul 2021 16:30:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.16 (email not defined)

## 0.16.1

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.16.0

Wed, 21 Jul 2021 21:46:12 GMT

### Minor changes

- Add dismiss behaviors and appropriate test page changes (ppatboyd@outlook.com)

## 0.15.0

Mon, 21 Jun 2021 20:20:18 GMT

### Minor changes

- Callout anchoring: add string as a property type for the target property (ppatboyd@outlook.com)

## 0.14.6

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to components, run (ruaraki@microsoft.com)

## 0.14.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

### Patches

- Base theme on macOS changed to apple theme (saadnajmi2@gmail.com)

## 0.13.2

Mon, 01 Mar 2021 22:53:12 GMT

### Patches

- Update deps (warleu@microsoft.com)

## 0.13.0

Wed, 13 Jan 2021 20:04:26 GMT

### Minor changes

- update FUA version for button (67026167+chiuam@users.noreply.github.com)

## 0.12.0

Fri, 23 Oct 2020 22:27:37 GMT

### Minor changes

- RNIcon feature (warleu@microsoft.com)

## 0.11.21

Mon, 19 Oct 2020 22:06:02 GMT

### Patches

- rework theme usage in tester (jasonmo@microsoft.com)

## 0.11.14

Fri, 25 Sep 2020 19:21:43 GMT

### Patches

- Update react-native-win32 versions - enable logbox (acoates-ms@noreply.github.com)

## 0.11.10

Tue, 25 Aug 2020 21:17:13 GMT

### Patches

- add native component cache for consolidating requireNativeComponent calls (jasonmo@microsoft.com)

## 0.11.8

Mon, 17 Aug 2020 22:08:34 GMT

### Patches

- fix dependency errors (jasonmo@microsoft.com)

## 0.11.4

Tue, 11 Aug 2020 19:53:33 GMT

### Patches

- Add missing deps (rezha@microsoft.com)

## 0.11.0

Sat, 01 Aug 2020 00:34:34 GMT

### Minor changes

- specify types for tests (krsiler@microsoft.com)

## 0.10.5

Thu, 23 Jul 2020 21:28:55 GMT

### Patches

- manually update versions (taamireh@microsoft.com)

## 0.10.0

Fri, 26 Jun 2020 18:58:23 GMT

### Minor changes

- Expose Callout property isBeakVisible (ppatboyd@outlook.com)

## 0.9.2

Wed, 17 Jun 2020 05:00:56 GMT

### Patches

- add memo-cache package and consume it in the core framework (jasonmo@microsoft.com)

## 0.9.0

Tue, 16 Jun 2020 23:13:19 GMT

### Minor changes

- Add onRestoreFocus callback and improve test page capabilities (ppatboyd@outlook.com)

## 0.8.0

Fri, 12 Jun 2020 03:17:59 GMT

### Minor changes

- use findNodeHandle to avoid serializing refobject (ppatboyd@outlook.com)

## 0.7.3

Tue, 09 Jun 2020 17:39:01 GMT

### Patches

- switch dependencies to use greater than semver until we reach 1.0.0 (jasonmo@microsoft.com)

## 0.7.0

Fri, 05 Jun 2020 22:02:58 GMT

### Minor changes

- Add setInitialFocus prop (ppatboyd@outlook.com)

## 0.6.13

Tue, 19 May 2020 23:37:15 GMT

### Patches

- Adding testID (safreibe@microsoft.com)

## 0.6.11

Tue, 19 May 2020 20:06:57 GMT

### Patches

- 📦 Update package descriptions (email not defined)

## 0.6.3

Mon, 11 May 2020 20:15:56 GMT

### Patches

- bump react native win32 version to 0.62 and pull in matching tester (jasonmo@microsoft.com)

## 0.6.0

Fri, 01 May 2020 23:02:06 GMT

### Minor changes

- use findNodeHandle to avoid serializing refobject (ppatboyd@outlook.com)

## 0.5.0

Fri, 01 May 2020 00:23:50 GMT

### Minor changes

- Add accessibility props and max width/height props to Callout (ppatboyd@outlook.com)

## 0.4.7

Fri, 24 Apr 2020 19:41:08 GMT

### Patches

- more package version updates (jasonmo@microsoft.com)

## 0.4.6

Fri, 24 Apr 2020 19:11:27 GMT

### Patches

- renormalize files (jasonmo@microsoft.com)

## 0.4.5

Fri, 24 Apr 2020 17:13:37 GMT

### Patches

- Dont import \* from react-native (acoates@microsoft.com)

## 0.4.1

Tue, 21 Apr 2020 00:41:10 GMT

### Patches

- update beachball hook to use new prepublish strategy (jasonmo@microsoft.com)

## 0.4.0

Fri, 17 Apr 2020 22:36:03 GMT

### Minor changes

- yarn.lock (warleu@microsoft.com)

## 0.3.4

Thu, 16 Apr 2020 23:57:38 GMT

### Patches

- publish with correct main/module references (jasonmo@microsoft.com)

## 0.3.0

Thu, 09 Apr 2020 18:39:15 GMT

### Minor changes

- Add ondismiss and onshow callbacks (ppatboyd@outlook.com)

## 0.2.3

Fri, 03 Apr 2020 20:40:51 GMT

### Patches

- add some configuration versatility (jasonmo@microsoft.com)

## 0.2.1

Mon, 30 Mar 2020 16:27:00 GMT

### Patches

- Update main attribute to specify TypeScript index file. (kinhln@microsoft.com)

## 0.2.0

Fri, 27 Mar 2020 04:10:56 GMT

### Minor changes

- Create simple FluentUI callout component (ppatboyd@outlook.com)
