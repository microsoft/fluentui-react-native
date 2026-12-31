# Change Log - @fluentui-react-native/experimental-avatar

## 0.22.22

### Patch Changes

- @fluentui-react-native/framework@0.17.16

## 0.22.21

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/framework@0.17.15
  - @fluentui-react-native/framework-base@0.10.1

## 0.22.20

### Patch Changes

- Updated dependencies [c64353f]
  - @fluentui-react-native/framework-base@0.10.0
  - @fluentui-react-native/framework@0.17.14

## 0.22.19

### Patch Changes

- Updated dependencies [6fbd937]
  - @fluentui-react-native/framework-base@0.9.2
  - @fluentui-react-native/framework@0.17.13

## 0.22.18

### Patch Changes

- Updated dependencies [6b644ce]
  - @fluentui-react-native/framework-base@0.9.1
  - @fluentui-react-native/framework@0.17.12

## 0.22.17

### Patch Changes

- @fluentui-react-native/framework@0.17.11

## 0.22.16

### Patch Changes

- @fluentui-react-native/framework@0.17.10

## 0.22.15

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- f550cfb: Import `React` in iOS Swift sources only when the module is available, so hosts can provide React Native headers through an Objective-C bridging header.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
  - @fluentui-react-native/framework@0.17.9
  - @fluentui-react-native/framework-base@0.9.0

## 0.22.14

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1
  - @fluentui-react-native/framework@0.17.8

## 0.22.13

### Patch Changes

- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0
  - @fluentui-react-native/framework@0.17.7

## 0.22.12

### Patch Changes

- @fluentui-react-native/framework@0.17.6

## 0.22.11

### Patch Changes

- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0
  - @fluentui-react-native/framework@0.17.5

## 0.22.10

### Patch Changes

- @fluentui-react-native/framework@0.17.4

## 0.22.9

### Patch Changes

- Updated dependencies [51fab45]
- Updated dependencies [cfef63e]
- Updated dependencies [cfef63e]
  - @fluentui-react-native/framework@0.17.3

## 0.22.8

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1
  - @fluentui-react-native/framework@0.17.2

## 0.22.7

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0
  - @fluentui-react-native/framework@0.17.1

## 0.22.6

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

## 0.22.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- 2f7c365: Add missing dependency on framework-base
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @fluentui-react-native/framework@0.16.1
  - @fluentui-react-native/framework-base@0.4.1

## 0.22.4

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- 23aa900: Explicitly declare `react-native` exports condition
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

## 0.22.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/framework@0.15.3

## 0.22.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/framework@0.15.2

## 0.22.1

### Patch Changes

- f72b43a: Fix codegen definitions for native components in repo
- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/framework@0.15.1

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
  - @fluentui-react-native/framework@0.15.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:42 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.21.14

Tue, 05 Aug 2025 18:50:42 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.21.8

Tue, 15 Jul 2025 23:27:20 GMT

### Patches

- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)

## 0.21.5

Thu, 10 Jul 2025 19:20:24 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.21.4

Wed, 29 Jan 2025 23:43:55 GMT

### Patches

- fix tsconfig for jest types (sanajmi@microsoft.com)

## 0.21.2

Thu, 02 May 2024 03:33:29 GMT

### Patches

- Use getConstants() when accessing constants from TurboModules/NativeModules (30809111+acoates-ms@users.noreply.github.com)

## 0.21.1

Mon, 15 Apr 2024 21:31:43 GMT

### Patches

- Ensure build output has the generated view configs (30809111+acoates-ms@users.noreply.github.com)

## 0.21.0

Thu, 11 Apr 2024 18:08:37 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.20.13

Tue, 09 Apr 2024 22:45:55 GMT

### Patches

- Allow turbomodule for avatar constants (30809111+acoates-ms@users.noreply.github.com)

## 0.20.12

Fri, 29 Mar 2024 18:07:00 GMT

### Patches

