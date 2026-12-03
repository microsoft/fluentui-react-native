# Change Log - @fluentui-react-native/framework-base

## 0.10.1

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.

## 0.10.0

### Minor Changes

- c64353f: Add JSON component tokens and theme override layers for Button and MenuButton. Caller visual styles and slot props take precedence over component and theme defaults.
  
  Export reusable token validators and React Native style enum value lists from `@fluentui-react-native/design/styling` for custom components.

## 0.9.2

### Patch Changes

- 6fbd937: Publish the four furn-prefixed workflows and shared portable knowledge as
  canonical sources inside the skills package, with a reviewed dependency
  catalog, provenance, and explicit project-local installation. Generate only
  repository discovery adapters and metadata. Enforce package-contained public
  resources and allowlisted package documentation, and update component guidance
  to the canonical sources and skill names.
  
  Include Desktop MCP supervisor/workload guidance and retain desktop-driver-mcp
  only as an explicit driver-only compatibility choice. Document compatible
  adapter setup, drain and restart behavior, and untrusted workload output.

## 0.9.1

### Patch Changes

- 6b644ce: Fix native Divider separator semantics, button and popup-trigger accessibility activation, Win32 keyboard press lifecycle and grouped Tab navigation, and standalone ListboxItem accessible names exposed by expanded agentic component tests. macOS Fabric press activation requires the repository's React Native macOS patch.

## 0.9.0

### Minor Changes

- e2092f9: Replace `useFocusablePressable`'s `focusOnPress` boolean with a `pointerFocus`
  mode. `platform` (the default) keeps the existing behavior: Windows and Win32
  focus a pressed target, and macOS follows AppKit by leaving keyboard focus in
  place. `always` and `never` select an explicit behavior on every platform.
  Export `PointerFocusMode`, `FocusablePressableOptions`, and
  `requestsFocusOnPointerPress`.
- 60121de: Add opt-in disabled-focusable pressable targets and MenuItem rows that retain
  disabled semantics without enabling activation. Give Input its variant-specific
  focus-visible treatment: a shared outline ring or an additive underline
  indicator, without a competing native editor ring.
  Keep keyboard release cleanup exactly once when disabling a pressed target.
  
  Extend the experimental modern Callout focus operation with native first/last
  strategies, report observed dismissal causes without guessing unclassified
  notifications, and ignore duplicate close or late ready events for a dismissed
  presentation. Rebuild native hosts for the changed modern command schema.
  Legacy APIs and prebuilt Win32 commands are unchanged.

### Patch Changes

- cfa4c66: Write TypeScript build information to `node_modules/.cache` instead of `.cache`, so
  incremental build state is no longer included in published packages.
- cfa4c66: Add package-owned agent guidance, user entry points, and indexed references to
  design and framework-base. Design's completed plan is removed and its open
  theming work moves to `references/remaining-work.md`. Both packages now restrict
  published contents with a `files` allowlist. Desktop Driver guidance now tracks
  unfinished work in a remaining-work reference.
- e2092f9: Clear React Native macOS's focused-input record when a focus target blurs or
  detaches. A View focused through `requestFocus()` previously stayed recorded
  after unmounting, so a later ScrollView touch dispatched `blur` to the removed
  view and raised a Paper exception.

## 0.8.1

### Patch Changes

- 3dbc30f: Restore loading animations on macOS Fabric by selecting the supported JavaScript animation driver. Keep Skeleton silhouettes visible without motion and calculate Spinner's quarter-circle dash lengths from native geometry. Add native motion and macOS text-alignment regression coverage.

## 0.8.0

### Minor Changes

- 65245b4: Add ref-backed focus targets and cancellable focus requests, shared focusable pressable behavior, live focused-owner modality subscriptions, and shared-controller popup input boundaries. Migrate agentic components and commit TabList eligibility before requesting native focus. Preserve native activation, adapt unidentified Win32 key codes without duplicate presses, and expose Toggle/Select accessibility actions. Add owned targeted native focus qualification through smoke story/tag selectors.
  
  Keep the focusable pressable implementation native-only so React-only Framework Base consumers can load the generic entrypoint without importing the React Native runtime.
  
  Separate native keyboard press cleanup from activation pairing, preserving macOS keydown activation and clearing pressed feedback after interruption, blur, disable, or target replacement. Centralize endpoint-specific accessibility action contracts in Framework Base, and execute shared focus stories on macOS with narrowly scoped Windows-only pointer assertions.
  
  Carry owned modifier state on macOS native input events so rapid WebDriver chords such as Shift+Tab are delivered correctly.
  
  Clarify that FocusZone uses geometric directional navigation on macOS, while Windows and Win32 opt into geometry with use2DNavigation.
  
  Coalesce same-instance callback-ref handoffs without changing snapshots or mount generations, while rejecting detached-target activation immediately. Track repeated native key events separately from held physical keys so a single modifier release cannot leave later input modified.

