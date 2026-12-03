# Change Log - @fluentui-react-native/interactive-hooks

## 0.28.16

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/framework-base@0.10.1

## 0.28.15

### Patch Changes

- Updated dependencies [c64353f]
  - @fluentui-react-native/framework-base@0.10.0

## 0.28.14

### Patch Changes

- Updated dependencies [6fbd937]
  - @fluentui-react-native/framework-base@0.9.2

## 0.28.13

### Patch Changes

- Updated dependencies [6b644ce]
  - @fluentui-react-native/framework-base@0.9.1

## 0.28.12

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- Updated dependencies [cfa4c66]
- Updated dependencies [cfa4c66]
- Updated dependencies [e2092f9]
- Updated dependencies [e2092f9]
- Updated dependencies [60121de]
  - @fluentui-react-native/adapters@0.15.2
  - @fluentui-react-native/framework-base@0.9.0

## 0.28.11

### Patch Changes

- Updated dependencies [3dbc30f]
  - @fluentui-react-native/framework-base@0.8.1

## 0.28.10

### Patch Changes

- Updated dependencies [65245b4]
  - @fluentui-react-native/framework-base@0.8.0

## 0.28.9

### Patch Changes

- Updated dependencies [24be698]
  - @fluentui-react-native/framework-base@0.7.0

## 0.28.8

### Patch Changes

- cbd319c: Bump package to publish via ESRP (no changes)
- Updated dependencies [5bc9e81]
- Updated dependencies [5bc9e81]
- Updated dependencies [cbd319c]
  - @fluentui-react-native/framework-base@0.6.1
  - @fluentui-react-native/adapters@0.15.1

## 0.28.7

### Patch Changes

- Updated dependencies [778d82b]
- Updated dependencies [3abc13a]
- Updated dependencies [778d82b]
  - @fluentui-react-native/framework-base@0.6.0

## 0.28.6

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
  - @fluentui-react-native/adapters@0.15.0

## 0.28.5

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- 6805bf5: Change base furn packages to stricter types
- Updated dependencies [6c2d6e6]
- Updated dependencies [6805bf5]
  - @fluentui-react-native/framework-base@0.4.1
  - @fluentui-react-native/adapters@0.14.5

## 0.28.4

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- 51ee2fe: Bump win32 to 0.81
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings
- Updated dependencies [ce37a6d]
- Updated dependencies [b5a686c]
- Updated dependencies [ad85949]
- Updated dependencies [f10715d]
- Updated dependencies [1598157]
  - @fluentui-react-native/framework-base@0.4.0
  - @fluentui-react-native/adapters@0.14.4

## 0.28.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint
- Updated dependencies [9cf4444]
  - @fluentui-react-native/framework-base@0.3.3
  - @fluentui-react-native/adapters@0.14.3

## 0.28.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings
- Updated dependencies [8a7b549]
  - @fluentui-react-native/framework-base@0.3.2
  - @fluentui-react-native/adapters@0.14.2

## 0.28.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering
- Updated dependencies [0d6e9c1]
- Updated dependencies [ac6e7af]
  - @fluentui-react-native/framework-base@0.3.1
  - @fluentui-react-native/adapters@0.14.1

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

- d1d8c26: Get rid of old internal pressable implementation in favor of using implementation from react-native.

### Patch Changes

- Updated dependencies [d7adbdd]
- Updated dependencies [d1d8c26]
  - @fluentui-react-native/adapters@0.14.0
  - @fluentui-react-native/framework-base@0.3.0

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:40 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.27.14

Tue, 05 Aug 2025 18:50:40 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.27.9

Wed, 16 Jul 2025 20:06:46 GMT

### Patches

- create common framework-base package to share common utiltities more broadly (jasonmo@microsoft.com)

## 0.27.8

Tue, 15 Jul 2025 23:27:10 GMT

### Patches

- update builds to use node16 settings and modern export maps (jasonmo@microsoft.com)
- fix: run beachball sync (sanajmi@microsoft.com)
- add react-native entrypoints that ensure metro targets TS files rather than JS files for bundling (jasonmo@microsoft.com)
- fix repo linting with new configs and version, fixing linting errors as well (jasonmo@microsoft.com)

## 0.27.5

Thu, 10 Jul 2025 19:20:21 GMT

### Patches

- Add support for React Native 0.74 (4123478+tido64@users.noreply.github.com)

