# Change Log - @fluentui-react-native/theming-utils

## 0.27.22

### Patch Changes

- Updated dependencies [c313502]
- Updated dependencies [5adc61b]
- Updated dependencies [721dadf]
  - @fluentui-react-native/design@0.8.0

## 0.27.21

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/design@0.7.1

## 0.27.20

### Patch Changes

- Updated dependencies [b93f0e9]
- Updated dependencies [c64353f]
- Updated dependencies [c64353f]
- Updated dependencies [b93f0e9]
  - @fluentui-react-native/design@0.7.0

## 0.27.19

### Patch Changes

- @fluentui-react-native/design@0.6.2

## 0.27.18

### Patch Changes

- @fluentui-react-native/design@0.6.1

## 0.27.17

### Patch Changes

- 06b458f: Import the Fluent 2 token loaders and pipeline mappers from `@fluentui-react-native/design/deprecated`. Theme values and
  the shims' exports are unchanged.
- Updated dependencies [06b458f]
- Updated dependencies [06b458f]
- Updated dependencies [ccb458e]
- Updated dependencies [06b458f]
- Updated dependencies [06b458f]
- Updated dependencies [06b458f]
- Updated dependencies [ccb458e]
- Updated dependencies [06b458f]
  - @fluentui-react-native/design@0.6.0

## 0.27.16

### Patch Changes

- Updated dependencies [dc47e15]
  - @fluentui-react-native/design@0.5.3

## 0.27.15

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
  - @fluentui-react-native/design@0.5.2

## 0.27.14

### Patch Changes

- @fluentui-react-native/design@0.5.1

## 0.27.13

### Patch Changes

- Updated dependencies [65245b4]
- Updated dependencies [65245b4]
  - @fluentui-react-native/design@0.5.0

## 0.27.12

### Patch Changes

- Updated dependencies [0a6286c]
  - @fluentui-react-native/design@0.4.1

## 0.27.11

### Patch Changes

- Updated dependencies [4157768]
  - @fluentui-react-native/design@0.4.0

## 0.27.10

### Patch Changes

- Updated dependencies [587845c]
- Updated dependencies [a0ef3f4]
  - @fluentui-react-native/design@0.3.3

## 0.27.9

### Patch Changes

- 51fab45: Updating path references to components and design packages
- cfef63e: update package references to use consolidated package directly
- cfef63e: Consolidate theming utilities in the design package and move compatibility packages to the shim directory
- cfef63e: Consolidate legacy theming and styling implementations into design submodules, deprecate their former packages as compatibility shims, and group those shims under `packages/shim`.
- Updated dependencies [51fab45]
- Updated dependencies [cfef63e]
- Updated dependencies [7372841]
- Updated dependencies [cfef63e]
- Updated dependencies [cfef63e]
  - @fluentui-react-native/design@0.3.2

## 0.27.8

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [cbd319c]
  - @fluentui-react-native/design@0.3.1
  - @fluentui-react-native/tokens@0.24.8

## 0.27.7

### Patch Changes

- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [1157793]
- Updated dependencies [778d82b]
- Updated dependencies [ea738f0]
  - @fluentui-react-native/design@0.3.0
  - @fluentui-react-native/tokens@0.24.7

## 0.27.6

### Patch Changes

- 01ed385: Switch packages that referenced globalTokens by object to use the new constant references instead
- 801d8b1: Switch to the released typescript 7
- 80bf14d: Move platform theming utilities into the design package, update usage in the repo to use the new source"
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes
- d2690c9: Move theme type definitions into the `@fluentui-react-native/design` package under the new `@fluentui-react-native/design/theming` submodule export. The `@fluentui-react-native/theme-types` package is now a thin compatibility shim that re-exports from `@fluentui-react-native/design/theming`, and all in-repo consumers now reference the new submodule.
- Updated dependencies [e37b04b]
- Updated dependencies [01ed385]
- Updated dependencies [1eef74e]
- Updated dependencies [801d8b1]
- Updated dependencies [80bf14d]
- Updated dependencies [5b5afea]
- Updated dependencies [c1de024]
- Updated dependencies [d2690c9]
- Updated dependencies [03ba7ef]
  - @fluentui-react-native/design@0.2.0
  - @fluentui-react-native/tokens@0.24.6

