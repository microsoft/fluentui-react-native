# Change Log - @fluentui-react-native/focus-zone

## 0.23.15

### Patch Changes

- Updated dependencies [cbb2b4b]
- Updated dependencies [cbb2b4b]
- Updated dependencies [6a3ac91]
  - @fluentui-react-native/native-core@0.3.0

## 0.23.14

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/native-core@0.2.6

## 0.23.13

### Patch Changes

- @fluentui-react-native/native-core@0.2.5

## 0.23.12

### Patch Changes

- Updated dependencies [25b6af6]
  - @fluentui-react-native/native-core@0.2.4

## 0.23.11

### Patch Changes

- Updated dependencies [24d3972]
- Updated dependencies [c10baa5]
  - @fluentui-react-native/native-core@0.2.3

## 0.23.10

### Patch Changes

- @fluentui-react-native/native-core@0.2.2

## 0.23.9

### Patch Changes

- Updated dependencies [8574d22]
  - @fluentui-react-native/native-core@0.2.1

## 0.23.8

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

## 0.23.7

### Patch Changes

- c547395: Move Callout and FocusZone implementations into native-core and retain the existing packages as JS-only compatibility shims under packages/shim. Native applications must directly depend on native-core and regenerate native autolinking/Pods; macOS now uses the shared FRNNativeCore pod and Windows uses one Fabric library for both components. Public APIs and native registration names are unchanged.
- c547395: Isolate the existing Callout and FocusZone JavaScript wrappers under native-core/legacy instead of the package root. Compatibility shims retain their exports through this submodule; native implementations and codegen specifications are unchanged.
- Updated dependencies [c547395]
- Updated dependencies [c547395]
- Updated dependencies [c547395]
  - @fluentui-react-native/native-core@0.1.0

## 0.23.6

### Patch Changes

- bc0ba37: Fix Windows Fabric FocusZone Shift+Tab traversal when the zone is a first child so backward navigation cannot re-enter the zone or jump to a later sibling.
- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1
  - @fluentui-react-native/interactive-hooks@0.28.11

## 0.23.5

### Patch Changes

- 5b3f74c: Add the native macOS and Windows implementations, explicit native build
  verification, and prebuilt-only Storybook PR pipeline integration for the
  desktop-driver package. Keep the FocusZone Windows WinMD compatible with the
  consuming Storybook application's target SDK.
- 65245b4: Add ref-backed focus targets and cancellable focus requests, shared focusable pressable behavior, live focused-owner modality subscriptions, and shared-controller popup input boundaries. Migrate agentic components and commit TabList eligibility before requesting native focus. Preserve native activation, adapt unidentified Win32 key codes without duplicate presses, and expose Toggle/Select accessibility actions. Add owned targeted native focus qualification through smoke story/tag selectors.
  
  Keep the focusable pressable implementation native-only so React-only Framework Base consumers can load the generic entrypoint without importing the React Native runtime.
  
  Separate native keyboard press cleanup from activation pairing, preserving macOS keydown activation and clearing pressed feedback after interruption, blur, disable, or target replacement. Centralize endpoint-specific accessibility action contracts in Framework Base, and execute shared focus stories on macOS with narrowly scoped Windows-only pointer assertions.
  
  Carry owned modifier state on macOS native input events so rapid WebDriver chords such as Shift+Tab are delivered correctly.
  
  Clarify that FocusZone uses geometric directional navigation on macOS, while Windows and Win32 opt into geometry with use2DNavigation.
  
  Coalesce same-instance callback-ref handoffs without changing snapshots or mount generations, while rejecting detached-target activation immediately. Track repeated native key events separately from held physical keys so a single modifier release cannot leave later input modified.
- 65245b4: Use native focus visuals on all platforms by default while retaining the custom
  FocusVisual implementation behind a shared evaluation switch. Require React
  Native Windows 0.81.35 or newer for the native focus visual crash fix.
  Refresh the Windows Callout and FocusZone NuGet locks to the same runtime version.
- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0
  - @fluentui-react-native/interactive-hooks@0.28.10

## 0.23.4

### Patch Changes

- 1ffcfa3: Convert FocusZone to an unstyled phased primitive and add package-owned macOS and Windows Fabric implementations alongside Paper.

## 0.23.3

### Patch Changes

