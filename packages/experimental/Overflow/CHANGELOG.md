# Change Log - @fluentui-react-native/overflow

## 0.5.11

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/framework-base@0.10.1

## 0.5.10

### Patch Changes

- Updated dependencies [c64353f]
  - @fluentui-react-native/framework-base@0.10.0

## 0.5.9

### Patch Changes

- Updated dependencies [6fbd937]
  - @fluentui-react-native/framework-base@0.9.2

## 0.5.8

### Patch Changes

- Updated dependencies [6b644ce]
  - @fluentui-react-native/framework-base@0.9.1

## 0.5.7

### Patch Changes

- dc47e15: Refresh dependency alignment with current rnx-kit tools and remove retired depcheck configuration.

## 0.5.6

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
  - @fluentui-react-native/framework-base@0.9.0

## 0.5.5

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1

## 0.5.4

### Patch Changes

- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0

## 0.5.3

### Patch Changes

- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0

## 0.5.2

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1

## 0.5.1

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0

## 0.5.0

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

## 0.4.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @fluentui-react-native/framework@0.16.1
  - @fluentui-react-native/framework-base@0.4.1

## 0.4.4

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- 51ee2fe: Bump win32 to 0.81
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings
- Updated dependencies [ce37a6d]
- Updated dependencies [b5a686c]
- Updated dependencies [ad85949]
- Updated dependencies [51ee2fe]
- Updated dependencies [f10715d]
- Updated dependencies [1598157]
  - @fluentui-react-native/framework@0.16.0
  - @fluentui-react-native/framework-base@0.4.0

## 0.4.3

### Patch Changes

- db5fc0a: Update snapshots
- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/framework@0.15.3
  - @fluentui-react-native/framework-base@0.3.3

## 0.4.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/framework@0.15.2
  - @fluentui-react-native/framework-base@0.3.2

## 0.4.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/framework@0.15.1
  - @fluentui-react-native/framework-base@0.3.1

## 0.4.0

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
  - @fluentui-react-native/framework@0.15.0
  - @fluentui-react-native/framework-base@0.3.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:40 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.3.34

Tue, 05 Aug 2025 18:50:40 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.3.26

Tue, 15 Jul 2025 23:27:07 GMT

### Patches

- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)

## 0.3.23

Thu, 10 Jul 2025 19:20:20 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.3.19

Wed, 29 Jan 2025 23:43:53 GMT

### Patches

- remove enzyme tests (sanajmi@microsoft.com)

## 0.3.4

Wed, 19 Jun 2024 18:09:31 GMT

### Patches

- fix(Apple): Render vector borders on Button (sanajmi@microsoft.com)

## 0.3.0

Thu, 11 Apr 2024 18:08:38 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.2.9

Fri, 29 Mar 2024 00:57:12 GMT

### Patches

- Fix dynamic removal and addition of OverflowItems not causing overflow updates. (winlarry@microsoft.com)

## 0.2.7

Wed, 20 Mar 2024 22:58:12 GMT

### Patches

- Fix OverflowItem incorrectly merging its props with its cloned child. (winlarry@microsoft.com)

## 0.2.4

Sat, 16 Mar 2024 18:50:13 GMT

### Patches

- Fix more typos in Overflow doc (winlarry@microsoft.com)

## 0.2.3

Fri, 15 Mar 2024 22:44:19 GMT

### Patches

- Fix typos, add visual examples of Overflow scenarios to spec. (winlarry@microsoft.com)

## 0.2.1

Fri, 15 Mar 2024 16:26:20 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.2.0

Thu, 14 Mar 2024 22:02:05 GMT

### Minor changes

- Add Overflow / OverflowItem components (winlarry@microsoft.com)