- Use codegenNativeComponent so JS View configs can be generated for all native components (30809111+acoates-ms@users.noreply.github.com)

## 0.20.10

Fri, 15 Mar 2024 16:26:19 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.20.9

Fri, 01 Mar 2024 20:39:10 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.20.8

Thu, 22 Feb 2024 23:27:46 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.7

## 0.20.7

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.6

## 0.20.6

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.5

## 0.20.5

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.4

## 0.20.4

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.3

## 0.20.3

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.2

## 0.20.2

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.1

## 0.20.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.0

## 0.20.0

Thu, 09 Nov 2023 02:39:08 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/component-cache to v1.6.0
- Bump @fluentui-react-native/framework to v0.12.0

## 0.19.11

Tue, 07 Nov 2023 20:20:33 GMT

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/framework to v0.11.10

## 0.19.9

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.8

## 0.19.8

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.7

## 0.19.7

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.6

## 0.19.6

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.5

## 0.19.5

Wed, 09 Aug 2023 22:02:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.4

## 0.19.4

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.3

## 0.19.3

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.2

## 0.19.2

Mon, 10 Jul 2023 17:25:04 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.5.1

## 0.19.1

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.1

## 0.19.0

Mon, 12 Jun 2023 17:46:43 GMT

### Minor changes

