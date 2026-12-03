# Change Log - @uifabricshared/foundation-composable

## 0.15.10

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/framework-base@0.10.1
  - @uifabricshared/foundation-settings@0.16.16

## 0.15.9

### Patch Changes

- Updated dependencies [c64353f]
  - @fluentui-react-native/framework-base@0.10.0
  - @uifabricshared/foundation-settings@0.16.15

## 0.15.8

### Patch Changes

- Updated dependencies [6fbd937]
  - @fluentui-react-native/framework-base@0.9.2
  - @uifabricshared/foundation-settings@0.16.14

## 0.15.7

### Patch Changes

- Updated dependencies [6b644ce]
  - @fluentui-react-native/framework-base@0.9.1
  - @uifabricshared/foundation-settings@0.16.13

## 0.15.6

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
  - @fluentui-react-native/framework-base@0.9.0
  - @uifabricshared/foundation-settings@0.16.12

## 0.15.5

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1
  - @uifabricshared/foundation-settings@0.16.11

## 0.15.4

### Patch Changes

- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0
  - @uifabricshared/foundation-settings@0.16.10

## 0.15.3

### Patch Changes

- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0
  - @uifabricshared/foundation-settings@0.16.9

## 0.15.2

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1
  - @uifabricshared/foundation-settings@0.16.8

## 0.15.1

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0
  - @uifabricshared/foundation-settings@0.16.7

## 0.15.0

### Minor Changes

- e2a4065: rework framework rendering to prepare for new component structure

### Patch Changes

- 801d8b1: Switch to the released typescript 7
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes
- Updated dependencies [1eef74e]
- Updated dependencies [801d8b1]
- Updated dependencies [e2a4065]
- Updated dependencies [b28f021]
- Updated dependencies [5b5afea]
- Updated dependencies [9d2bb3e]
  - @fluentui-react-native/framework-base@0.5.0
  - @uifabricshared/foundation-settings@0.16.6

## 0.14.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @uifabricshared/foundation-settings@0.16.5
  - @fluentui-react-native/framework-base@0.4.1

## 0.14.4

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings
- Updated dependencies [ce37a6d]
- Updated dependencies [b5a686c]
- Updated dependencies [ad85949]
- Updated dependencies [f10715d]
- Updated dependencies [1598157]
  - @uifabricshared/foundation-settings@0.16.4
  - @fluentui-react-native/framework-base@0.4.0

## 0.14.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @uifabricshared/foundation-settings@0.16.3
  - @fluentui-react-native/framework-base@0.3.3

## 0.14.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @uifabricshared/foundation-settings@0.16.2
  - @fluentui-react-native/framework-base@0.3.2

## 0.14.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @uifabricshared/foundation-settings@0.16.1
  - @fluentui-react-native/framework-base@0.3.1

## 0.14.0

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
  - @fluentui-react-native/framework-base@0.3.0
  - @uifabricshared/foundation-settings@0.16.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:39 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.13.11

Tue, 05 Aug 2025 18:50:39 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.13.7

Tue, 22 Jul 2025 19:06:24 GMT

### Patches

- centralize jsx rendering functionality in framework-base (jasonmo@microsoft.com)

## 0.13.6

Wed, 16 Jul 2025 20:06:45 GMT

### Patches

- create common framework-base package to share common utiltities more broadly (jasonmo@microsoft.com)

## 0.13.5

Tue, 15 Jul 2025 23:26:48 GMT

### Patches

- fix repo linting with new configs and version, fixing linting errors as well (jasonmo@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)

## 0.13.2

Thu, 10 Jul 2025 19:20:12 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.13.0

Thu, 11 Apr 2024 18:08:40 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.12.5

Wed, 13 Mar 2024 15:54:07 GMT

### Patches

- Add missing react-native peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.12.4

Fri, 01 Mar 2024 20:39:08 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.12.3

Thu, 09 Nov 2023 02:39:11 GMT

### Patches

- Bump @fluentui-react-native/merge-props to v0.8.0
- Bump @uifabricshared/foundation-settings to v0.14.0