- @uifabricshared/foundation-composable@0.15.3
- @uifabricshared/foundation-settings@0.16.9
- @fluentui-react-native/interactive-hooks@0.28.9

## 0.23.2

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [cbd319c]
  - @uifabricshared/foundation-composable@0.15.2
  - @uifabricshared/foundation-settings@0.16.8
  - @fluentui-react-native/adapters@0.15.1
  - @fluentui-react-native/interactive-hooks@0.28.8

## 0.23.1

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [778d82b]
  - @uifabricshared/foundation-settings@0.16.7
  - @uifabricshared/foundation-composable@0.15.1
  - @fluentui-react-native/interactive-hooks@0.28.7

## 0.23.0

### Minor Changes

- e2a4065: rework framework rendering to prepare for new component structure

### Patch Changes

- 801d8b1: Switch to the released typescript 7
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes
- Updated dependencies [801d8b1]
- Updated dependencies [e2a4065]
- Updated dependencies [5b5afea]
- Updated dependencies [9d2bb3e]
  - @uifabricshared/foundation-composable@0.15.0
  - @uifabricshared/foundation-settings@0.16.6
  - @fluentui-react-native/interactive-hooks@0.28.6
  - @fluentui-react-native/adapters@0.15.0

## 0.22.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @uifabricshared/foundation-composable@0.14.5
  - @uifabricshared/foundation-settings@0.16.5
  - @fluentui-react-native/interactive-hooks@0.28.5
  - @fluentui-react-native/adapters@0.14.5

## 0.22.4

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
  - @fluentui-react-native/interactive-hooks@0.28.4
  - @fluentui-react-native/adapters@0.14.4

## 0.22.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @uifabricshared/foundation-composable@0.14.3
  - @uifabricshared/foundation-settings@0.16.3
  - @fluentui-react-native/interactive-hooks@0.28.3
  - @fluentui-react-native/adapters@0.14.3

## 0.22.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @uifabricshared/foundation-composable@0.14.2
  - @uifabricshared/foundation-settings@0.16.2
  - @fluentui-react-native/interactive-hooks@0.28.2
  - @fluentui-react-native/adapters@0.14.2

## 0.22.1

### Patch Changes

- f72b43a: Fix codegen definitions for native components in repo
- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @uifabricshared/foundation-composable@0.14.1
  - @uifabricshared/foundation-settings@0.16.1
  - @fluentui-react-native/interactive-hooks@0.28.1
  - @fluentui-react-native/adapters@0.14.1

## 0.22.0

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
- Updated dependencies [d1d8c26]
  - @fluentui-react-native/adapters@0.14.0
  - @fluentui-react-native/interactive-hooks@0.28.0
  - @uifabricshared/foundation-composable@0.14.0
  - @uifabricshared/foundation-settings@0.16.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:43 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.21.10

Tue, 05 Aug 2025 18:50:43 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.21.4

Tue, 15 Jul 2025 23:27:13 GMT

### Patches

- fix repo linting with new configs and version, fixing linting errors as well (jasonmo@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)

## 0.21.1

Thu, 10 Jul 2025 19:20:22 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.21.0

Mon, 10 Mar 2025 18:14:09 GMT

### Minor changes

- Add static typing to the FocusZoneNativeComponent defaultTabbableElement type for fabric usage of the id/nativeID string type (patboyd@microsoft.com)

## 0.20.0

Fri, 07 Mar 2025 17:23:29 GMT

### Minor changes

- Expand defaultTabbableElement to accept a string corresponding a child element's nativeID (patboyd@microsoft.com)

## 0.19.6

Wed, 29 Jan 2025 23:43:55 GMT

### Patches

- fix tsconfig for jest types (sanajmi@microsoft.com)
- Fix TextInput focus when inside a FocusZone (nakambo@microsoft.com)

## 0.19.2

Sat, 27 Jul 2024 06:54:11 GMT

### Patches

- [Mac] [Focus Zone] Restore broken direction = none functionality (nakambo@microsoft.com)

## 0.19.1

Fri, 26 Jul 2024 16:00:07 GMT

### Patches

- [Mac] [Focus Zone] Tweak tab\shift behavior (nakambo@microsoft.com)

## 0.19.0

Wed, 24 Jul 2024 16:32:59 GMT