## 0.7.0

### Minor Changes

- 24be698: Add TabList group coordination, shared focus-modality and animation hooks, and align component behavior with the ratified React Native contracts.

## 0.6.1

### Patch Changes

- 5bc9e81: Normalize component controlled and uncontrolled state patterns and utilities
- 5bc9e81: Give each stateful component axis an explicit owner.

  Adds `useToggleState` to `framework-base` for controls whose interaction _is_ the state change. It wraps
  `useControllableValue` and adds a disabled guard and no-op suppression, so the control works both when a caller owns the
  value and when it owns the value itself.

  Self-driving controls support both directions through the `<state>` / `default<State>` / `on<State>Change` triple:

  - `Accordion` gains `defaultExpanded` and no longer treats a supplied `expanded` value as its own uncontrolled default,
    which previously left `expanded={false}` permanently collapsed.
  - `Checkbox` and `Switch` route their existing axes through the shared hook so disabled and redundant changes behave
    consistently, and `Switch` now forwards `onPress`.

  `Button`, `Card`, `ListItem`, `ListboxItem`, `MenuItem`, `Radio`, and `Tab` keep `selected` as externally driven state.
  They render the value they are given and report the interaction through `onPress`, because a press on a button is an
  action and a press on a tab, radio, or item is a message to the group that owns the selection.

  Storybook stories now demonstrate each axis correctly: `default<State>` drives the self-driving controls, and a
  caller-owned `React.useState` story drives selection. `Button` and `Card` no longer expose `selected` as a control,
  because that prop decides whether the component is a toggle button or a selectable card at all, and flipping it between
  `undefined` and `false` resized or re-roled the component.

- cbd319c: Bump package to publish via ESRP (no changes)

## 0.6.0

### Minor Changes

- 778d82b: Add shared component primitives, styling utilities, state hooks, accessibility diagnostics, and owned native-root prop types.

### Patch Changes

- 3abc13a: Updated packages with agent instructions and type fixes
- 778d82b: Consolidation of shared utilities, dependency profile updates, and more generated components

## 0.5.0

### Minor Changes

- e2a4065: rework framework rendering to prepare for new component structure
- b28f021: Add fluent style slot functionality to framework-base

### Patch Changes

- 1eef74e: Add a default implementation of flex tokens
- 801d8b1: Switch to the released typescript 7
- 5b5afea: Remove depcheck script, allow jest to run tests with platform module suffixes
- 9d2bb3e: Stop caching styles automatically in mergeProps

## 0.4.1

### Patch Changes

- 6c2d6e6: Update packages to esm, with new builds with project references
- 6805bf5: Change base furn packages to stricter types

## 0.4.0

### Minor Changes

- b5a686c: Switch packages to type module

### Patch Changes

- ce37a6d: Remove the final configuration package (moving it to scripts) and switch to running various package validation tasks from the root
- ad85949: Configuration and dependency changes
- f10715d: remove oxlint config package and move it into scripts
- 1598157: Switch tsconfig settings to more modern settings

## 0.3.3

### Patch Changes

- 9cf4444: Migrate from ESLint to oxlint

## 0.3.2

### Patch Changes

- 8a7b549: Update to the latest rnx-kit versions, fix some typing issues, and correct the vscode settings

## 0.3.1

### Patch Changes

- 0d6e9c1: chore: migrate to `oxfmt`
- ac6e7af: Ensure packages have a default export that references the typescript entrypoint and clean up build dependency ordering

## 0.3.0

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

<!-- This log was last generated on Tue, 05 Aug 2025 18:50:43 GMT and should not be manually modified. -->

<!-- Start content -->

## 0.2.1

Tue, 05 Aug 2025 18:50:43 GMT

### Patches

- move repo to pnpm, create babel and jest config packages, fix dependencies (jasonmo@microsoft.com)

## 0.2.0

Tue, 29 Jul 2025 06:35:19 GMT

### Minor changes

- implement both new and old render patterns for classic and jsx-runtimes (jasonmo@microsoft.com)

## 0.1.4

Fri, 25 Jul 2025 21:36:33 GMT

### Patches

- tune lage.config and fix @types/node version (jasonmo@microsoft.com)

## 0.1.3

Wed, 23 Jul 2025 00:22:13 GMT

### Patches

- fix types in memo-cache as well as a codescan security issue (jasonmo@microsoft.com)

## 0.1.2

Tue, 22 Jul 2025 19:06:23 GMT

### Patches

- centralize jsx rendering functionality in framework-base (jasonmo@microsoft.com)

## 0.1.1

Wed, 16 Jul 2025 20:06:45 GMT

### Patches

- create common framework-base package to share common utiltities more broadly (jasonmo@microsoft.com)