## 0.12.2

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Result of yarn (ruaraki@microsoft.com)
- Bump @fluentui-react-native/merge-props to v0.7.1
- Bump @uifabricshared/foundation-settings to v0.13.2

## 0.12.1

Mon, 12 Jun 2023 17:46:44 GMT

### Patches

- Bump @fluentui-react-native/merge-props to v0.7.0
- Bump @uifabricshared/foundation-settings to v0.13.1

## 0.12.0

Mon, 05 Jun 2023 19:26:25 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/merge-props to v0.6.0
- Bump @uifabricshared/foundation-settings to v0.13.0

## 0.11.3

Fri, 24 Feb 2023 20:40:00 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/merge-props to v0.5.3
- Bump @uifabricshared/foundation-settings to v0.12.3

## 0.11.2

Wed, 01 Feb 2023 22:33:17 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/merge-props to v0.5.2
- Bump @uifabricshared/foundation-settings to v0.12.2

## 0.11.1

Fri, 30 Sep 2022 00:54:37 GMT

### Patches

- Bump @fluentui-react-native/merge-props to v0.5.1
- Bump @uifabricshared/foundation-settings to v0.12.1

## 0.11.0

Thu, 14 Jul 2022 18:09:50 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/merge-props to v0.5.0
- Bump @uifabricshared/foundation-settings to v0.12.0

## 0.10.3

Thu, 31 Mar 2022 07:27:48 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/merge-props to v0.4.3
- Bump @uifabricshared/foundation-settings to v0.11.3

## 0.10.2

Mon, 20 Dec 2021 22:56:02 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/merge-props to v0.4.2
- Bump @uifabricshared/foundation-settings to v0.11.2

## 0.10.1

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/merge-props to v0.4.1
- Bump @uifabricshared/foundation-settings to v0.11.1

## 0.10.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Bump @fluentui-react-native/merge-props to v0.4.0 (afoxman@microsoft.com)
- Bump @uifabricshared/foundation-settings to v0.11.0 (afoxman@microsoft.com)

## 0.9.3

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @uifabricshared/foundation-settings to v0.10.3 (ruaraki@microsoft.com)

## 0.9.2

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.9.1

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.9.0

Wed, 04 Aug 2021 06:26:25 GMT

### Minor changes

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @uifabricshared/foundation-settings to v0.10.0 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/merge-props to v0.3.3 (67026167+chiuam@users.noreply.github.com)

## 0.8.6

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.8.5

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.8.4

Fri, 23 Jul 2021 17:28:27 GMT

### Patches

- Fix @types/react to be less than 16.14.0 since our react version is less than 16.14 (email not defined)

## 0.8.3

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.8.2

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to framework, run (ruaraki@microsoft.com)

## 0.8.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

## 0.7.0

Fri, 23 Oct 2020 22:27:37 GMT

### Minor changes

- RNIcon feature (warleu@microsoft.com)

## 0.6.75

Fri, 25 Sep 2020 19:21:43 GMT

### Patches

- Update react-native-win32 versions - enable logbox (acoates-ms@noreply.github.com)

## 0.6.74

Wed, 23 Sep 2020 18:31:48 GMT

### Patches

- start publishing src to fix customer source maps (jasonmo@microsoft.com)

## 0.6.73

Thu, 20 Aug 2020 00:14:01 GMT

### Patches

- update code to use split out merge-props package (jasonmo@microsoft.com)

## 0.6.72

Mon, 17 Aug 2020 22:08:34 GMT

### Patches

- fix dependency errors (jasonmo@microsoft.com)

## 0.6.69

Fri, 07 Aug 2020 21:50:55 GMT

### Patches

- Remove unnecessary calls to slot data factories (jasonmo@microsoft.com)

## 0.6.67

Sat, 04 Jul 2020 06:24:16 GMT

### Patches

- make all style merging use caching, get rid of unused finalizer (jasonmo@microsoft.com)

## 0.6.57

Wed, 17 Jun 2020 05:00:56 GMT

### Patches

- add memo-cache package and consume it in the core framework (jasonmo@microsoft.com)

## 0.6.39

Tue, 09 Jun 2020 17:39:01 GMT

### Patches

- switch dependencies to use greater than semver until we reach 1.0.0 (jasonmo@microsoft.com)