### Minor changes

- Implementation of FocusZone navigationOrderInRenderOrder for MacOS (patboyd@microsoft.com)

## 0.18.0

Tue, 23 Jul 2024 16:56:54 GMT

### Minor changes

- Implement Focus Zone circular navigation and tab key behaviors for macOS (nakambo@microsoft.com)

## 0.17.1

Mon, 15 Apr 2024 21:31:44 GMT

### Patches

- Ensure build output has the generated view configs (30809111+acoates-ms@users.noreply.github.com)

## 0.17.0

Thu, 11 Apr 2024 18:08:38 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.16.15

Fri, 29 Mar 2024 18:07:00 GMT

### Patches

- Use codegenNativeComponent so JS View configs can be generated for all native components (30809111+acoates-ms@users.noreply.github.com)

## 0.16.13

Fri, 15 Mar 2024 16:26:19 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.16.10

Fri, 01 Mar 2024 20:39:11 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.16.9

Fri, 23 Feb 2024 03:22:29 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.26.0

## 0.16.8

Thu, 22 Feb 2024 23:27:45 GMT

### Patches

- Rework package json version notation (rofang@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.25.8

## 0.16.7

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.7

## 0.16.6

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.6

## 0.16.5

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.5

## 0.16.4

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.4

## 0.16.3

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.3

## 0.16.2

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.2

## 0.16.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.25.1

## 0.16.0

Thu, 09 Nov 2023 02:39:09 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/component-cache to v1.6.0
- Bump @fluentui-react-native/interactive-hooks to v0.25.0
- Bump @uifabricshared/foundation-composable to v0.12.3
- Bump @uifabricshared/foundation-settings to v0.14.0

## 0.15.0

Tue, 07 Nov 2023 20:20:34 GMT

### Minor changes

- Adding style prop on FocusZone (safreibe@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.24.12

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)

## 0.13.3

Tue, 31 Oct 2023 19:11:10 GMT

### Patches

- Fix keyboarding behavior (ruaraki@microsoft.com)

## 0.13.2

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.10

## 0.13.1

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.9

## 0.13.0

Tue, 17 Oct 2023 19:21:23 GMT

### Minor changes

- Adding prop in FocusZone to configure tab key navigation (safreibe@microsoft.com)

## 0.12.10

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.8

## 0.12.9

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.7

## 0.12.8

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.6
- Bump @uifabricshared/foundation-composable to v0.12.2
- Bump @uifabricshared/foundation-settings to v0.13.2

## 0.12.7

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.5

## 0.12.6

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.4

## 0.12.5

Mon, 10 Jul 2023 17:25:04 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.5.1

## 0.12.4

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.3

## 0.12.3

Mon, 19 Jun 2023 18:37:35 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.2

## 0.12.2

Sat, 17 Jun 2023 00:00:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.1

## 0.12.1

Mon, 12 Jun 2023 17:46:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.24.0
- Bump @uifabricshared/foundation-composable to v0.12.1
- Bump @uifabricshared/foundation-settings to v0.13.1

## 0.12.0

Mon, 05 Jun 2023 19:26:23 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.5.0
- Bump @fluentui-react-native/interactive-hooks to v0.23.0
- Bump @uifabricshared/foundation-composable to v0.12.0
- Bump @uifabricshared/foundation-settings to v0.13.0

## 0.11.43

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.31

## 0.11.42

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.30

## 0.11.41

Mon, 10 Apr 2023 19:48:24 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.29

## 0.11.40

Thu, 23 Mar 2023 20:49:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.28

## 0.11.39

Tue, 21 Mar 2023 21:53:47 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.22.27

## 0.11.38

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.26

## 0.11.37

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.25

## 0.11.36

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.24

## 0.11.35

Sat, 04 Mar 2023 00:02:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.23

## 0.11.34

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.22

## 0.11.33

Tue, 28 Feb 2023 21:34:10 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.21

## 0.11.32

Fri, 24 Feb 2023 20:39:58 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/component-cache to v1.4.4
- Bump @fluentui-react-native/interactive-hooks to v0.22.20
- Bump @uifabricshared/foundation-composable to v0.11.3
- Bump @uifabricshared/foundation-settings to v0.12.3

## 0.11.31

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.19

## 0.11.30

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.18

## 0.11.29

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.17

## 0.11.28

Thu, 02 Feb 2023 01:29:39 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.16

## 0.11.27

Wed, 01 Feb 2023 22:33:15 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/component-cache to v1.4.3
- Bump @fluentui-react-native/interactive-hooks to v0.22.15
- Bump @uifabricshared/foundation-composable to v0.11.2
- Bump @uifabricshared/foundation-settings to v0.12.2

## 0.11.26

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.14

## 0.11.25

Wed, 25 Jan 2023 21:31:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.13

## 0.11.24

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.12

## 0.11.23

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.11

## 0.11.22

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.10

## 0.11.21

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.9

## 0.11.20

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.8

## 0.11.19

Wed, 04 Jan 2023 16:55:53 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.7

## 0.11.18

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.6

## 0.11.17

Fri, 30 Dec 2022 03:49:05 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.5

## 0.11.16

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.4

## 0.11.15

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.3

## 0.11.14

Tue, 27 Dec 2022 10:18:14 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.2

## 0.11.13

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.1

## 0.11.12

Fri, 09 Dec 2022 05:23:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.22.0

## 0.11.11

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.5

## 0.11.10

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.4

## 0.11.9

Thu, 01 Dec 2022 03:12:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.3

## 0.11.8

Wed, 30 Nov 2022 21:33:19 GMT

### Patches

- Update jest configs for ContextualMenu, FocusTrapZone, FocusZone (sanajmi@microsoft.com)

## 0.11.7

Mon, 28 Nov 2022 11:51:05 GMT

### Patches

- FocusZone (macOS): move focus between first responders instead of key views (sanajmi@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.21.2

## 0.11.6

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.1

## 0.11.5

Sun, 13 Nov 2022 09:17:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.21.0

## 0.11.4

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.20.2

## 0.11.3

Fri, 11 Nov 2022 01:02:57 GMT

### Patches

- FocusZone (macOS): Ensure we passthrough unhandled keyboard events (sanajmi@microsoft.com)

## 0.11.2

Thu, 10 Nov 2022 02:05:55 GMT

### Patches

- Fix infinite loop in ContextualMenu (email not defined)

## 0.11.1

Wed, 09 Nov 2022 22:52:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.20.1

## 0.11.0

Tue, 08 Nov 2022 22:18:43 GMT

### Minor changes

- update @office-iss/react-native-win32 to 0.68.8 (krsiler@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.20.0

## 0.10.35

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.7

## 0.10.34

Mon, 07 Nov 2022 21:42:58 GMT

### Patches

- Fix infinite loop in ContextualMenu (email not defined)

## 0.10.33

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.6

## 0.10.32

Wed, 02 Nov 2022 00:59:45 GMT

### Patches

- Undo workaround needed for old haul polyfill (sanajmi@microsoft.com)

## 0.10.31

Tue, 01 Nov 2022 16:30:56 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.5

## 0.10.30

Thu, 27 Oct 2022 21:01:42 GMT

### Patches

- FocusZone (macOS): New prop to ignore OS keyboard shortcut preference (sanajmi@microsoft.com)

## 0.10.29

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.4

## 0.10.28

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.3

## 0.10.27

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.2

## 0.10.26

Thu, 20 Oct 2022 19:21:06 GMT

### Patches

- FocusZone (macOS): Fix RTL bug (sanajmi@microsoft.com)

## 0.10.25

Thu, 20 Oct 2022 18:30:02 GMT

### Patches

- FocusZone (macOS): Calculate distance from origin (sanajmi@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.19.1

## 0.10.24

Tue, 18 Oct 2022 04:06:27 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.19.0

## 0.10.23

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.15

## 0.10.22

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.14

## 0.10.21

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.13

## 0.10.20

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.12

## 0.10.19

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.11

## 0.10.18

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.10

## 0.10.17

Mon, 03 Oct 2022 16:40:48 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.4.2

## 0.10.16

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.9

## 0.10.15

Fri, 30 Sep 2022 00:54:35 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.4.1
- Bump @fluentui-react-native/interactive-hooks to v0.18.8
- Bump @uifabricshared/foundation-composable to v0.11.1
- Bump @uifabricshared/foundation-settings to v0.12.1

## 0.10.14

Mon, 26 Sep 2022 02:39:40 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.7

## 0.10.13

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.6

## 0.10.12

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.5

## 0.10.11

Wed, 14 Sep 2022 23:07:41 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.4

## 0.10.10

Fri, 09 Sep 2022 21:53:29 GMT

### Patches

- (macOS) Fix bug when FocusZone wraps a ScrollView (sanajmi@microsoft.com)

## 0.10.9

Tue, 06 Sep 2022 18:22:03 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.3

## 0.10.8

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.2

## 0.10.7

Fri, 05 Aug 2022 23:22:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.1

## 0.10.6

Fri, 29 Jul 2022 22:47:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.18.0

## 0.10.5

Fri, 29 Jul 2022 21:04:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.5

## 0.10.4

Thu, 28 Jul 2022 23:57:03 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.4

## 0.10.3

Tue, 26 Jul 2022 19:30:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.3

## 0.10.2

Mon, 25 Jul 2022 21:27:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.2

## 0.10.1

Sat, 23 Jul 2022 00:28:48 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.17.1

## 0.10.0

Thu, 14 Jul 2022 18:09:51 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.4.0
- Bump @fluentui-react-native/interactive-hooks to v0.17.0
- Bump @uifabricshared/foundation-composable to v0.11.0
- Bump @uifabricshared/foundation-settings to v0.12.0

## 0.9.35

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.5

## 0.9.34

Thu, 07 Jul 2022 21:24:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.4

## 0.9.33

Thu, 16 Jun 2022 17:09:28 GMT

### Patches

- apple: remove unneccesary build settings from podspec (sanajmi@microsoft.com)

## 0.9.32

Mon, 13 Jun 2022 23:58:18 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.3

## 0.9.31

Mon, 06 Jun 2022 19:20:10 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.2

## 0.9.30

Thu, 26 May 2022 21:22:22 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.1

## 0.9.29

Thu, 26 May 2022 00:33:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.16.0

## 0.9.28

Wed, 25 May 2022 18:43:09 GMT

### Patches

- beachball sync (krsiler@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.15.10

## 0.9.27

Sat, 21 May 2022 16:18:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.8

## 0.9.26

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.7

## 0.9.25

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.6

## 0.9.24

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.5

## 0.9.23

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.4

## 0.9.22

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.3

## 0.9.21

Tue, 19 Apr 2022 16:54:55 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.2

## 0.9.20

Mon, 18 Apr 2022 17:51:06 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.1

## 0.9.19

Wed, 13 Apr 2022 23:44:28 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.15.0

## 0.9.18

Tue, 12 Apr 2022 21:53:04 GMT

### Patches

- Scroll scrollView when Focus moves out of viewport (sanajmi@microsoft.com)

## 0.9.17

Tue, 12 Apr 2022 00:35:08 GMT

### Patches

- Add support for nested focus zones (sanajmi@microsoft.com)

## 0.9.16

Fri, 08 Apr 2022 18:53:11 GMT

### Patches

- Handle FocusZone edge cases (amchiu@microsoft.com)

## 0.9.15

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.8

## 0.9.14

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.7

## 0.9.13

Thu, 31 Mar 2022 07:27:47 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/component-cache to v1.3.2
- Bump @fluentui-react-native/interactive-hooks to v0.14.6
- Bump @uifabricshared/foundation-composable to v0.10.3
- Bump @uifabricshared/foundation-settings to v0.11.3

## 0.9.12

Mon, 28 Mar 2022 15:02:37 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.5

## 0.9.11

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.4

## 0.9.10

Mon, 21 Mar 2022 01:47:54 GMT

### Patches

- Fix typo (sanajmi@microsoft.com)

## 0.9.9

Fri, 11 Mar 2022 00:34:53 GMT

### Patches

- ContextualMenu macOS: Focus on menu rather than first menu item (sanajmi@microsoft.com)

## 0.9.8

Mon, 07 Mar 2022 19:15:33 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.3

## 0.9.7

Fri, 04 Mar 2022 23:43:10 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.2

## 0.9.6

Thu, 03 Mar 2022 20:20:09 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.1

## 0.9.5

Tue, 01 Mar 2022 20:18:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.14.0

## 0.9.4

Fri, 18 Feb 2022 23:27:11 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.3

## 0.9.3

Thu, 17 Feb 2022 02:13:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.2

## 0.9.2

Thu, 17 Feb 2022 01:22:02 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.1

## 0.9.1

Wed, 09 Feb 2022 20:14:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.13.0

## 0.9.0

Fri, 04 Feb 2022 20:31:52 GMT

### Minor changes

- Several fixes to macOS FocusZone (sanajmi@microsoft.com)

## 0.8.18

Wed, 02 Feb 2022 02:29:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.12.2

## 0.8.17

Wed, 26 Jan 2022 20:31:04 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.12.1

## 0.8.16

Wed, 26 Jan 2022 17:02:27 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.12.0

## 0.8.15

Tue, 25 Jan 2022 21:55:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.15

## 0.8.14

Tue, 25 Jan 2022 16:48:23 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.14

## 0.8.13

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.13

## 0.8.12

Fri, 14 Jan 2022 01:00:02 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/interactive-hooks to v0.11.12

## 0.8.11

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.11

## 0.8.10

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.10

## 0.8.9

Wed, 05 Jan 2022 23:53:54 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.9

## 0.8.8

Tue, 21 Dec 2021 20:56:31 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.8

## 0.8.7

Mon, 20 Dec 2021 22:56:01 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.3.1
- Bump @fluentui-react-native/interactive-hooks to v0.11.7
- Bump @uifabricshared/foundation-composable to v0.10.2
- Bump @uifabricshared/foundation-settings to v0.11.2

## 0.8.6

Sun, 19 Dec 2021 05:07:36 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.6

## 0.8.5

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.5
- Bump @uifabricshared/foundation-composable to v0.10.1
- Bump @uifabricshared/foundation-settings to v0.11.1

## 0.8.4

Fri, 17 Dec 2021 22:06:58 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.4

## 0.8.3

Fri, 17 Dec 2021 19:53:21 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.3

## 0.8.2

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.2

## 0.8.1

Thu, 16 Dec 2021 19:10:27 GMT

### Patches

- Rename Jest snapshots to be platform agnostic (sanajmi@microsoft.com)
- Bump @fluentui-react-native/interactive-hooks to v0.11.1

## 0.8.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.11.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.3.0 (afoxman@microsoft.com)
- Bump @uifabricshared/foundation-composable to v0.10.0 (afoxman@microsoft.com)
- Bump @uifabricshared/foundation-settings to v0.11.0 (afoxman@microsoft.com)

## 0.7.34

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.54 (67026167+chiuam@users.noreply.github.com)

## 0.7.33

Mon, 08 Nov 2021 20:52:15 GMT

### Patches

- Bump macOS minimum version to 10.15 (sanajmi@microsoft.com)

## 0.7.32

Mon, 01 Nov 2021 18:53:37 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.53 (sanajmi@microsoft.com)

## 0.7.31

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @uifabricshared/foundation-settings to v0.10.3 (ruaraki@microsoft.com)

## 0.7.30

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.51 (ruaraki@microsoft.com)

## 0.7.29

Tue, 19 Oct 2021 20:23:36 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.50 (sanajmi@microsoft.com)

## 0.7.28

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.49 (sanajmi@microsoft.com)

## 0.7.27

Fri, 01 Oct 2021 17:52:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.48 (ruaraki@microsoft.com)

## 0.7.26

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.7.25

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- adding an adapter for macOS (67026167+chiuam@users.noreply.github.com)

## 0.7.24

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.45 (ruaraki@microsoft.com)

## 0.7.23

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.43 (ruaraki@microsoft.com)

## 0.7.22

Thu, 09 Sep 2021 22:12:19 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.42 (ruaraki@microsoft.com)

## 0.7.21

Thu, 09 Sep 2021 20:03:01 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.41 (ruaraki@microsoft.com)

## 0.7.20

Tue, 31 Aug 2021 18:48:34 GMT

### Patches

- Add logic to pick a selected button when tabbing to a FocusZone (chripear@microsoft.com)

## 0.7.19

Thu, 26 Aug 2021 21:02:08 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.40 (ruaraki@microsoft.com)

## 0.7.18

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- fix text truncation for radio button (67026167+chiuam@users.noreply.github.com)

## 0.7.17

Wed, 25 Aug 2021 21:36:58 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.38 (sanajmi@microsoft.com)

## 0.7.16

Tue, 24 Aug 2021 18:08:30 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.37 (sanajmi@microsoft.com)

## 0.7.15

Mon, 23 Aug 2021 23:35:47 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.36 (sanajmi@microsoft.com)

## 0.7.14

Thu, 19 Aug 2021 18:31:21 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.35 (ruaraki@microsoft.com)

## 0.7.13

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.34 (ruaraki@microsoft.com)

## 0.7.12

Wed, 18 Aug 2021 20:17:46 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.33 (ruaraki@microsoft.com)

## 0.7.11

Tue, 17 Aug 2021 20:02:00 GMT

### Patches

- MSF -> FRN for most objective C prefixes (sanajmi@microsoft.com)

## 0.7.10

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.7.9

Fri, 13 Aug 2021 09:05:57 GMT

### Patches

- Update apple native code and build flags (sanajmi@microsoft.com)

## 0.7.8

Thu, 12 Aug 2021 17:23:44 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.31 (ruaraki@microsoft.com)

## 0.7.7

Tue, 10 Aug 2021 21:12:30 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.30 (ruaraki@microsoft.com)

## 0.7.6

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.29 (ruaraki@microsoft.com)

## 0.7.5

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.28 (ruaraki@microsoft.com)

## 0.7.4

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.7.3

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.26 (ruaraki@microsoft.com)

## 0.7.2

Fri, 06 Aug 2021 00:36:02 GMT

### Patches

- Fixing empty default tabbable (nakambo@microsoft.com)

## 0.7.1

Wed, 04 Aug 2021 16:54:20 GMT

### Patches

- move experimental Text to be written as compressible (jasonmo@microsoft.com)

## 0.7.0

Wed, 04 Aug 2021 06:26:25 GMT

### Minor changes

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @fluentui-react-native/component-cache to v1.2.3 (67026167+chiuam@users.noreply.github.com)
- Bump @uifabricshared/foundation-settings to v0.10.0 (67026167+chiuam@users.noreply.github.com)
- Bump @uifabricshared/foundation-composable to v0.9.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/interactive-hooks to v0.10.23 (67026167+chiuam@users.noreply.github.com)

## 0.6.12

Tue, 03 Aug 2021 23:48:50 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.22 (jasonmo@microsoft.com)

## 0.6.11

Tue, 03 Aug 2021 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.21 (jasonmo@microsoft.com)

## 0.6.10

Fri, 30 Jul 2021 19:17:43 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.20 (email not defined)

## 0.6.9

Thu, 29 Jul 2021 17:53:12 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.19 (jasonmo@microsoft.com)

## 0.6.8

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.6.7

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.6.6

Sun, 25 Jul 2021 16:30:17 GMT

### Patches

- Bump @fluentui-react-native/interactive-hooks to v0.10.16 (email not defined)

## 0.6.2

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.6.0

Sat, 17 Jul 2021 00:39:49 GMT

### Minor changes

- Extract macOS FocusZone implementation from devmain (chripear@microsoft.com)

### Patches

- Version bump for packages to attempt to fix NPM publish pipeline (chripear@microsoft.com)

## 0.5.5

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to components, run (ruaraki@microsoft.com)

## 0.5.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

### Patches

- Base theme on macOS changed to apple theme (saadnajmi2@gmail.com)

## 0.4.1

Mon, 01 Mar 2021 22:53:12 GMT

### Patches

- Update deps (warleu@microsoft.com)

## 0.4.0

Wed, 13 Jan 2021 20:04:26 GMT

### Minor changes

- update FUA version for button (67026167+chiuam@users.noreply.github.com)

## 0.3.0

Fri, 23 Oct 2020 22:27:37 GMT

### Minor changes

- RNIcon feature (warleu@microsoft.com)

## 0.2.2

Mon, 12 Oct 2020 04:09:31 GMT

### Patches

- shared useKeyCallback (email not defined)

## 0.2.1

Tue, 29 Sep 2020 18:14:46 GMT

### Patches

- remove reference from FocusZone to FocusTrapZone (jasonmo@microsoft.com)

## 0.2.0

Mon, 28 Sep 2020 19:03:01 GMT

### Minor changes

- Adding FocusZone COmponent (safreibe@microsoft.com)