## 0.27.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- Updated dependencies [6c2d6e6]
  - @fluentui-react-native/theme-types@0.44.5
  - @fluentui-react-native/tokens@0.24.5

## 0.27.4

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- 51ee2fe: Bump win32 to 0.81
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings
- Updated dependencies [ce37a6d]
- Updated dependencies [ad85949]
- Updated dependencies [51ee2fe]
- Updated dependencies [f10715d]
- Updated dependencies [1598157]
  - @fluentui-react-native/theme-types@0.44.4
  - @fluentui-react-native/tokens@0.24.4

## 0.27.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/theme-types@0.44.3
  - @fluentui-react-native/tokens@0.24.3

## 0.27.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/theme-types@0.44.2
  - @fluentui-react-native/tokens@0.24.2

## 0.27.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/theme-types@0.44.1
  - @fluentui-react-native/tokens@0.24.1

## 0.27.0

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
  - @fluentui-react-native/theme-types@0.44.0
  - @fluentui-react-native/tokens@0.24.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:38 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.26.6

Tue, 05 Aug 2025 18:50:38 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.26.5

Tue, 15 Jul 2025 23:26:55 GMT

### Patches

- fix: run beachball sync (sanajmi@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)

## 0.26.2

Thu, 10 Jul 2025 19:20:15 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.26.1

Wed, 29 Jan 2025 23:43:52 GMT

### Patches

- fix tsconfig for jest types (sanajmi@microsoft.com)

## 0.26.0

Thu, 11 Apr 2024 18:08:40 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.25.8

Fri, 15 Mar 2024 16:26:21 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.25.7

Fri, 01 Mar 2024 20:39:13 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.25.6

Thu, 22 Feb 2024 23:27:43 GMT

### Patches

- Rework package json version notation (rofang@microsoft.com)
- Bump @fluentui-react-native/tokens to v0.22.6

## 0.25.5

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.38.0
- Bump @fluentui-react-native/tokens to v0.22.5

## 0.25.4

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.37.0
- Bump @fluentui-react-native/tokens to v0.22.4

## 0.25.3

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.36.0
- Bump @fluentui-react-native/tokens to v0.22.3

## 0.25.2

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.35.0
- Bump @fluentui-react-native/tokens to v0.22.2

## 0.25.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.34.0
- Bump @fluentui-react-native/tokens to v0.22.1

## 0.25.0

Thu, 09 Nov 2023 02:39:11 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.33.0
- Bump @fluentui-react-native/tokens to v0.22.0

## 0.24.7

Tue, 07 Nov 2023 20:20:36 GMT

### Patches

- Use RN-based dynamic type (adgleitm@microsoft.com)
- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.32.3
- Bump @fluentui-react-native/tokens to v0.21.6

## 0.24.5

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.32.1
- Bump @fluentui-react-native/tokens to v0.21.4

## 0.24.4

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.21.3

## 0.24.3

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.21.2

## 0.24.2

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Bump design-tokens packages to 0.51.0 (78454019+lyzhan7@users.noreply.github.com)

## 0.24.1

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.21.1

## 0.24.0

Mon, 05 Jun 2023 19:26:25 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.32.0
- Bump @fluentui-react-native/tokens to v0.21.0

