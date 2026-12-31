# Change Log - @fluentui-react-native/themed-stylesheet

## 1.10.16

### Patch Changes

- Updated dependencies [c313502]
- Updated dependencies [5adc61b]
- Updated dependencies [721dadf]
  - @fluentui-react-native/design@0.8.0

## 1.10.15

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/design@0.7.1

## 1.10.14

### Patch Changes

- Updated dependencies [b93f0e9]
- Updated dependencies [c64353f]
- Updated dependencies [c64353f]
- Updated dependencies [b93f0e9]
  - @fluentui-react-native/design@0.7.0

## 1.10.13

### Patch Changes

- @fluentui-react-native/design@0.6.2

## 1.10.12

### Patch Changes

- @fluentui-react-native/design@0.6.1

## 1.10.11

### Patch Changes

- Updated dependencies [06b458f]
- Updated dependencies [06b458f]
- Updated dependencies [ccb458e]
- Updated dependencies [06b458f]
- Updated dependencies [06b458f]
- Updated dependencies [06b458f]
- Updated dependencies [ccb458e]
- Updated dependencies [06b458f]
  - @fluentui-react-native/design@0.6.0

## 1.10.10

### Patch Changes

- Updated dependencies [dc47e15]
  - @fluentui-react-native/design@0.5.3

## 1.10.9

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
  - @fluentui-react-native/design@0.5.2

## 1.10.8

### Patch Changes

- @fluentui-react-native/design@0.5.1

## 1.10.7

### Patch Changes

- Updated dependencies [65245b4]
- Updated dependencies [65245b4]
  - @fluentui-react-native/design@0.5.0

## 1.10.6

### Patch Changes

- Updated dependencies [0a6286c]
  - @fluentui-react-native/design@0.4.1

## 1.10.5

### Patch Changes

- Updated dependencies [4157768]
  - @fluentui-react-native/design@0.4.0

## 1.10.4

### Patch Changes

- Updated dependencies [587845c]
- Updated dependencies [a0ef3f4]
  - @fluentui-react-native/design@0.3.3

## 1.10.3

### Patch Changes

- cfef63e: update package references to use consolidated package directly
- cfef63e: Consolidate theming utilities in the design package and move compatibility packages to the shim directory
- cfef63e: Consolidate legacy theming and styling implementations into design submodules, deprecate their former packages as compatibility shims, and group those shims under `packages/shim`.
- Updated dependencies [51fab45]
- Updated dependencies [cfef63e]
- Updated dependencies [7372841]
- Updated dependencies [cfef63e]
- Updated dependencies [cfef63e]
  - @fluentui-react-native/design@0.3.2

## 1.10.2

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1

## 1.10.1

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0

## 1.10.0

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

## 1.9.1

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @fluentui-react-native/framework-base@0.4.1

## 1.9.0

### Minor Changes

- b5a686c: Switch packages to type module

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
  - @fluentui-react-native/framework-base@0.4.0

## 1.8.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/framework-base@0.3.3

## 1.8.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/framework-base@0.3.2

## 1.8.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/framework-base@0.3.1

## 1.8.0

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

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:38 GMT and should not be manually modified. -->

<!-- Start content -->

## 1.7.11

Tue, 05 Aug 2025 18:50:38 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 1.7.6

Wed, 16 Jul 2025 20:06:46 GMT

### Patches

- create common framework-base package to share common utiltities more broadly (jasonmo@microsoft.com)

## 1.7.5

Tue, 15 Jul 2025 23:26:54 GMT

### Patches

- fix repo linting with new configs and version, fixing linting errors as well (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)

## 1.7.2

Thu, 10 Jul 2025 19:20:15 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 1.7.0

Thu, 11 Apr 2024 18:08:40 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 1.6.1

Fri, 01 Mar 2024 20:39:13 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 1.6.0

Thu, 09 Nov 2023 02:39:11 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)

## 1.5.2

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.3.1

## 1.5.1

Mon, 12 Jun 2023 17:46:44 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.3.0

## 1.5.0

Mon, 05 Jun 2023 19:26:25 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/memo-cache to v1.2.0

## 1.4.3

Fri, 24 Feb 2023 20:40:00 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)

## 1.4.2

Wed, 01 Feb 2023 22:33:17 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/memo-cache to v1.1.8

## 1.4.1

Fri, 30 Sep 2022 00:54:37 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)

## 1.4.0

Thu, 14 Jul 2022 18:09:50 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)

## 1.3.3

Thu, 31 Mar 2022 07:27:48 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)

## 1.3.2

Mon, 20 Dec 2021 22:56:01 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/memo-cache to v1.1.7

## 1.3.1

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.1.6

## 1.3.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

## 1.2.5

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.1.5 (ruaraki@microsoft.com)

## 1.2.4

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.1.4 (67026167+chiuam@users.noreply.github.com)

## 1.2.3

Wed, 04 Aug 2021 06:26:25 GMT

### Patches