## 0.27.4

Wed, 29 Jan 2025 23:43:53 GMT

### Patches

- remove enzyme tests (sanajmi@microsoft.com)

## 0.27.2

Thu, 16 Jan 2025 19:12:10 GMT

### Patches

- Fix controlled toggling (ruaraki@microsoft.com)

## 0.27.0

Thu, 11 Apr 2024 18:08:38 GMT

### Minor changes

- Update to RN 0.73 (30809111+acoates-ms@users.noreply.github.com)

## 0.26.3

Fri, 15 Mar 2024 16:26:20 GMT

### Patches

- Add many missing peerDependencies (30809111+acoates-ms@users.noreply.github.com)

## 0.26.2

Tue, 12 Mar 2024 22:16:47 GMT

### Patches

- win32 has implemented the focus method on UIManager for quite a while at this point (30809111+acoates-ms@users.noreply.github.com)

## 0.26.1

Fri, 01 Mar 2024 20:39:11 GMT

### Patches

- Use workspace for version of local package (ruaraki@microsoft.com)

## 0.26.0

Fri, 23 Feb 2024 03:22:29 GMT

### Minor changes

- Adding useControllableValue hook. (nerios@microsoft.com)

## 0.25.8

Thu, 22 Feb 2024 23:27:46 GMT

### Patches

- Rework package json version notation (rofang@microsoft.com)
- Bump @fluentui-react-native/framework to v0.13.7

## 0.25.7

Mon, 22 Jan 2024 22:09:17 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.6

## 0.25.6

Thu, 04 Jan 2024 21:06:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.5

## 0.25.5

Thu, 04 Jan 2024 01:35:42 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.4

## 0.25.4

Wed, 03 Jan 2024 00:15:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.3

## 0.25.3

Thu, 21 Dec 2023 01:31:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.2

## 0.25.2

Wed, 20 Dec 2023 20:20:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.1

## 0.25.1

Wed, 20 Dec 2023 00:05:24 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.13.0

## 0.25.0

Thu, 09 Nov 2023 02:39:09 GMT

### Minor changes

