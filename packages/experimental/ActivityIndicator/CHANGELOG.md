# Change Log - @fluentui-react-native/experimental-activity-indicator

## 0.11.22

### Patch Changes

- @fluentui-react-native/framework@0.17.16

## 0.11.21

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/framework@0.17.15
  - @fluentui-react-native/framework-base@0.10.1

## 0.11.20

### Patch Changes

- Updated dependencies [c64353f]
  - @fluentui-react-native/framework-base@0.10.0
  - @fluentui-react-native/framework@0.17.14

## 0.11.19

### Patch Changes

- Updated dependencies [6fbd937]
  - @fluentui-react-native/framework-base@0.9.2
  - @fluentui-react-native/framework@0.17.13

## 0.11.18

### Patch Changes

- Updated dependencies [6b644ce]
  - @fluentui-react-native/framework-base@0.9.1
  - @fluentui-react-native/framework@0.17.12

## 0.11.17

### Patch Changes

- @fluentui-react-native/framework@0.17.11

## 0.11.16

### Patch Changes

- dc47e15: Refresh dependency alignment with current rnx-kit tools and remove retired depcheck configuration.
- @fluentui-react-native/framework@0.17.10

## 0.11.15

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
  - @fluentui-react-native/framework@0.17.9
  - @fluentui-react-native/framework-base@0.9.0

## 0.11.14

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1
  - @fluentui-react-native/framework@0.17.8

## 0.11.13

### Patch Changes

- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0
  - @fluentui-react-native/framework@0.17.7

## 0.11.12

### Patch Changes

- @fluentui-react-native/framework@0.17.6

## 0.11.11

### Patch Changes

- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0
  - @fluentui-react-native/framework@0.17.5

## 0.11.10

### Patch Changes

- @fluentui-react-native/framework@0.17.4

## 0.11.9

### Patch Changes

- Updated dependencies [51fab45]
- Updated dependencies [cfef63e]
- Updated dependencies [cfef63e]
  - @fluentui-react-native/framework@0.17.3

## 0.11.8

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1
  - @fluentui-react-native/framework@0.17.2

## 0.11.7

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0
  - @fluentui-react-native/framework@0.17.1

## 0.11.6

### Patch Changes

- 801d8b1: Switch to the released typescript 7
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes
- Updated dependencies [1eef74e]
- Updated dependencies [801d8b1]
- Updated dependencies [e2a4065]
- Updated dependencies [b28f021]
- Updated dependencies [5b5afea]
- Updated dependencies [d2690c9]
- Updated dependencies [9d2bb3e]
  - @fluentui-react-native/framework-base@0.5.0
  - @fluentui-react-native/framework@0.17.0

## 0.11.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- 2f7c365: Add missing dependency on framework-base
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @fluentui-react-native/framework@0.16.1
  - @fluentui-react-native/framework-base@0.4.1

## 0.11.4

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

## 0.11.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/framework@0.15.3

## 0.11.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/framework@0.15.2

## 0.11.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/framework@0.15.1

## 0.11.0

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

<!-- This log was last generated on Tue, 15 Jul 2025 23:27:19 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.10.7

Tue, 15 Jul 2025 23:27:19 GMT

### Patches

- fix: run beachball sync (sanajmi@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)

## 0.10.4

Thu, 10 Jul 2025 19:20:25 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.10.1

Fri, 12 Apr 2024 21:02:38 GMT

### Patches

- chore: Update react-native-svg to 15.1.0 (sanajmi@microsoft.com)

## 0.10.0

Thu, 11 Apr 2024 18:08:42 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.9.10

Fri, 15 Mar 2024 16:26:19 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.9.9

Fri, 01 Mar 2024 20:39:10 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.9.8

Thu, 22 Feb 2024 23:27:46 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.7

## 0.9.7

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.6

## 0.9.6

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.5

## 0.9.5

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.4

## 0.9.4

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.3

## 0.9.3

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.2

## 0.9.2

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.1

## 0.9.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.0

## 0.9.0

Thu, 09 Nov 2023 02:39:08 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.12.0

## 0.8.12

Tue, 07 Nov 2023 20:20:33 GMT

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/framework to v0.11.10

## 0.8.10

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.8

## 0.8.9

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.7

## 0.8.8

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.6

## 0.8.7

Wed, 23 Aug 2023 18:55:23 GMT

### Patches