- Changes for treeshake to work (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/framework to v0.11.0

## 0.18.0

Mon, 05 Jun 2023 19:26:22 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.5.0
- Bump @fluentui-react-native/framework to v0.10.0

## 0.17.25

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.10

## 0.17.24

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.9

## 0.17.23

Tue, 21 Mar 2023 21:53:46 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.9.8

## 0.17.22

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.7

## 0.17.21

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.6

## 0.17.20

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.5

## 0.17.19

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.4

## 0.17.18

Fri, 24 Feb 2023 20:39:58 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/component-cache to v1.4.4
- Bump @fluentui-react-native/framework to v0.9.3

## 0.17.17

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.2

## 0.17.16

Fri, 17 Feb 2023 06:30:14 GMT

### Patches

- Update native modules to FUA 0.13 (mischreiber@microsoft.com)

## 0.17.15

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.1

## 0.17.14

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.0

## 0.17.13

Thu, 02 Feb 2023 01:29:38 GMT

### Patches

- Add eslint to packages missing a config (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.8.39

## 0.17.12

Wed, 01 Feb 2023 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.4.3
- Bump @fluentui-react-native/framework to v0.8.38

## 0.17.11

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.37

## 0.17.10

Wed, 25 Jan 2023 21:31:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.36

## 0.17.9

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.35

## 0.17.8

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.34

## 0.17.7

Sun, 15 Jan 2023 14:58:55 GMT

### Patches

- Apply prettier (ruaraki@microsoft.com)

## 0.17.6

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.33

## 0.17.5

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.32

## 0.17.4

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.31

## 0.17.3

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.30

## 0.17.2

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.29

## 0.17.1

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.28

## 0.17.0

Tue, 27 Dec 2022 21:34:48 GMT

### Minor changes

- Update Mac (67026548+huwilkes@users.noreply.github.com)

## 0.16.31

Tue, 27 Dec 2022 10:18:14 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.27

## 0.16.30

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.26

## 0.16.29

Fri, 09 Dec 2022 05:23:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.25

## 0.16.28

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.24

## 0.16.27

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.23

## 0.16.26

Thu, 01 Dec 2022 03:12:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.22

## 0.16.25

Mon, 28 Nov 2022 11:51:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.21

## 0.16.24

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.20

## 0.16.23

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.19

## 0.16.22

Tue, 08 Nov 2022 22:18:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.18

## 0.16.21

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.17

## 0.16.20

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.16

## 0.16.19

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.15

## 0.16.18

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.14

## 0.16.17

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.13

## 0.16.16

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.12

## 0.16.15

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.11

## 0.16.14

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.10

## 0.16.13

Wed, 12 Oct 2022 13:07:10 GMT

### Patches

- Fix autolinking for iOS (4123478+tido64@users.noreply.github.com)

## 0.16.12

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.9

## 0.16.11

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.8

## 0.16.10

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.7

## 0.16.9

Mon, 03 Oct 2022 16:40:48 GMT

### Patches

- Bump @fluentui-react-native/component-cache to v1.4.2

## 0.16.8

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.6

## 0.16.7

Fri, 30 Sep 2022 00:54:35 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.4.1
- Bump @fluentui-react-native/framework to v0.8.5

## 0.16.6

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.4

## 0.16.5

Tue, 20 Sep 2022 23:28:25 GMT

### Patches

- Bumping FUA version (sophialee.0416@gmail.com)

## 0.16.4

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.3

## 0.16.3

Wed, 14 Sep 2022 23:07:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.2

## 0.16.2

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.1

## 0.16.1

Fri, 05 Aug 2022 20:00:03 GMT

### Patches

- update fua version (hyshin@microsoft.com)

## 0.16.0

Thu, 14 Jul 2022 18:09:51 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.4.0
- Bump @fluentui-react-native/framework to v0.8.0

## 0.15.3

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.32

## 0.15.2

Thu, 07 Jul 2022 21:24:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.31

## 0.15.1

Thu, 23 Jun 2022 16:08:07 GMT

### Patches

- Bump FUA podspecs/podfile.lock to 0.5.2 (78454019+lyzhan7@users.noreply.github.com)

## 0.15.0

Tue, 21 Jun 2022 21:07:14 GMT

### Minor changes

- Renamed Avatar to NativeAvatar, JSAvatar to Avatar (v.kozova13@gmail.com)

## 0.14.45

Tue, 21 Jun 2022 20:05:26 GMT

### Patches

- Rewrote tests using it.each method (v.kozova13@gmail.com)

## 0.14.44

Thu, 16 Jun 2022 19:11:01 GMT

### Patches

- Added ring configuration (v.kozova13@gmail.com)

## 0.14.43

Thu, 16 Jun 2022 17:09:28 GMT

### Patches

- Fixed error on Mac and Windows in getINitials method (v.kozova13@gmail.com)
- apple: remove unneccesary build settings from podspec (sanajmi@microsoft.com)

## 0.14.42

Thu, 16 Jun 2022 09:39:38 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.43

## 0.14.41

Wed, 15 Jun 2022 07:59:57 GMT

### Patches

- Added a new example to Tester (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.42

## 0.14.40

Mon, 13 Jun 2022 23:58:18 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.41
- Bump @fluentui-react-native/interactive-hooks to v0.16.3

## 0.14.39

Wed, 08 Jun 2022 21:52:34 GMT

### Patches

- Added missing colors from PersonaCoin, exposed colors as props (v.kozova13@gmail.com)

## 0.14.38

Mon, 06 Jun 2022 19:20:10 GMT

### Patches

- Fixed accessibility bug (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.40
- Bump @fluentui-react-native/icon to v0.12.1
- Bump @fluentui-react-native/interactive-hooks to v0.16.2

## 0.14.37

Mon, 06 Jun 2022 18:30:37 GMT

### Patches

- Added Avatar migration and added image prop (v.kozova13@gmail.com)

## 0.14.36

Mon, 06 Jun 2022 08:34:25 GMT

### Patches

- Fixed SVG icon size and color for the Avatar (v.kozova13@gmail.com)

## 0.14.35

Thu, 02 Jun 2022 09:23:22 GMT

### Patches

- Added font customization, fixed neutral, colorful and brand colors (v.kozova13@gmail.com)

## 0.14.34

Thu, 26 May 2022 21:22:22 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.39
- Bump @fluentui-react-native/icon to v0.12.0
- Bump @fluentui-react-native/interactive-hooks to v0.16.1

## 0.14.33

Thu, 26 May 2022 00:33:11 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.38
- Bump @fluentui-react-native/interactive-hooks to v0.16.0

## 0.14.32

Wed, 25 May 2022 18:43:08 GMT

### Patches

- beachball sync (krsiler@microsoft.com)
- Bump @fluentui-react-native/badge to v0.0.37
- Bump @fluentui-react-native/framework to v0.7.30
- Bump @fluentui-react-native/icon to v0.11.25
- Bump @fluentui-react-native/interactive-hooks to v0.15.10
- Bump @fluentui-react-native/theme-tokens to v0.18.0
- Bump @fluentui-react-native/tokens to v0.14.0

## 0.14.31

Sat, 21 May 2022 17:39:28 GMT

### Patches

- Fixed size customization (v.kozova13@gmail.com)

## 0.14.30

Sat, 21 May 2022 16:18:06 GMT

### Patches

- Added documentation for the Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.36
- Bump @fluentui-react-native/framework to v0.7.28
- Bump @fluentui-react-native/icon to v0.11.23
- Bump @fluentui-react-native/interactive-hooks to v0.15.8
- Bump @fluentui-react-native/tokens to v0.12.2

## 0.14.29

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.35
- Bump @fluentui-react-native/framework to v0.7.27
- Bump @fluentui-react-native/icon to v0.11.22
- Bump @fluentui-react-native/interactive-hooks to v0.15.7
- Bump @fluentui-react-native/theme-tokens to v0.16.3
- Bump @fluentui-react-native/tokens to v0.12.1

## 0.14.28

Thu, 19 May 2022 20:09:25 GMT

### Patches

- Added color generator depending on theme (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.34

## 0.14.27

Tue, 17 May 2022 16:41:49 GMT

### Patches

- Added getInitials method and tests for that (v.kozova13@gmail.com)

## 0.14.26

Tue, 10 May 2022 18:33:23 GMT

### Patches

- Added font and color tokens (v.kozova13@gmail.com)

## 0.14.25

Tue, 10 May 2022 17:20:22 GMT

### Patches

- Changed badge appearance according to the spec, changed sizes to align with Web (v.kozova13@gmail.com)

## 0.14.24

Thu, 05 May 2022 19:08:12 GMT

### Patches

- Added svgEnabled check to the Avatar (v.kozova13@gmail.com)

## 0.14.23

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.33
- Bump @fluentui-react-native/icon to v0.11.21
- Bump @fluentui-react-native/interactive-hooks to v0.15.6
- Bump @fluentui-react-native/framework to v0.7.26
- Bump @fluentui-react-native/tokens to v0.12.0

## 0.14.22

Wed, 04 May 2022 09:56:42 GMT

### Patches

- Changed colors for the Avatar (v.kozova13@gmail.com)

## 0.14.21

Mon, 02 May 2022 22:14:40 GMT

### Patches

- Fix avatar dependency (ruaraki@microsoft.com)

## 0.14.20

Sat, 30 Apr 2022 06:33:42 GMT

### Patches

- Move to official 0.5.0 release (mischreiber@microsoft.com)
- Bump @fluentui-react-native/icon to v0.11.20
- Bump @fluentui-react-native/interactive-hooks to v0.15.5

## 0.14.19

Fri, 29 Apr 2022 21:54:17 GMT

### Patches

- Added sizes to the Avatar (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.32
- Bump @fluentui-react-native/icon to v0.11.20
- Bump @fluentui-react-native/interactive-hooks to v0.15.5

## 0.14.18

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.31
- Bump @fluentui-react-native/framework to v0.7.25
- Bump @fluentui-react-native/tokens to v0.11.11

## 0.14.17

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.30
- Bump @fluentui-react-native/framework to v0.7.24
- Bump @fluentui-react-native/theme-tokens to v0.16.2
- Bump @fluentui-react-native/tokens to v0.11.10

## 0.14.16

Tue, 26 Apr 2022 20:45:13 GMT

### Patches

- Changed props according to the spec (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.29

## 0.14.15

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/badge to v0.0.28
- Bump @fluentui-react-native/framework to v0.7.23
- Bump @fluentui-react-native/theme-tokens to v0.16.1

## 0.14.14

Wed, 20 Apr 2022 10:53:38 GMT

### Patches

- Replaced presence prop from PersonaCoin with the new PresenceBadge (v.kozova13@gmail.com)
- Bump @fluentui-react-native/badge to v0.0.27

## 0.14.13

Tue, 19 Apr 2022 16:54:55 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.22
- Bump @fluentui-react-native/theme-tokens to v0.16.0

## 0.14.12

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.21
- Bump @fluentui-react-native/theme-tokens to v0.15.0

## 0.14.11

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.20
- Bump @fluentui-react-native/theme-tokens to v0.14.0

## 0.14.10

Thu, 31 Mar 2022 07:27:48 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.8.5
- Bump @fluentui-react-native/component-cache to v1.3.2
- Bump @fluentui-react-native/framework to v0.7.19
- Bump @fluentui-react-native/theme-tokens to v0.13.2
- Bump @fluentui-react-native/tokens to v0.11.9
- Bump @fluentui-react-native/use-styling to v0.8.3

## 0.14.9

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.18
- Bump @fluentui-react-native/theme-tokens to v0.13.1

## 0.14.8

Mon, 07 Mar 2022 19:15:33 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.8.4
- Bump @fluentui-react-native/framework to v0.7.17
- Bump @fluentui-react-native/tokens to v0.11.8

## 0.14.7

Fri, 04 Mar 2022 23:43:09 GMT

### Patches

- Bump @rnx-kit/eslint-plugin from 0.2.10 to 0.2.11 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.16

## 0.14.6

Thu, 03 Mar 2022 20:20:09 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.15
- Bump @fluentui-react-native/theme-tokens to v0.13.0
- Bump @fluentui-react-native/tokens to v0.11.7

## 0.14.5

Fri, 18 Feb 2022 23:27:11 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.8.3
- Bump @fluentui-react-native/framework to v0.7.14
- Bump @fluentui-react-native/tokens to v0.11.6

## 0.14.4

Thu, 17 Feb 2022 01:22:02 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.13

## 0.14.3

Wed, 02 Feb 2022 02:29:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.12
- Bump @fluentui-react-native/theme-tokens to v0.12.0

## 0.14.2

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.11
- Bump @fluentui-react-native/theme-tokens to v0.11.6

## 0.14.1

Fri, 14 Jan 2022 01:00:02 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/framework to v0.7.10
- Bump @fluentui-react-native/theme-tokens to v0.11.5
- Bump @fluentui-react-native/tokens to v0.11.5

## 0.14.0

Tue, 11 Jan 2022 12:27:30 GMT

### Minor changes

- added active and activeAppearance props (vkozlova@microsoft.com)

## 0.13.10

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.9
- Bump @fluentui-react-native/theme-tokens to v0.11.4
- Bump @fluentui-react-native/tokens to v0.11.4

## 0.13.9

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.8
- Bump @fluentui-react-native/theme-tokens to v0.11.3

## 0.13.8

Tue, 21 Dec 2021 20:56:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.7

## 0.13.7

Mon, 20 Dec 2021 22:56:00 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.8.2
- Bump @fluentui-react-native/component-cache to v1.3.1
- Bump @fluentui-react-native/framework to v0.7.6
- Bump @fluentui-react-native/theme-tokens to v0.11.2
- Bump @fluentui-react-native/tokens to v0.11.3
- Bump @fluentui-react-native/use-styling to v0.8.2

## 0.13.6

Sat, 18 Dec 2021 04:15:05 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.5
- Bump @fluentui-react-native/tokens to v0.11.2
- Bump @fluentui-react-native/use-styling to v0.8.1

## 0.13.5

Fri, 17 Dec 2021 22:06:58 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.4

## 0.13.4

Fri, 17 Dec 2021 19:53:21 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.3

## 0.13.3

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.7.2
- Bump @fluentui-react-native/theme-tokens to v0.11.1

## 0.13.2

Thu, 16 Dec 2021 19:10:29 GMT

### Patches

- Added shape prop to Avatar (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/adapters to v0.8.1
- Bump @fluentui-react-native/framework to v0.7.1
- Bump @fluentui-react-native/theme-tokens to v0.11.0
- Bump @fluentui-react-native/tokens to v0.11.1

## 0.13.1

Wed, 17 Nov 2021 21:07:06 GMT

### Patches

- fix Avatar not working on iOS (sanajmi@microsoft.com)

## 0.13.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Moved Avatar (PersonaCoin) to framework v2. (v.kozlova13@gmail.com)
- Bump @fluentui-react-native/adapters to v0.8.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/tokens to v0.11.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/framework to v0.7.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/component-cache to v1.3.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/use-styling to v0.8.0 (afoxman@microsoft.com)
- Bump @fluentui-react-native/theme-tokens to v0.10.0 (afoxman@microsoft.com)

## 0.12.19

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.6 (67026167+chiuam@users.noreply.github.com)

## 0.12.18

Mon, 08 Nov 2021 20:52:15 GMT

### Patches

- Bump macOS minimum version to 10.15 (sanajmi@microsoft.com)

## 0.12.17

Mon, 01 Nov 2021 18:53:37 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.5 (ruaraki@microsoft.com)

## 0.12.16

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.4 (ruaraki@microsoft.com)

## 0.12.15

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.3 (ruaraki@microsoft.com)

## 0.12.14

Tue, 19 Oct 2021 20:23:36 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.2 (ruaraki@microsoft.com)

## 0.12.13

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.1 (ruaraki@microsoft.com)

## 0.12.12

Fri, 01 Oct 2021 17:52:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.6.0 (ruaraki@microsoft.com)

## 0.12.11

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.12.10

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- adding an adapter for macOS (67026167+chiuam@users.noreply.github.com)

## 0.12.9

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.38 (ruaraki@microsoft.com)

## 0.12.8

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.37 (ruaraki@microsoft.com)

## 0.12.7

Thu, 09 Sep 2021 22:12:19 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.36 (ruaraki@microsoft.com)

## 0.12.6

Thu, 09 Sep 2021 20:03:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.35 (ruaraki@microsoft.com)

## 0.12.5

Thu, 26 Aug 2021 21:02:08 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.34 (ruaraki@microsoft.com)

## 0.12.4

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- fix text truncation for radio button (67026167+chiuam@users.noreply.github.com)

## 0.12.3

Mon, 23 Aug 2021 23:35:47 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.32 (dake.3601@gmail.com)

## 0.12.2

Thu, 19 Aug 2021 18:31:21 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.31 (ruaraki@microsoft.com)

## 0.12.1

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.30 (ruaraki@microsoft.com)

## 0.12.0

Wed, 18 Aug 2021 20:17:46 GMT

### Minor changes

- fix for radio group on macOS (67026167+chiuam@users.noreply.github.com)

## 0.11.9

Tue, 17 Aug 2021 20:02:00 GMT

### Patches

- MSF -> FRN for most objective C prefixes (sanajmi@microsoft.com)

## 0.11.8

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.11.7

Fri, 13 Aug 2021 09:05:57 GMT

### Patches

- Update apple native code and build flags (sanajmi@microsoft.com)

## 0.11.6

Thu, 12 Aug 2021 17:23:44 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.28 (ruaraki@microsoft.com)

## 0.11.5

Tue, 10 Aug 2021 21:12:30 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.27 (ruaraki@microsoft.com)

## 0.11.4

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.26 (ruaraki@microsoft.com)

## 0.11.3

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.25 (ruaraki@microsoft.com)

## 0.11.2

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.11.1

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.23 (ruaraki@microsoft.com)

## 0.11.0

Fri, 06 Aug 2021 00:36:02 GMT

### Minor changes

- Update Avatar to use latest SwiftUI Implementation from FluentUI Apple (sanajmi@microsoft.com)

### Patches

- Bump @fluentui-react-native/framework to v0.5.22 (ruaraki@microsoft.com)

## 0.10.1

Wed, 04 Aug 2021 16:54:20 GMT

### Patches

- move experimental Text to be written as compressible (jasonmo@microsoft.com)

## 0.10.0

Wed, 04 Aug 2021 06:26:25 GMT

### Minor changes

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

### Patches

- Bump @fluentui-react-native/component-cache to v1.2.3 (67026167+chiuam@users.noreply.github.com)
- Bump @fluentui-react-native/framework to v0.5.20 (67026167+chiuam@users.noreply.github.com)

## 0.9.17

Tue, 03 Aug 2021 23:48:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.19 (jasonmo@microsoft.com)

## 0.9.16

Tue, 03 Aug 2021 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.18 (jasonmo@microsoft.com)

## 0.9.15

Thu, 29 Jul 2021 17:53:12 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.17 (jasonmo@microsoft.com)

## 0.9.14

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.9.13

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.9.12

Sun, 25 Jul 2021 16:30:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.5.14 (email not defined)

## 0.9.8

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.9.1

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to experimental, run (ruaraki@microsoft.com)

## 0.9.0

Tue, 15 Jun 2021 00:55:36 GMT

### Minor changes

- Handle ColorValue instead of string as color type (ruaraki@microsoft.com)

## 0.8.0

Tue, 25 May 2021 00:42:50 GMT

### Minor changes

- Add hideInsideGapForBorder prop to experimental avatar (sanajmi@microsoft.com)

## 0.7.1

Wed, 07 Apr 2021 23:41:02 GMT

### Patches

- Add the rainbow gradient border image test case to experimental avatar (#654) (tamasane@gmail.com)

## 0.7.0

Wed, 07 Apr 2021 22:19:35 GMT

### Minor changes

- add test case for custom border image (sanajmi@microsoft.com)

### Patches

- Add an NSNull check to the image property (sanajmi@microsoft.com)

## 0.6.2

Thu, 11 Mar 2021 19:48:16 GMT

### Patches

- Update FluentTester to be mobile friendly on iOS (saadnajmi2@gmail.com)

## 0.6.1

Wed, 10 Mar 2021 04:33:26 GMT

### Patches

- Add a native theming module for iOS (saadnajmi2@gmail.com)

## 0.6.0

Mon, 08 Mar 2021 18:43:59 GMT

### Minor changes

- Update FluentUI Apple dependency to 0.2.2, set minimum iOS to 13 (saadnajmi2@gmail.com)

## 0.5.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

### Patches

- Base theme on macOS changed to apple theme (saadnajmi2@gmail.com)

## 0.4.3

Mon, 01 Mar 2021 22:53:12 GMT

### Patches

- Update deps (warleu@microsoft.com)

## 0.4.2

Fri, 12 Feb 2021 19:45:36 GMT

### Patches

- Update FluentUI Apple version (saadnajmi2@gmail.com)

## 0.4.0

Wed, 13 Jan 2021 16:44:06 GMT

### Minor changes

- Added macOS implementation of experimental avatar (saadnajmi2@gmail.com)

## 0.3.1

Sat, 12 Dec 2020 04:27:11 GMT

### Patches

- Fixed bug where AvatarSize was not properly set (saadnajmi2@gmail.com)

## 0.3.0

Thu, 10 Dec 2020 08:37:43 GMT

### Minor changes

- Changed image prop name and type to imageSource and ImageURISource (saadnajmi2@gmail.com)

## 0.2.3

Sat, 24 Oct 2020 06:35:04 GMT

### Patches

- Updated Avatar metadata in podspec and package.json (saadnajmi2@gmail.com)

## 0.2.0

Mon, 19 Oct 2020 18:16:36 GMT

### Minor changes

- New experimental component avatar (saadnajmi2@gmail.com)