## 0.23.12

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Add macOS status tokens and accessible mobile stroke colors to AliasColorTokens interface (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.31.2
- Bump @fluentui-react-native/tokens to v0.20.16

## 0.23.11

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Update design-tokens package to 0.47.0 (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.31.1
- Bump @fluentui-react-native/tokens to v0.20.15

## 0.23.10

Tue, 21 Mar 2023 21:53:45 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/tokens to v0.20.14

## 0.23.9

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.20.13

## 0.23.8

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.31.0
- Bump @fluentui-react-native/tokens to v0.20.12

## 0.23.7

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Add HC util function (ruaraki@microsoft.com)

## 0.23.6

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.30.4
- Bump @fluentui-react-native/tokens to v0.20.11

## 0.23.5

Fri, 24 Feb 2023 20:40:00 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.30.3
- Bump @fluentui-react-native/tokens to v0.20.10

## 0.23.4

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.20.9

## 0.23.3

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/tokens to v0.20.8

## 0.23.2

Wed, 01 Feb 2023 22:33:17 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.30.2
- Bump @fluentui-react-native/tokens to v0.20.7

## 0.23.1

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.30.1
- Bump @fluentui-react-native/tokens to v0.20.6

## 0.23.0

Wed, 25 Jan 2023 21:31:17 GMT

### Minor changes

- adding shared colors android (email not defined)
- Bump @fluentui-react-native/theme-types to v0.30.0
- Bump @fluentui-react-native/tokens to v0.20.5

## 0.22.2

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Update all design-tokens packages to 0.42.0 (78454019+lyzhan7@users.noreply.github.com)

## 0.22.1

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Add shared colors to AliasColorTokens and mapPipelineToTheme (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.29.1
- Bump @fluentui-react-native/tokens to v0.20.4

## 0.22.0

Tue, 10 Jan 2023 20:17:18 GMT

### Minor changes

- Set up iOS color alias tokens (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/theme-types to v0.29.0
- Bump @fluentui-react-native/tokens to v0.20.3

## 0.21.0

Thu, 29 Dec 2022 03:47:47 GMT

### Minor changes

- Use theming-utils to fetch font alias tokens (adam.gleitman@gmail.com)
- Bump @fluentui-react-native/theme-types to v0.28.0
- Bump @fluentui-react-native/tokens to v0.20.2

## 0.20.2

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.27.1

## 0.20.1

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.27.0

## 0.20.0

Fri, 09 Dec 2022 05:23:38 GMT

### Minor changes

- switch initial tokenization and tester app changes (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/theme-types to v0.26.0

## 0.19.1

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.25.0

## 0.19.0

Thu, 01 Dec 2022 03:12:20 GMT

### Minor changes

- theme spacing tokens change (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/theme-types to v0.24.0

## 0.18.3

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- modify tester app and tokens update (rohanpd.work@gmail.com)

## 0.18.2

Fri, 11 Nov 2022 18:06:31 GMT

### Patches

- Bump all design-tokens packages to 0.29.0 (78454019+lyzhan7@users.noreply.github.com)

## 0.18.1

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- missingTokens (email not defined)
- Bump @fluentui-react-native/theme-types to v0.23.1

## 0.18.0

Thu, 27 Oct 2022 11:09:35 GMT

### Minor changes

- Brand Tokens Integration (email not defined)
- Bump @fluentui-react-native/theme-types to v0.23.0

## 0.17.0

Fri, 21 Oct 2022 13:09:26 GMT

### Minor changes

- Font Pipeline (email not defined)

## 0.16.2

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.22.0

## 0.16.1

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.21.0

## 0.16.0

Fri, 30 Sep 2022 08:04:44 GMT

### Minor changes

- Added new api fro android (email not defined)
- Bump @fluentui-react-native/theme-types to v0.20.0

## 0.15.3

Fri, 30 Sep 2022 00:54:37 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.19.2

## 0.15.2

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.19.1

## 0.15.1

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.19.0

## 0.15.0

Mon, 29 Aug 2022 23:21:44 GMT

### Minor changes

- Added unit tests (nkhalil942@gmail.com)

## 0.14.0

Thu, 14 Jul 2022 18:09:50 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.18.0

## 0.13.0

Wed, 25 May 2022 18:43:10 GMT

### Minor changes

- Add text implementation v2 (email not defined)
- Bump @fluentui-react-native/theme-types to v0.17.0

### Patches

- beachball sync (krsiler@microsoft.com)
- Version bump for packages to attempt to fix NPM publish pipeline (krsiler@microsoft.com)

## 0.11.0

Sat, 21 May 2022 01:47:57 GMT

### Minor changes

- Add shadows to the theme (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.15.0

## 0.10.2

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/theme-types to v0.14.3

## 0.10.1

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- initial Text implementation (email not defined)
- Bump @fluentui-react-native/theme-types to v0.14.2

## 0.10.0

Tue, 19 Apr 2022 16:54:55 GMT

### Minor changes

- Move alias tokens to default theme (ruaraki@microsoft.com)

## 0.9.4

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.15.0

## 0.9.3

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.14.0

## 0.9.2

Thu, 31 Mar 2022 07:27:48 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/theme-tokens to v0.13.2
- Bump @fluentui-react-native/theme-types to v0.14.1

## 0.9.1

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.13.1

## 0.9.0

Thu, 03 Mar 2022 20:20:09 GMT

### Minor changes

- New alias tokens (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-tokens to v0.13.0
- Bump @fluentui-react-native/theme-types to v0.14.0

## 0.8.10

Thu, 17 Feb 2022 01:22:01 GMT

### Patches

- Fix up package.json files (ruaraki@microsoft.com)

## 0.8.9

Wed, 02 Feb 2022 02:29:07 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.12.0

## 0.8.8

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.11.6

## 0.8.7

Fri, 14 Jan 2022 01:00:04 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/theme-tokens to v0.11.5
- Bump @fluentui-react-native/theme-types to v0.13.3

## 0.8.6

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.11.4
- Bump @fluentui-react-native/theme-types to v0.13.2

## 0.8.5

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.11.3

## 0.8.4

Mon, 20 Dec 2021 22:56:01 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/memo-cache to v1.1.7
- Bump @fluentui-react-native/theme-tokens to v0.11.2
- Bump @fluentui-react-native/theme-types to v0.13.1

## 0.8.3

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.1.6

## 0.8.2

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.11.1

## 0.8.1

Thu, 16 Dec 2021 19:10:31 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.11.0

## 0.8.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.10.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.13.0 (afoxman@microsoft.com)

## 0.7.9

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.9.2 (67026167+chiuam@users.noreply.github.com)

## 0.7.8

Mon, 01 Nov 2021 18:53:37 GMT

### Patches

- Pipe changes through theme system (ruaraki@microsoft.com)

## 0.7.7

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @fluentui-react-native/memo-cache to v1.1.5 (ruaraki@microsoft.com)

## 0.7.6

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.9.0 (email not defined)

## 0.7.5

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.8.0 (ruaraki@microsoft.com)

## 0.7.4

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.7.3

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- adding an adapter for macOS (67026167+chiuam@users.noreply.github.com)

## 0.7.2

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Add check for undefined (ruaraki@microsoft.com)

## 0.7.1

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.7.1 (ruaraki@microsoft.com)

## 0.7.0

Thu, 09 Sep 2021 22:12:19 GMT

### Minor changes

- Integrate updated themes (ruaraki@microsoft.com)

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.7.0 (ruaraki@microsoft.com)

## 0.6.1

Thu, 09 Sep 2021 20:03:01 GMT

### Patches

- Reshape input (ruaraki@microsoft.com)

## 0.6.0

Thu, 26 Aug 2021 21:02:08 GMT

### Minor changes

- Add HC plumbing (ruaraki@microsoft.com)

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.6.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.12.0 (ruaraki@microsoft.com)

## 0.5.3

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- fix text truncation for radio button (67026167+chiuam@users.noreply.github.com)

## 0.5.2

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.5.3 (ruaraki@microsoft.com)

## 0.5.1

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.5.0

Thu, 12 Aug 2021 17:23:44 GMT

### Minor changes

- rename an alias token to avoid name clash (ruaraki@microsoft.com)

### Patches

- Bump @fluentui-react-native/theme-types to v0.11.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-tokens to v0.5.1 (ruaraki@microsoft.com)

## 0.4.0

Tue, 10 Aug 2021 21:12:30 GMT

### Minor changes

- Add missing tokens (ruaraki@microsoft.com)

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.5.0 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/theme-types to v0.10.0 (ruaraki@microsoft.com)

## 0.3.8

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Clean up code a little (ruaraki@microsoft.com)

## 0.3.7

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.4.0 (ruaraki@microsoft.com)

## 0.3.6

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.3.5

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.3.5 (ruaraki@microsoft.com)

## 0.3.4

Fri, 06 Aug 2021 00:36:02 GMT

### Patches

- Bump @fluentui-react-native/theme-tokens to v0.3.4 (ruaraki@microsoft.com)

## 0.3.3

Wed, 04 Aug 2021 06:26:25 GMT

### Patches

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

## 0.3.2

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.3.1

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.3.0

Sat, 24 Jul 2021 00:28:25 GMT

### Minor changes

- createAliasTokens to generate alias token structure (email not defined)

## 0.2.5

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.2.4

Wed, 21 Jul 2021 21:46:12 GMT

### Patches

- Use peer dependencies for react-native version not dependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.2.1

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to libraries core and theming, run (ruaraki@microsoft.com)

## 0.2.0

Tue, 15 Jun 2021 00:55:36 GMT

### Minor changes

- Move getCurrentAppearence out (ruaraki@microsoft.com)