- Update SVG dependencies (ruaraki@microsoft.com)

## 0.8.6

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.5

## 0.8.5

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.4

## 0.8.4

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.3

## 0.8.3

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.2

## 0.8.2

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.1

## 0.8.1

Mon, 12 Jun 2023 17:46:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.0

## 0.8.0

Mon, 05 Jun 2023 19:26:22 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/framework to v0.10.0

## 0.7.27

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.10

## 0.7.26

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.9

## 0.7.25

Tue, 21 Mar 2023 21:53:46 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.9.8

## 0.7.24

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.7

## 0.7.23

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.6

## 0.7.22

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.5

## 0.7.21

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.4

## 0.7.20

Fri, 24 Feb 2023 20:39:58 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.9.3

## 0.7.19

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.2

## 0.7.18

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.1

## 0.7.17

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.0

## 0.7.16

Thu, 02 Feb 2023 01:29:38 GMT

### Patches

- Add eslint to packages missing a config (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.8.39

## 0.7.15

Wed, 01 Feb 2023 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.38

## 0.7.14

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.37

## 0.7.13

Wed, 25 Jan 2023 21:31:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.36

## 0.7.12

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.35

## 0.7.11

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.34

## 0.7.10

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.33

## 0.7.9

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.32

## 0.7.8

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.31

## 0.7.7

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.30

## 0.7.6

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.29

## 0.7.5

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.28

## 0.7.4

Tue, 27 Dec 2022 10:18:14 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.27

## 0.7.3

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.26

## 0.7.2

Fri, 09 Dec 2022 05:23:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.25

## 0.7.1

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.24

## 0.7.0

Tue, 06 Dec 2022 02:02:55 GMT

### Minor changes

- Bump react-native-svg: 12.3.0 -> 12.5.0 (winlarry@microsoft.com)

## 0.6.23

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.23

## 0.6.22

Thu, 01 Dec 2022 03:12:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.22

## 0.6.21

Mon, 28 Nov 2022 11:51:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.21

## 0.6.20

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.20

## 0.6.19

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.19

## 0.6.18

Tue, 08 Nov 2022 22:18:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.18

## 0.6.17

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.17

## 0.6.16

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.16

## 0.6.15

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.15

## 0.6.14

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.14

## 0.6.13

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.13

## 0.6.12

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.12

## 0.6.11

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.11

## 0.6.10

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.10

## 0.6.9

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.9

## 0.6.8

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.8

## 0.6.7

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.7

## 0.6.6

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.6

## 0.6.5

Fri, 30 Sep 2022 00:54:35 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.8.5

## 0.6.4

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.4

## 0.6.3

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.3

## 0.6.2

Wed, 14 Sep 2022 23:07:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.2

## 0.6.1

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.1

## 0.6.0

Thu, 14 Jul 2022 18:09:51 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/framework to v0.8.0

## 0.5.31

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.32

## 0.5.30

Thu, 07 Jul 2022 21:24:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.31

## 0.5.29

Wed, 25 May 2022 18:43:08 GMT

### Patches

- beachball sync (krsiler@microsoft.com)
- Version bump for packages to attempt to fix NPM publish pipeline (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.30

## 0.5.27

Sat, 21 May 2022 16:18:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.28

## 0.5.26

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.27

## 0.5.25

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.26

## 0.5.24

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.25

## 0.5.23

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.24

## 0.5.22

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.23

## 0.5.21

Tue, 19 Apr 2022 16:54:55 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.22

## 0.5.20

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.21

## 0.5.19

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.20

## 0.5.18

Thu, 31 Mar 2022 07:27:48 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.19

## 0.5.17

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Update minimum rn svg version (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.18

## 0.5.16

Mon, 07 Mar 2022 19:15:33 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.17

## 0.5.15

Fri, 04 Mar 2022 23:43:09 GMT

### Patches

- Bump @rnx-kit/eslint-plugin from 0.2.10 to 0.2.11 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.16

## 0.5.14

Thu, 03 Mar 2022 20:20:09 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.15

## 0.5.13

Fri, 18 Feb 2022 23:27:11 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.14

## 0.5.12

Thu, 17 Feb 2022 01:22:02 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.13

## 0.5.11

Wed, 02 Feb 2022 02:29:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.12

## 0.5.10

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.11

## 0.5.9

Fri, 14 Jan 2022 01:00:02 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/framework to v0.7.10

## 0.5.8

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.9

## 0.5.7

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.8

## 0.5.6

Tue, 21 Dec 2021 20:56:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.7

## 0.5.5

Mon, 20 Dec 2021 22:56:00 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.6

## 0.5.4

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.5

## 0.5.3

Fri, 17 Dec 2021 22:06:58 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.4

## 0.5.2

Fri, 17 Dec 2021 19:53:21 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.3

## 0.5.1

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.2

## 0.5.0

Thu, 16 Dec 2021 19:10:29 GMT

### Minor changes

- Use Core ActivityIndicator as a fallback for FluentActivityIndicator (sanajmi@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.1

## 0.4.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Bump @fluentui-react-native/framework to v0.7.0 (afoxman@microsoft.com)

## 0.3.27

Fri, 12 Nov 2021 16:07:20 GMT

### Patches

- Use the native driver for the animation (sanajmi@microsoft.com)

## 0.3.26

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.6 (67026167+chiuam@users.noreply.github.com)

## 0.3.25

Mon, 01 Nov 2021 18:53:37 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.5 (ruaraki@microsoft.com)

## 0.3.24

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.4 (ruaraki@microsoft.com)

## 0.3.23

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.3 (ruaraki@microsoft.com)

## 0.3.22

Tue, 19 Oct 2021 20:23:36 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.2 (ruaraki@microsoft.com)

## 0.3.21

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.1 (ruaraki@microsoft.com)

## 0.3.20

Fri, 01 Oct 2021 17:52:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.0 (ruaraki@microsoft.com)

## 0.3.19

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.3.18

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- adding an adapter for macOS (67026167+chiuam@users.noreply.github.com)

## 0.3.17

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.38 (ruaraki@microsoft.com)

## 0.3.16

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.37 (ruaraki@microsoft.com)

## 0.3.15

Thu, 09 Sep 2021 22:12:19 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.36 (ruaraki@microsoft.com)

## 0.3.14

Thu, 09 Sep 2021 20:03:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.35 (ruaraki@microsoft.com)

## 0.3.13

Thu, 26 Aug 2021 21:02:08 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.34 (ruaraki@microsoft.com)

## 0.3.12

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- fix text truncation for radio button (67026167+chiuam@users.noreply.github.com)

## 0.3.11

Mon, 23 Aug 2021 23:35:47 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.32 (dake.3601@gmail.com)

## 0.3.10

Thu, 19 Aug 2021 18:31:21 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.31 (ruaraki@microsoft.com)

## 0.3.9

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.30 (ruaraki@microsoft.com)

## 0.3.8

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.3.7

Thu, 12 Aug 2021 17:23:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.28 (ruaraki@microsoft.com)

## 0.3.6

Tue, 10 Aug 2021 21:12:30 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.27 (ruaraki@microsoft.com)

## 0.3.5

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.26 (ruaraki@microsoft.com)

## 0.3.4

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.25 (ruaraki@microsoft.com)

## 0.3.3

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.23 (ruaraki@microsoft.com)

## 0.3.2

Fri, 06 Aug 2021 00:36:02 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.22 (ruaraki@microsoft.com)

## 0.3.1

Wed, 04 Aug 2021 16:54:20 GMT

### Patches

- move experimental Text to be written as compressible (jasonmo@microsoft.com)

## 0.3.0

Wed, 04 Aug 2021 06:26:25 GMT

### Minor changes

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @fluentui-react-native/framework to v0.5.20 (67026167+chiuam@users.noreply.github.com)

## 0.2.12

Tue, 03 Aug 2021 23:48:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.19 (jasonmo@microsoft.com)

## 0.2.11

Tue, 03 Aug 2021 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.18 (jasonmo@microsoft.com)

## 0.2.10

Thu, 29 Jul 2021 17:53:12 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.17 (jasonmo@microsoft.com)

## 0.2.9

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.2.8

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.2.7

Sun, 25 Jul 2021 16:30:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.14 (email not defined)

## 0.2.1

Sat, 17 Jul 2021 00:39:49 GMT

### Patches

- Version bump for packages to attempt to fix NPM publish pipeline (chripear@microsoft.com)

## 0.2.0

Fri, 16 Jul 2021 18:25:45 GMT

### Minor changes

- Add ActivityIndicator Component Test (t-lindaweng@microsoft.com)
