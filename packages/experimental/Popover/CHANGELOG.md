# Change Log - @fluentui-react-native/popover

## 0.5.22

### Patch Changes

- @fluentui-react-native/framework@0.17.16

## 0.5.21

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/framework@0.17.15
  - @fluentui-react-native/framework-base@0.10.1

## 0.5.20

### Patch Changes

- Updated dependencies [c64353f]
  - @fluentui-react-native/framework-base@0.10.0
  - @fluentui-react-native/framework@0.17.14

## 0.5.19

### Patch Changes

- Updated dependencies [6fbd937]
  - @fluentui-react-native/framework-base@0.9.2
  - @fluentui-react-native/framework@0.17.13

## 0.5.18

### Patch Changes

- Updated dependencies [6b644ce]
  - @fluentui-react-native/framework-base@0.9.1
  - @fluentui-react-native/framework@0.17.12

## 0.5.17

### Patch Changes

- @fluentui-react-native/framework@0.17.11

## 0.5.16

### Patch Changes

- @fluentui-react-native/framework@0.17.10

## 0.5.15

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
  - @fluentui-react-native/adapters@0.15.2
  - @fluentui-react-native/framework@0.17.9
  - @fluentui-react-native/framework-base@0.9.0

## 0.5.14

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1
  - @fluentui-react-native/framework@0.17.8

## 0.5.13

### Patch Changes

- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0
  - @fluentui-react-native/framework@0.17.7

## 0.5.12

### Patch Changes

- @fluentui-react-native/framework@0.17.6

## 0.5.11

### Patch Changes

- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0
  - @fluentui-react-native/framework@0.17.5

## 0.5.10

### Patch Changes

- @fluentui-react-native/framework@0.17.4

## 0.5.9

### Patch Changes

- Updated dependencies [51fab45]
- Updated dependencies [cfef63e]
- Updated dependencies [cfef63e]
  - @fluentui-react-native/framework@0.17.3

## 0.5.8

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1
  - @fluentui-react-native/framework@0.17.2
  - @fluentui-react-native/adapters@0.15.1

## 0.5.7

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0
  - @fluentui-react-native/framework@0.17.1

## 0.5.6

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
  - @fluentui-react-native/adapters@0.15.0

## 0.5.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- 2f7c365: Add missing dependency on framework-base
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @fluentui-react-native/framework@0.16.1
  - @fluentui-react-native/framework-base@0.4.1
  - @fluentui-react-native/adapters@0.14.5

## 0.5.4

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
  - @fluentui-react-native/adapters@0.14.4

## 0.5.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/framework@0.15.3
  - @fluentui-react-native/adapters@0.14.3

## 0.5.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/framework@0.15.2
  - @fluentui-react-native/adapters@0.14.2

## 0.5.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/framework@0.15.1
  - @fluentui-react-native/adapters@0.14.1

## 0.5.0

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
  - @fluentui-react-native/framework@0.15.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:41 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.4.12

Tue, 05 Aug 2025 18:50:41 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.4.6

Tue, 15 Jul 2025 23:27:05 GMT

### Patches

- fix repo linting with new configs and version, fixing linting errors as well (jasonmo@microsoft.com)
- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)

## 0.4.3

Thu, 10 Jul 2025 19:20:19 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.4.2

Wed, 29 Jan 2025 23:43:53 GMT

### Patches

- fix tsconfig for jest types (sanajmi@microsoft.com)

## 0.4.0

Thu, 11 Apr 2024 18:08:39 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.3.10

Fri, 15 Mar 2024 16:26:20 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.3.9

Fri, 01 Mar 2024 20:39:12 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.3.8

Thu, 22 Feb 2024 23:27:46 GMT

### Patches

- Rework package json version notation (rofang@microsoft.com)
- Bump @fluentui-react-native/framework to v0.13.7

## 0.3.7

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.6

## 0.3.6

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.5

## 0.3.5

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.4

## 0.3.4

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.3

## 0.3.3

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.2

## 0.3.2

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.1

## 0.3.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.0

## 0.3.0

Thu, 09 Nov 2023 02:39:10 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.12.0
- Bump @fluentui-react-native/framework to v0.12.0