- Update to react-native 0.72 (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.12.0
- Bump @fluentui-react-native/framework to v0.12.0

## 0.24.12

Tue, 07 Nov 2023 20:20:34 GMT

### Patches

- Manually bump packages stuck in the pipeline (safreibe@microsoft.com)
- Bump @fluentui-react-native/framework to v0.11.10

## 0.24.10

Mon, 30 Oct 2023 21:26:06 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.8

## 0.24.9

Wed, 25 Oct 2023 20:50:34 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.7

## 0.24.8

Tue, 29 Aug 2023 22:56:32 GMT

### Patches

- update useKeyProps snapshots (krsiler@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.11.3
- Bump @fluentui-react-native/framework to v0.11.6

## 0.24.7

Mon, 14 Aug 2023 20:14:41 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.2
- Bump @fluentui-react-native/framework to v0.11.5

## 0.24.6

Wed, 09 Aug 2023 22:02:14 GMT

### Patches

- Result of yarn (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.11.4
- Bump @fluentui-react-native/memo-cache to v1.3.1

## 0.24.5

Mon, 31 Jul 2023 19:29:59 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.3

## 0.24.4

Tue, 18 Jul 2023 19:09:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.11.2

## 0.24.3

Fri, 07 Jul 2023 20:45:12 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.11.1
- Bump @fluentui-react-native/framework to v0.11.1

## 0.24.2

Mon, 19 Jun 2023 18:37:35 GMT

### Patches

- [useKeyEvent] Make event parameter non optional (saadnajmi2@gmail.com)

## 0.24.1

Sat, 17 Jun 2023 00:00:18 GMT

### Patches

- useOnPressWihFocus doesn't take focus on macOS (sanajmi@microsoft.com)

## 0.24.0

Mon, 12 Jun 2023 17:46:43 GMT

### Minor changes

- Changes for treeshake to work (ayushsinghs@yahoo.in)
- Bump @fluentui-react-native/framework to v0.11.0
- Bump @fluentui-react-native/memo-cache to v1.3.0

## 0.23.0

Mon, 05 Jun 2023 19:26:23 GMT

### Minor changes

- Upgrade to React Native 0.71 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.11.0
- Bump @fluentui-react-native/framework to v0.10.0
- Bump @fluentui-react-native/memo-cache to v1.2.0

### Patches

- Execute focus before calling callback (ruaraki@microsoft.com)

## 0.22.31

Tue, 30 May 2023 20:34:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.10

## 0.22.30

Wed, 03 May 2023 07:08:52 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.9

## 0.22.29

Mon, 10 Apr 2023 19:48:23 GMT

### Patches

- align-deps: Fix warnigns and issues (sanajmi@microsoft.com)

## 0.22.28

Thu, 23 Mar 2023 20:49:23 GMT

### Patches

- Change modifier key handling (ruaraki@microsoft.com)

## 0.22.27

Tue, 21 Mar 2023 21:53:47 GMT

### Patches

- Trigger manual bump (no changes) (krsiler@microsoft.com)
- Bump @fluentui-react-native/framework to v0.9.8

## 0.22.26

Sat, 18 Mar 2023 17:22:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.7

## 0.22.25

Tue, 14 Mar 2023 20:50:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.6

## 0.22.24

Tue, 07 Mar 2023 20:54:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.5

## 0.22.23

Sat, 04 Mar 2023 00:02:26 GMT

### Patches

- Only call focus if the platform supports it. (sanajmi@microsoft.com)

## 0.22.22

Fri, 03 Mar 2023 06:47:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.4

## 0.22.21

Tue, 28 Feb 2023 21:34:10 GMT

### Patches

- useViewCommandFocus does not need to replace focus/blur methods except on win32 (30809111+acoates-ms@users.noreply.github.com)

## 0.22.20

Fri, 24 Feb 2023 20:39:58 GMT

### Patches

- Order imports (78454019+lyzhan7@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.10.2
- Bump @fluentui-react-native/framework to v0.9.3

## 0.22.19

Fri, 24 Feb 2023 02:22:40 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.2

## 0.22.18

Sat, 11 Feb 2023 01:32:30 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.1

## 0.22.17

Fri, 03 Feb 2023 01:49:36 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.9.0

## 0.22.16

Thu, 02 Feb 2023 01:29:39 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.39

## 0.22.15

Wed, 01 Feb 2023 22:33:16 GMT

### Patches

- Enable @typescript-eslint/consistent-type-imports (30809111+acoates-ms@users.noreply.github.com)
- Bump @fluentui-react-native/adapters to v0.10.1
- Bump @fluentui-react-native/framework to v0.8.38
- Bump @fluentui-react-native/memo-cache to v1.1.8

## 0.22.14

Mon, 30 Jan 2023 07:12:38 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.37

## 0.22.13

Wed, 25 Jan 2023 21:31:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.36

## 0.22.12

Fri, 20 Jan 2023 18:06:46 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.35

## 0.22.11

Wed, 18 Jan 2023 01:55:11 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.34

## 0.22.10

Tue, 10 Jan 2023 20:17:18 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.33

## 0.22.9

Mon, 09 Jan 2023 22:25:00 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.32

## 0.22.8

Fri, 06 Jan 2023 12:26:31 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.31

## 0.22.7

Wed, 04 Jan 2023 16:55:53 GMT

### Patches

- Fix useKeyProps for Windows + more followup (sanajmi@microsoft.com)

## 0.22.6

Fri, 30 Dec 2022 16:09:27 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.30

## 0.22.5

Fri, 30 Dec 2022 03:49:05 GMT

### Patches

- Better types + tests for useKeyProps (sanajmi@microsoft.com)

## 0.22.4

Thu, 29 Dec 2022 03:47:47 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.29

## 0.22.3

Tue, 27 Dec 2022 22:21:15 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.28

## 0.22.2

Tue, 27 Dec 2022 10:18:14 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.27

## 0.22.1

Thu, 15 Dec 2022 14:50:50 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.26

## 0.22.0

Fri, 09 Dec 2022 05:23:38 GMT

### Minor changes

- switch ease in and out animation (rohanpd.work@gmail.com)
- Bump @fluentui-react-native/framework to v0.8.25

## 0.21.5

Tue, 06 Dec 2022 16:59:54 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.24

## 0.21.4

Tue, 06 Dec 2022 00:46:41 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.23

## 0.21.3

Thu, 01 Dec 2022 03:12:20 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.22

## 0.21.2

Mon, 28 Nov 2022 11:51:05 GMT

### Patches

- Fix build (ruaraki@microsoft.com)
- Bump @fluentui-react-native/framework to v0.8.21

## 0.21.1

Wed, 16 Nov 2022 08:47:25 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.20

## 0.21.0

Sun, 13 Nov 2022 09:17:06 GMT

### Minor changes

- fix double clicking on inline links (email not defined)

## 0.20.2

Fri, 11 Nov 2022 18:06:32 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.19
- Bump @fluentui-react-native/icon to v0.14.1

## 0.20.1

Wed, 09 Nov 2022 22:52:11 GMT

### Patches

- Update useViewCommandFocus (amchiu@microsoft.com)

## 0.20.0

Tue, 08 Nov 2022 22:18:43 GMT

### Minor changes

- update @office-iss/react-native-win32 to 0.68.8 (krsiler@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.10.0
- Bump @fluentui-react-native/framework to v0.8.18
- Bump @fluentui-react-native/icon to v0.14.0

## 0.19.7

Tue, 08 Nov 2022 19:22:01 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.17
- Bump @fluentui-react-native/icon to v0.13.22

## 0.19.6

Fri, 04 Nov 2022 14:36:23 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.16
- Bump @fluentui-react-native/icon to v0.13.21

## 0.19.5

Tue, 01 Nov 2022 16:30:56 GMT

### Patches

- Added check for modifier key (vkozlova@microsoft.com)

## 0.19.4

Thu, 27 Oct 2022 11:09:35 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.15
- Bump @fluentui-react-native/icon to v0.13.20

## 0.19.3

Tue, 25 Oct 2022 22:47:45 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.14
- Bump @fluentui-react-native/icon to v0.13.19

## 0.19.2

Fri, 21 Oct 2022 13:09:26 GMT

### Patches

- Bump @fluentui-react-native/framework to v0.8.13
- Bump @fluentui-react-native/icon to v0.13.18

## 0.19.1

Thu, 20 Oct 2022 18:30:02 GMT

### Patches

- Fix pipeline some more (ruaraki@microsoft.com)

## 0.19.0

Tue, 18 Oct 2022 04:06:27 GMT

### Minor changes

- move hoook to shareable location and add rending tests (email not defined)
- Bump @fluentui-react-native/framework to v0.8.12

## 0.18.15

Mon, 17 Oct 2022 17:52:49 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.17

## 0.18.14

Fri, 14 Oct 2022 19:11:13 GMT

### Patches

- Bump @fluentui-react-native/adapters to v0.9.3
- Bump @fluentui-react-native/icon to v0.13.16

## 0.18.13

Wed, 12 Oct 2022 21:54:15 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.15

## 0.18.12

Tue, 11 Oct 2022 22:41:44 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.14

## 0.18.11

Thu, 06 Oct 2022 17:24:49 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.13

## 0.18.10

Tue, 04 Oct 2022 21:09:28 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.12

## 0.18.9

Fri, 30 Sep 2022 08:04:44 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.11

## 0.18.8

Fri, 30 Sep 2022 00:54:36 GMT

### Patches

- Update react-native to 0.68 (krsiler@microsoft.com)
- Bump @fluentui-react-native/adapters to v0.9.2
- Bump @fluentui-react-native/icon to v0.13.10

## 0.18.7

Mon, 26 Sep 2022 02:39:40 GMT

### Patches

- use PressablePropsExtended (sanajmi@microsoft.com)

## 0.18.6

Wed, 21 Sep 2022 21:00:40 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.9

## 0.18.5

Fri, 16 Sep 2022 01:53:06 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.8

## 0.18.4

Wed, 14 Sep 2022 23:07:41 GMT

### Patches

- Update RN Win32 (ruaraki@microsoft.com)
- Bump @fluentui-react-native/icon to v0.13.7

## 0.18.3

Tue, 06 Sep 2022 18:22:03 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.6

## 0.18.2

Mon, 29 Aug 2022 23:21:44 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.5

## 0.18.1

Fri, 05 Aug 2022 23:22:38 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.4

## 0.18.0

Fri, 29 Jul 2022 22:47:07 GMT

### Minor changes

- Adding flag to determine platform preference for keyUp vs. keyDown (email not defined)

## 0.17.5

Fri, 29 Jul 2022 21:04:38 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.3

## 0.17.4

Thu, 28 Jul 2022 23:57:03 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.2

## 0.17.3

Tue, 26 Jul 2022 19:30:23 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.13.1

## 0.17.2

Mon, 25 Jul 2022 21:27:20 GMT

### Patches

- useViewCommandFocus: check focus command exists on RCTView first (sanajmi@microsoft.com)

## 0.17.1

Sat, 23 Jul 2022 00:28:48 GMT

### Patches

- useViewCommandFocus: check focus command exists on RCTView first (sanajmi@microsoft.com)

## 0.17.0

Thu, 14 Jul 2022 18:09:51 GMT

### Minor changes

- Update to React Native 0.66 (sanajmi@microsoft.com)
- Bump @fluentui-react-native/icon to v0.13.0

## 0.16.5

Fri, 08 Jul 2022 21:23:37 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.12.3

## 0.16.4

Thu, 07 Jul 2022 21:24:07 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.12.2

## 0.16.3

Mon, 13 Jun 2022 23:58:18 GMT

### Patches

- Fix focus on open (ruaraki@microsoft.com)

## 0.16.2

Mon, 06 Jun 2022 19:20:10 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.12.1

## 0.16.1

Thu, 26 May 2022 21:22:22 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.12.0

## 0.16.0

Thu, 26 May 2022 00:33:11 GMT

### Minor changes

- Type cleanup (ruaraki@microsoft.com)

## 0.15.10

Wed, 25 May 2022 18:43:09 GMT

### Patches

- Version bump for packages to attempt to fix NPM publish pipeline (krsiler@microsoft.com)
- beachball sync (krsiler@microsoft.com)
- Bump @fluentui-react-native/icon to v0.11.25

## 0.15.8

Sat, 21 May 2022 16:18:06 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.23

## 0.15.7

Sat, 21 May 2022 01:47:58 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.22

## 0.15.6

Wed, 04 May 2022 21:06:04 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.21

## 0.15.5

Thu, 28 Apr 2022 19:09:51 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.20

## 0.15.4

Wed, 27 Apr 2022 19:30:38 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.19

## 0.15.3

Thu, 21 Apr 2022 21:50:03 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.18

## 0.15.2

Tue, 19 Apr 2022 16:54:55 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.17

## 0.15.1

Mon, 18 Apr 2022 17:51:06 GMT

### Patches

- Disable hovered visuals on loading buttons (ruaraki@microsoft.com)

## 0.15.0

Wed, 13 Apr 2022 23:44:28 GMT

### Minor changes

- Prevent onHoverIn when disabled (krsiler@microsoft.com)

## 0.14.8

Wed, 06 Apr 2022 22:58:22 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.16

## 0.14.7

Tue, 05 Apr 2022 20:05:50 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.15

## 0.14.6

Thu, 31 Mar 2022 07:27:47 GMT

### Patches

- Ban `export *` in index files for better tree-shakeability (4123478+tido64@users.noreply.github.com)
- Bump @fluentui-react-native/icon to v0.11.14

## 0.14.5

Mon, 28 Mar 2022 15:02:37 GMT

### Patches

- temp fix e2e testing error for menuButton (email not defined)

## 0.14.4

Wed, 23 Mar 2022 17:24:05 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.13

## 0.14.3

Mon, 07 Mar 2022 19:15:33 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.12

## 0.14.2

Fri, 04 Mar 2022 23:43:10 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.11

## 0.14.1

Thu, 03 Mar 2022 20:20:09 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.10

## 0.14.0

Tue, 01 Mar 2022 20:18:31 GMT

### Minor changes

- Set up initial native event passing (ruaraki@microsoft.com)

## 0.13.3

Fri, 18 Feb 2022 23:27:11 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.9

## 0.13.2

Thu, 17 Feb 2022 02:13:07 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.8

## 0.13.1

Thu, 17 Feb 2022 01:22:02 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.7

## 0.13.0

Wed, 09 Feb 2022 20:14:50 GMT

### Minor changes

- Override keyUpEvents / keyDownEvents prop on win32 (sanajmi@microsoft.com)

## 0.12.2

Wed, 02 Feb 2022 02:29:07 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.6

## 0.12.1

Wed, 26 Jan 2022 20:31:04 GMT

### Patches

- Revert "Add ref to v1 Button (#1218)" (ruaraki@microsoft.com)

## 0.12.0

Wed, 26 Jan 2022 17:02:27 GMT

### Minor changes

- Adding code that was added to usKeyProps.win32. I believe this was accidently left out of a previous PR and it broke our UWP app (safreibe@microsoft.com)

## 0.11.15

Tue, 25 Jan 2022 21:55:30 GMT

### Patches

- Default to onKeyDown on macOS (sanajmi@microsoft.com)

## 0.11.14

Tue, 25 Jan 2022 16:48:23 GMT

### Patches

- Add Keyboarding integration for Windows (safreibe@microsoft.com)

## 0.11.13

Fri, 14 Jan 2022 21:49:07 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.5

## 0.11.12

Fri, 14 Jan 2022 01:00:03 GMT

### Patches

- fix disabled button (email not defined)
- Bump @fluentui-react-native/icon to v0.11.4

## 0.11.11

Thu, 06 Jan 2022 23:14:38 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.3

## 0.11.10

Thu, 06 Jan 2022 21:30:08 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.2

## 0.11.9

Wed, 05 Jan 2022 23:53:54 GMT

### Patches

- Change export method (ruaraki@microsoft.com)

## 0.11.8

Tue, 21 Dec 2021 20:56:31 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.11.1

## 0.11.7

Mon, 20 Dec 2021 22:56:01 GMT

### Patches

- Add repository property to all package.json files (ruaraki@microsoft.com)
- Bump @fluentui-react-native/memo-cache to v1.1.7
- Bump @fluentui-react-native/icon to v0.11.0

## 0.11.6

Sun, 19 Dec 2021 05:07:36 GMT

### Patches

- Update rnx-kit packages. Turn typechecking and duplicate package detection failures off, as they reveal errors that already exist in the monorepo. (afoxman@microsoft.com)

## 0.11.5

Sat, 18 Dec 2021 04:15:04 GMT

### Patches

- Update to TypeScript 4.5.4. (afoxman@microsoft.com)
- Bump @fluentui-react-native/memo-cache to v1.1.6
- Bump @fluentui-react-native/icon to v0.10.4

## 0.11.4

Fri, 17 Dec 2021 22:06:58 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.10.3

## 0.11.3

Fri, 17 Dec 2021 19:53:21 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.10.2

## 0.11.2

Fri, 17 Dec 2021 01:26:42 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.10.1

## 0.11.1

Thu, 16 Dec 2021 19:10:27 GMT

### Patches

- Change focusRef type (ruaraki@microsoft.com)
- Refactor useKeyCallback (sanajmi@microsoft.com)
- Bump @fluentui-react-native/icon to v0.10.0

## 0.11.0

Wed, 17 Nov 2021 19:28:07 GMT

### Minor changes

- Update to react-native 0.64 (afoxman@microsoft.com)

### Patches

- Bump @fluentui-react-native/icon to v0.9.0 (afoxman@microsoft.com)

## 0.10.54

Tue, 09 Nov 2021 23:04:33 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.30 (67026167+chiuam@users.noreply.github.com)

## 0.10.53

Mon, 01 Nov 2021 18:53:37 GMT

### Patches

- revert changes in useAsPressable (sanajmi@microsoft.com)

## 0.10.52

Mon, 25 Oct 2021 19:24:43 GMT

### Patches

- Use tslib where spreadArray is used (ruaraki@microsoft.com)

## 0.10.51

Wed, 20 Oct 2021 03:46:25 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.27 (ruaraki@microsoft.com)

## 0.10.50

Tue, 19 Oct 2021 20:23:36 GMT

### Patches

- Fix a regression in useHoverState (sanajmi@microsoft.com)
- fix setting state with onPress/onLongPress (sanajmi@microsoft.com)
- Support onPress/onLongPress in usePressableState (sanajmi@microsoft.com)
- Fix regression in useAsPressable (sanajmi@microsoft.com)

## 0.10.49

Thu, 07 Oct 2021 20:59:20 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.25 (sanajmi@microsoft.com)

## 0.10.48

Fri, 01 Oct 2021 17:52:17 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.24 (ruaraki@microsoft.com)

## 0.10.47

Tue, 28 Sep 2021 21:08:25 GMT

### Patches

- Delete NativeButton (67026167+chiuam@users.noreply.github.com)

## 0.10.46

Tue, 21 Sep 2021 16:32:12 GMT

### Patches

- adding an adapter for macOS (67026167+chiuam@users.noreply.github.com)

## 0.10.45

Mon, 13 Sep 2021 23:22:43 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.21 (ruaraki@microsoft.com)

## 0.10.44

Fri, 10 Sep 2021 21:30:12 GMT

### Patches

- Use UIManager from react-native instead of from NativeModules (30809111+acoates-ms@users.noreply.github.com)

## 0.10.43

Fri, 10 Sep 2021 18:16:59 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.20 (ruaraki@microsoft.com)

## 0.10.42

Thu, 09 Sep 2021 22:12:19 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.19 (ruaraki@microsoft.com)

## 0.10.41

Thu, 09 Sep 2021 20:03:01 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.18 (ruaraki@microsoft.com)

## 0.10.40

Thu, 26 Aug 2021 21:02:08 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.17 (ruaraki@microsoft.com)

## 0.10.39

Thu, 26 Aug 2021 04:48:40 GMT

### Patches

- fix text truncation for radio button (67026167+chiuam@users.noreply.github.com)

## 0.10.38

Wed, 25 Aug 2021 21:36:58 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.15 (sanajmi@microsoft.com)

## 0.10.37

Tue, 24 Aug 2021 18:08:30 GMT

### Patches

- Add return type to createIconProps (sanajmi@microsoft.com)

## 0.10.36

Mon, 23 Aug 2021 23:35:47 GMT

### Patches

- Add macOS implementation of useViewCommandFocus (sanajmi@microsoft.com)

## 0.10.35

Thu, 19 Aug 2021 18:31:21 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.12 (ruaraki@microsoft.com)

## 0.10.34

Wed, 18 Aug 2021 23:00:57 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.11 (ruaraki@microsoft.com)

## 0.10.33

Wed, 18 Aug 2021 20:17:46 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.10 (ruaraki@microsoft.com)

## 0.10.32

Fri, 13 Aug 2021 16:12:26 GMT

### Patches

- Fix icons in experimental button and add fab (t-lindaweng@microsoft.com)

## 0.10.31

Thu, 12 Aug 2021 17:23:44 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.8 (ruaraki@microsoft.com)

## 0.10.30

Tue, 10 Aug 2021 21:12:30 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.7 (ruaraki@microsoft.com)

## 0.10.29

Mon, 09 Aug 2021 22:49:01 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.6 (ruaraki@microsoft.com)

## 0.10.28

Mon, 09 Aug 2021 19:16:08 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.5 (ruaraki@microsoft.com)

## 0.10.27

Sat, 07 Aug 2021 00:40:04 GMT

### Patches

- enable usePressableState with stock Pressable component (jasonmo@microsoft.com)

## 0.10.26

Fri, 06 Aug 2021 23:18:21 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.3 (ruaraki@microsoft.com)

## 0.10.25

Fri, 06 Aug 2021 00:36:02 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.8.2 (ruaraki@microsoft.com)

## 0.10.24

Wed, 04 Aug 2021 16:54:20 GMT

### Patches

- move experimental Text to be written as compressible (jasonmo@microsoft.com)

## 0.10.23

Wed, 04 Aug 2021 06:26:25 GMT

### Patches

- radio group on macOS (67026167+chiuam@users.noreply.github.com)

## 0.10.22

Tue, 03 Aug 2021 23:48:50 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.7.19 (jasonmo@microsoft.com)

## 0.10.21

Tue, 03 Aug 2021 22:33:17 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.7.18 (jasonmo@microsoft.com)

## 0.10.20

Fri, 30 Jul 2021 19:17:43 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.7.17 (email not defined)

## 0.10.19

Thu, 29 Jul 2021 17:53:12 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.7.16 (jasonmo@microsoft.com)

## 0.10.18

Tue, 27 Jul 2021 22:17:20 GMT

### Patches

- add compressible utility and a snapshot test / demo to framework (jasonmo@microsoft.com)

## 0.10.17

Mon, 26 Jul 2021 20:41:04 GMT

### Patches

- add new use-slot package, move framework to consume that package (jasonmo@microsoft.com)

## 0.10.16

Sun, 25 Jul 2021 16:30:17 GMT

### Patches

- Bump @fluentui-react-native/icon to v0.7.13 (email not defined)

## 0.10.14

Fri, 23 Jul 2021 17:28:27 GMT

### Patches

- Build fix (email not defined)

## 0.10.12

Wed, 21 Jul 2021 22:55:40 GMT

### Patches

- expose use-tokens in framework package (jasonmo@microsoft.com)

## 0.10.4

Fri, 18 Jun 2021 00:38:19 GMT

### Patches

- Apply prettier to utils, run (ruaraki@microsoft.com)

## 0.10.2

Wed, 02 Jun 2021 17:30:36 GMT

### Patches

- add useOnPressWithFocus hook (krsiler@microsoft.com)

## 0.10.0

Wed, 19 May 2021 07:04:54 GMT

### Minor changes

- add iconProps hook (lehon@microsoft.com)

## 0.9.0

Sat, 06 Mar 2021 00:20:05 GMT

### Minor changes

- Update to react-native 0.63 (30809111+acoates-ms@users.noreply.github.com)

### Patches

- Base theme on macOS changed to apple theme (saadnajmi2@gmail.com)

## 0.8.1

Mon, 01 Mar 2021 22:53:12 GMT

### Patches

- Update deps (warleu@microsoft.com)

## 0.8.0

Wed, 13 Jan 2021 20:04:26 GMT

### Minor changes

- update FUA version for button (67026167+chiuam@users.noreply.github.com)

## 0.7.1

Wed, 06 Jan 2021 18:41:50 GMT

### Patches

- Bump react-native-win32 (krsiler@microsoft.com)

## 0.7.0

Fri, 23 Oct 2020 22:27:37 GMT

### Minor changes

- RNIcon feature (warleu@microsoft.com)

## 0.6.0

Mon, 12 Oct 2020 04:09:31 GMT

### Minor changes

- shared useKeyCallback (email not defined)

## 0.5.2

Fri, 25 Sep 2020 19:21:43 GMT

### Patches

- Update react-native-win32 versions - enable logbox (acoates-ms@noreply.github.com)

## 0.5.1

Mon, 17 Aug 2020 22:08:34 GMT

### Patches

- fix dependency errors (jasonmo@microsoft.com)

## 0.5.0

Sat, 08 Aug 2020 05:35:23 GMT

### Minor changes

- Add useSelectedKey to shared hooks (lehon@microsoft.com)

## 0.4.39

Fri, 07 Aug 2020 22:08:03 GMT

### Patches

- update react peer dep to be more flexible (jasonmo@microsoft.com)

## 0.4.29

Wed, 17 Jun 2020 05:00:56 GMT

### Patches

- add memo-cache package and consume it in the core framework (jasonmo@microsoft.com)

## 0.4.11

Tue, 09 Jun 2020 17:39:01 GMT

### Patches

- switch dependencies to use greater than semver until we reach 1.0.0 (jasonmo@microsoft.com)

## 0.4.0

Thu, 21 May 2020 20:00:42 GMT

### Minor changes

- use forwardRef for handling ref in useViewCommandFocus (lehon@microsoft.com)

## 0.3.13

Mon, 11 May 2020 20:15:56 GMT

### Patches

- bump react native win32 version to 0.62 and pull in matching tester (jasonmo@microsoft.com)

## 0.3.2

Fri, 24 Apr 2020 19:41:08 GMT

### Patches

- more package version updates (jasonmo@microsoft.com)

## 0.3.1

Tue, 21 Apr 2020 00:41:10 GMT

### Patches

- update beachball hook to use new prepublish strategy (jasonmo@microsoft.com)

## 0.3.0

Fri, 17 Apr 2020 22:36:03 GMT

### Minor changes

- yarn.lock (warleu@microsoft.com)

## 0.2.7

Thu, 16 Apr 2020 23:57:38 GMT

### Patches

- publish with correct main/module references (jasonmo@microsoft.com)

## 0.2.6

Thu, 09 Apr 2020 18:39:15 GMT

### Patches

- merge conflicts (ppatboyd@outlook.com)

## 0.2.4

Fri, 03 Apr 2020 20:40:51 GMT

### Patches

- switch the bin name from just-script to fluent-scripts to disambiguate names (jasonmo@microsoft.com)

## 0.2.3

Tue, 31 Mar 2020 18:01:09 GMT

### Patches

- Updating Checkbox version (safreibe@microsoft.com)

## 0.2.2

Mon, 30 Mar 2020 16:27:00 GMT

### Patches

- Update main attribute to specify TypeScript index file. (kinhln@microsoft.com)

## 0.2.0

Wed, 25 Mar 2020 23:14:43 GMT

### Minor changes

- Adding checkbox hook (safreibe@microsoft.com)

## 0.1.2

Tue, 17 Mar 2020 21:24:06 GMT

### Patches

- Publish (email not defined)