- radio group macOS (67026167+chiuam@users.noreply.github.com)

## 1.2.2

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 1.2.1

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to framework, run (ruaraki@microsoft.com)

## 1.2.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

## 1.1.0

Fri, 23 Oct 2020 22:27:37 GMT

### Minor changes

- RNIcon feature (warleu@microsoft.com)

## 1.0.2

Mon, 19 Oct 2020 22:06:02 GMT

### Patches

- rework theme usage in tester (jasonmo@microsoft.com)

## 1.0.1

Fri, 02 Oct 2020 22:37:51 GMT

### Patches

- convert themed stylesheet to use memo-cache (jasonmo@microsoft.com)

## 0.3.70

Fri, 25 Sep 2020 19:21:43 GMT

### Patches

- Update react-native-win32 versions - enable logbox (acoates-ms@noreply.github.com)

## 0.3.69

Wed, 23 Sep 2020 18:31:48 GMT

### Patches

- start publishing src to fix customer source maps (jasonmo@microsoft.com)

## 0.3.68

Mon, 17 Aug 2020 22:08:34 GMT

### Patches

- fix dependency errors (jasonmo@microsoft.com)

## 0.3.58

Wed, 17 Jun 2020 05:00:56 GMT

### Patches

- add memo-cache package and consume it in the core framework (jasonmo@microsoft.com)

## 0.3.40

Tue, 09 Jun 2020 17:39:01 GMT

### Patches

- switch dependencies to use greater than semver until we reach 1.0.0 (jasonmo@microsoft.com)

## 0.3.4

Fri, 24 Apr 2020 19:41:08 GMT

### Patches

- more package version updates (jasonmo@microsoft.com)

## 0.3.3

Fri, 24 Apr 2020 19:11:27 GMT

### Patches

- renormalize files (jasonmo@microsoft.com)

## 0.3.2

Tue, 21 Apr 2020 17:03:45 GMT

### Patches

- Bump beachball and trigger republish of packages (#173) (jasonmo@microsoft.com)

## 0.3.1

Tue, 21 Apr 2020 00:41:10 GMT

### Patches

- update beachball hook to use new prepublish strategy (jasonmo@microsoft.com)

## 0.3.0

Fri, 17 Apr 2020 22:36:03 GMT

### Minor changes

- yarn.lock (warleu@microsoft.com)

## 0.2.14

Thu, 16 Apr 2020 23:57:38 GMT

### Patches

- publish with correct main/module references (jasonmo@microsoft.com)

## 0.2.13

Thu, 09 Apr 2020 18:39:15 GMT

### Patches

- merge conflicts (ppatboyd@outlook.com)

## 0.2.11

Fri, 03 Apr 2020 20:40:51 GMT

### Patches

- switch the bin name from just-script to fluent-scripts to disambiguate names (jasonmo@microsoft.com)

## 0.2.10

Tue, 31 Mar 2020 18:01:09 GMT

### Patches

- Merge branch 'sammy/checkboxV1' of https://github.com/samuelfreiberg/fluentui-react-native into sammy/checkboxV1 (safreibe@microsoft.com)

## 0.2.9

Mon, 30 Mar 2020 16:27:00 GMT

### Patches

- Update main attribute to specify TypeScript index file. (kinhln@microsoft.com)

## 0.2.8

Tue, 10 Mar 2020 22:28:00 GMT

### Patches

- switch symbol based caching to use WeakMaps (jasonmo@microsoft.com)

## 0.2.7

Sat, 07 Mar 2020 00:42:50 GMT

### Patches

- fix broken react-native jest configurations (jasonmo@microsoft.com)

## 0.2.6

Fri, 28 Feb 2020 00:04:18 GMT

### Patches

- fix builds with moved packages (jasonmo@microsoft.com)

## 0.2.5

Thu, 20 Feb 2020 01:36:35 GMT

### Patches

- restructure directories in project (jasonmo@microsoft.com)

## 0.2.4

Fri, 07 Feb 2020 00:29:25 GMT

### Patches

- fix packages for react-native to unblock builds (jasonmo@microsoft.com)

## 0.2.3

Thu, 06 Feb 2020 01:00:13 GMT

### Patches

- Temporarily disable test to work around test error. (email not defined)
- fix packages for react-native to unblock builds (jasonmo@microsoft.com)

## 0.2.2

Wed, 04 Dec 2019 23:08:56 GMT

### Patches

- Fix typings for theme object (adrum@microsoft.com)

## 0.2.1

Fri, 22 Nov 2019 23:33:23 GMT

### Patches

- 🐛 Fix themed stylesheet typings (adrum@microsoft.com)

## 0.2.0

Wed, 20 Nov 2019 19:37:06 GMT

### Minor changes

- 📦 fix package entrypoints to distinguish CJS/ES6 (adrum@microsoft.com)

## 0.1.2

Fri, 15 Nov 2019 00:49:28 GMT

### Patches

- Add Themed StyleSheets for primitives (adrum@microsoft.com)