## 0.2.11

Tue, 07 Nov 2023 20:20:34 GMT

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/framework to v0.11.10

## 0.2.9

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.8

## 0.2.8

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.7

## 0.2.7

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.3
- Bump @fluentui-react-native/framework to v0.11.6

## 0.2.6

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.2
- Bump @fluentui-react-native/framework to v0.11.5

## 0.2.5

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.4

## 0.2.4

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.3

## 0.2.3

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.2

## 0.2.2

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.1
- Bump @fluentui-react-native/framework to v0.11.1

## 0.2.1

Mon, 12 Jun 2023 17:46:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.0

## 0.2.0

Mon, 05 Jun 2023 19:26:24 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.11.0
- Bump @fluentui-react-native/framework to v0.10.0

## 0.1.60

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.10

## 0.1.59

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.9

## 0.1.58

Tue, 21 Mar 2023 21:53:47 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.9.8

## 0.1.57

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.7

## 0.1.56

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.6

## 0.1.55

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.5

## 0.1.54

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.4

## 0.1.53

Fri, 24 Feb 2023 20:39:59 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.10.2
- Bump @fluentui-react-native/framework to v0.9.3

## 0.1.52

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.2

## 0.1.51

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.1

## 0.1.50

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.0

## 0.1.49

Thu, 02 Feb 2023 01:29:39 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.39

## 0.1.48

Wed, 01 Feb 2023 22:33:16 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.10.1
- Bump @fluentui-react-native/framework to v0.8.38

## 0.1.47

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.37

## 0.1.46

Wed, 25 Jan 2023 21:31:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.36

## 0.1.45

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.35

## 0.1.44

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.34

## 0.1.43

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.33

## 0.1.42

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.32

## 0.1.41

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.31

## 0.1.40

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.30

## 0.1.39

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.29

## 0.1.38

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.28

## 0.1.37

Tue, 27 Dec 2022 10:18:14 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.27

## 0.1.36

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.26

## 0.1.35

Fri, 09 Dec 2022 05:23:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.25

## 0.1.34

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.24

## 0.1.33

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.23

## 0.1.32

Thu, 01 Dec 2022 03:12:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.22

## 0.1.31

Mon, 28 Nov 2022 11:51:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.21

## 0.1.30

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.20

## 0.1.29

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.19

## 0.1.28

Tue, 08 Nov 2022 22:18:44 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.10.0
- Bump @fluentui-react-native/framework to v0.8.18

## 0.1.27

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.17

## 0.1.26

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.16

## 0.1.25

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.15

## 0.1.24

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.14

## 0.1.23

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.13

## 0.1.22

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.12

## 0.1.21

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.9.3
- Bump @fluentui-react-native/framework to v0.8.11

## 0.1.20

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.10

## 0.1.19

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.9

## 0.1.18

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.8

## 0.1.17

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.7

## 0.1.16

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.6

## 0.1.15

Fri, 30 Sep 2022 00:54:36 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.9.2
- Bump @fluentui-react-native/framework to v0.8.5

## 0.1.14

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.4

## 0.1.13

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.3

## 0.1.12

Wed, 14 Sep 2022 23:07:42 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.9.1
- Bump @fluentui-react-native/framework to v0.8.2

## 0.1.11

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.1

## 0.1.10

Thu, 14 Jul 2022 18:09:49 GMT

### Patches

- updated to rn 0.66 (duomaster01@gmail.com)
- Bump @fluentui-react-native/adapters to v0.9.0
- Bump @fluentui-react-native/framework to v0.8.0

## 0.1.9

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.32

## 0.1.8

Thu, 07 Jul 2022 21:24:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.31

## 0.1.7

Wed, 25 May 2022 18:43:09 GMT

### Patches

- beachball sync (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.30

## 0.1.6

Sat, 21 May 2022 16:18:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.28

## 0.1.5

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.27

## 0.1.4

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.26

## 0.1.3

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.25

## 0.1.2

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.24

## 0.1.1

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.23

## 0.1.0

Thu, 21 Apr 2022 18:15:38 GMT

### Minor changes

- Add empty Menu and Popover packages (ruaraki@microsoft.com)