## 0.6.3

Fri, 24 Apr 2020 19:41:08 GMT

### Patches

- more package version updates (jasonmo@microsoft.com)

## 0.6.1

Tue, 21 Apr 2020 00:41:10 GMT

### Patches

- update beachball hook to use new prepublish strategy (jasonmo@microsoft.com)

## 0.6.0

Fri, 17 Apr 2020 22:36:03 GMT

### Minor changes

- yarn.lock (warleu@microsoft.com)

## 0.5.15

Thu, 16 Apr 2020 23:57:38 GMT

### Patches

- publish with correct main/module references (jasonmo@microsoft.com)

## 0.5.13

Thu, 09 Apr 2020 18:39:15 GMT

### Patches

- merge conflicts (ppatboyd@outlook.com)

## 0.5.11

Fri, 03 Apr 2020 20:40:51 GMT

### Patches

- switch the bin name from just-script to fluent-scripts to disambiguate names (jasonmo@microsoft.com)

## 0.5.10

Tue, 31 Mar 2020 18:01:09 GMT

### Patches

- Merge branch 'sammy/checkboxV1' of https://github.com/samuelfreiberg/fluentui-react-native into sammy/checkboxV1 (safreibe@microsoft.com)

## 0.5.9

Mon, 30 Mar 2020 16:27:00 GMT

### Patches

- Update main attribute to specify TypeScript index file. (kinhln@microsoft.com)

## 0.5.7

Tue, 24 Mar 2020 21:40:11 GMT

### Patches

- 🐛 Fix children crashing the test app (email not defined)

## 0.5.5

Fri, 28 Feb 2020 00:04:18 GMT

### Patches

- split hooks into dedicated files (jasonmo@microsoft.com)

## 0.5.4

Thu, 20 Feb 2020 01:36:35 GMT

### Patches

- restructure directories in project (jasonmo@microsoft.com)

## 0.5.3

Fri, 07 Feb 2020 00:29:25 GMT

### Patches

- clean up just tasks and remove unnecessary webpack configs (jasonmo@microsoft.com)

## 0.5.2

Thu, 06 Feb 2020 01:00:13 GMT

### Patches

- Get RNTester test app launch for uifabric package. (kinhln@microsoft.com)
- clean up just tasks and remove unnecessary webpack configs (jasonmo@microsoft.com)

## 0.5.1

Thu, 05 Dec 2019 23:11:01 GMT

### Patches

- fix typing for slots when type is a forward ref (jasonmo360@gmail.com)

## 0.5.0

Wed, 20 Nov 2019 19:51:16 GMT

### Minor changes

- ease typing of slots when no filters are present (jasonmo360@gmail.com)

## 0.4.0

Wed, 20 Nov 2019 19:37:06 GMT

### Minor changes

- 📦 fix package entrypoints to distinguish CJS/ES6 (adrum@microsoft.com)

## 0.3.0

Tue, 19 Nov 2019 22:37:36 GMT

### Minor changes

- add token support to settings, change to type objects (jasonmo@microsoft.com)

## 0.2.3

Tue, 05 Nov 2019 22:51:54 GMT

### Patches

- fix bug in tree compression for composable (jasonmo@microsoft.com)

## 0.2.2

Fri, 01 Nov 2019 16:51:54 GMT

### Patches

- fix version references for packages (jasonmo@microsoft.com)

## 0.2.1

Tue, 15 Oct 2019 02:11:41 GMT

### Patches

- api-extractor setup (taamireh@microsoft.com)

## 0.2.0

Wed, 25 Sep 2019 23:15:41 GMT

### Minor changes

- Get new compose infrastructure working (jasonmo@microsoft.com)

## 0.1.4

Thu, 19 Sep 2019 23:21:48 GMT

### Patches

- force publish (taamireh@microsoft.com)

## 0.1.3

Thu, 19 Sep 2019 00:21:30 GMT

### Patches

- change scope names (taamireh@microsoft.com)

## 0.1.2

Sat, 14 Sep 2019 01:56:36 GMT

### Patches

- Begin turning on some linting rules (taamireh@microsoft.com)
