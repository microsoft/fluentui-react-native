---
id: components.agentic.tests-and-stories
kind: instruction-reference
owner_paths:
  - packages/agentic/components
  - apps/storybook
---

# Tests and stories

Use this reference for runtime coverage, type coverage, visual snapshots, Storybook CSF, and validation. Canonical examples
are [`button.test.tsx`](../src/components/button/button.test.tsx),
[`button.stories.tsx`](../src/components/button/button.stories.tsx), and
[`icon.stories.tsx`](../src/primitives/icon/icon.stories.tsx).

## Runtime tests

Use `render` from the package-private `src/common/renderWithTheme.tsx` helper for
component scenes. It places a `ThemedRoot` outside the scene and any supplied
wrapper, preserving the same root settings through rerenders. Import events,
queries, and types from `@testing-library/react-native`; do not import
`react-test-renderer` directly. Tests can dispatch root modality events through
the helper's `test-scene-root` test ID.

Prefer public semantics:

- query the root by accessibility role
- use matchers such as `toBeDisabled()`
- assert `accessibilityState`, accessible names, and focusability
- use async `fireEvent` calls for hover, press, focus, and user handlers
- query a stable `testID` only when a platform adapter does not expose the expected accessible inner primitive

Flatten styles only when the resolved visual contract is the behavior under test.

Testing Library filters deliberately hidden roots out of `getByTestId` by default. Opt in with
`{ includeHiddenElements: true }` to inspect a decorative root or layer. A default role query below a hidden
ancestor does not prove that the leaf itself lacks a role or action; inspect the leaf props when that is part of the contract.
For a native negative assertion, include a fixture that exposes the leaf's own behavior without a labelled
ancestor that can absorb it. Assert the native owner and the absence of the extra target separately.
An automation-ID lookup may also match a non-control UIA node. Use the exposed accessibility tree, with a known
owner as a positive control, when the requirement is absence from independent accessible traversal.
For a native scroll wrapper, put the automation identity on the real scroll viewport, not a text descendant.
Use its scroll callback and native input to verify that the observed viewport actually moved.
Inspect compact anchors with scrollable popup content. An unconstrained ScrollView can contribute no intrinsic
width, leaving every destination clipped even when native lookup still finds its name.
An evidence assertion must fail on a regression in the component under test. Reading an unchanged hard-coded
name from a different native element proves neither visible label matching nor a labeling relationship.
Test a component-owned guard directly when the test library would suppress the event itself. For instance,
calling the resolved `onChangeText` exercises late delivery to a noneditable editor; `fireEvent.changeText`
may ignore the event before it reaches that guard.

For localized data, pin the formatter in tests and include a non-default locale. Assert that visible and spoken
output preserve precision and distinguish omitted data from zero. Avoid requiring `Intl` just to import the
components package; use caller formatting or initialize optional host formatting lazily.

Style assertions establish layout configuration, not measured wrapping or growth. When a fixture overrides
`fontSize`, pair it with a compatible `lineHeight`. To verify growth, use a constrained native story that measures
the root under wrapped, enlarged text and compares it with the configured minimum.

Button coverage demonstrates:

- default props, role, accessibility, and styling
- forwarding user handlers while interaction state updates
- disabled behavior and inaccessible icon slots
- icon-only accessible names and minimum target size
- development warnings
- selected icon replacement and toggle semantics
- hidden ghost text that prevents layout shift
- slot order and user-style precedence
- focus rendering
- every appearance and size
- visible hover and pressed feedback
- constrained text wrapping

Use table-driven tests for complete finite axes. When fixing one state regression, add a focused assertion even if a
snapshot also changes.

Await `render`, `rerender`, and `fireEvent` and then assert the observable
state. Drive native adapter readiness through the explicit fixture event,
not a sleep. Keep representative themed render tests for accessibility and
interaction wiring; test pure selection rules separately when it avoids
repeating a costly popup render without reducing contract coverage.
For slow repository integration fixtures, use the shared `testBudget(ms)` helper
rather than increasing individual wall-clock limits ad hoc.

## Type tests and primitives

Add committed `*.types.test.ts` coverage for compile-time slot acceptance, mutually exclusive props, and public type
contracts. Keep exploratory type probes outside package source or remove them before validation.

Primitive runtime tests should cover every renderer or source branch and verify forwarding of size, color,
accessibility, and test props.

Native motion stories compare repeated element screenshots and honor the runtime reduced-motion preference.
With the desktop driver's installed WebdriverIO binding, use native
`element.isDisplayed()` and `element.isFocused()` commands. An unbound WDIO
client may still try unsupported DOM JavaScript. Use
`browser.takeElementScreenshot(elementId)` for native capture and skip pixel
checks explicitly when the target does not provide element screenshots. See
`packages/agentic/desktop-driver/references/test-integration.md`.

## Visual snapshots

Keep snapshots focused on resolved output rather than the full renderer tree. Button snapshots map each appearance to:

- flattened root style
- flattened content style
- one requested visual state

Snapshot rest, hover, pressed, focus, disabled, and selected states when those states are part of the visual contract.
Update snapshots through the package's declared script only after reviewing the behavioral diff.

## Story structure

Use the Fluent UI React v9 Button stories for focused API-axis examples and the Fluent headless Button story for a
compact grouped overview:

- `microsoft/fluentui/packages/react-components/react-button/stories/src/Button`
- `microsoft/fluentui/packages/react-components/react-headless-components-preview/stories/src/Button`

Adapt the structure to React Native. Do not copy DOM props, CSS class hooks, or unsupported web behavior.

Colocate `<component>.stories.tsx`; the Storybook source glob discovers it automatically.

Use the components package's `Text` in stories and shared story helpers, including primitive examples and captions.
React Native's bare `Text` does not follow the selected story theme and can disappear against dark surfaces.

Declare module-scoped styles and other values referenced by metadata before the `Meta` object. Storybook evaluates
metadata while importing the module, so referencing a later `const` drops the complete story module with an
initialization error.

Keep on-device controls limited to scalar, serializable props. For required React elements or style objects, supply the
fixed demonstration values inside the story render function and expose only meaningful finite or numeric args; object
controls for React elements are noisy and cannot safely edit the contract.

Story controls follow the axis's ownership, described in
[State and accessibility](state-and-accessibility.md#decide-who-owns-a-stateful-axis).

For a self-driving control such as Checkbox, Switch, or Accordion, do not put the controlled prop in `args`. A pinned
`checked`, `expanded`, or `status` arg forces every instance into externally driven mode, so pressing the component does
nothing and the story looks broken. Expose `default<State>` as the on-device control and use it in `args`, including for
variant-scan stories, so each instance starts in the demonstrated state and still responds to presses.

For externally driven selection such as Tab, Radio, Card, or the item components, a fixed `selected` arg is
correct: the component never changes it. Give the interactive demonstration in one story that owns the value with
`React.useState` and updates it from `onPress`.

Do not expose an axis that changes component identity as a control. Card's `selected` determines whether it is
selectable, so a control that flips between `undefined` and `false` changes the component instead of demonstrating
a value. ToggleButton is self-driving; use `defaultSelected` for a variant scan or bind a controlled story to
`onSelectedChange`.

Each story module should provide:

- typed `Meta` with `component` and a title matching the component location:
  `Components/<Name>` for higher-order components, `Primitives/<Name>` for agentic primitives, or `Native/<Name>` for
  standalone native component packages
- useful common args
- controls for finite or numeric public props
- a short component description
- an args-driven `Default`
- a grouped `Overview` for every implemented component and meaningful primitive composition
- focused named stories that compare all values of one axis in one canvas
- an interactive story for each stateful axis: `default<State>` for a self-driving control, or a story owning the value
  with `React.useState` and `onPress` for externally driven selection
- `parameters.docs.description.story` for focused scenarios

Stories included in native agent validation also need a stable root `testID`.
Use selectors that describe the component or scenario rather than visible text,
layout order, or native class names. Keep the initial args deterministic and
add identifiers only to the smoke set and declared visual targets.

Prefer executable WebdriverIO tests under `wdio`, typed with
`WdioStory<StoryObj<typeof Component>>` from
`@fluentui-react-native/storybook-desktop/testing` using `import type`.
The story is the suite (`describe`). Declare each case (`it`) with `desktopIt`
from the same entry point, adding a descriptor when the case needs host input
or applies only to some endpoints:

```tsx
export const Default: Story = {
  wdio: [
    desktopIt('is enabled', async ({ browser, expect }) => {
      await expect(await browser.$('~story-button')).toBeEnabled();
    }),
    desktopIt('moves focus with Tab', { requires: ['physical-click', 'keyboard', 'focus'] }, async ({ browser, expect }) => {
      // ...
    }),
  ],
};
```

Each callback receives `browser`, `expect`, `platform`, `desktop`, `signal`,
and `skip`. The typed target `platform` is `macos`, `windows`, or `win32`;
Win32 is distinct from its WebDriver `platformName` of `windows`. Branch
inside callbacks for genuine platform differences in one assertion. Do not
call `skip` or feature-check `browser.capabilities['furn:features']` for a
condition the descriptor can state:

- `requires` lists the host capabilities the case uses, and its physical
  entries put the case in the physical input lane. Focus and keyboard cases
  declare `['physical-click', 'keyboard', 'focus']`. A case that reads only
  native state declares nothing and runs in both lanes. Use `click` when either
  click transport proves the behavior, `physical-click` for pointer-specific
  behavior, and `accessibility-click` for UIA or AX action dispatch.
- `platforms` scopes the case to endpoints, such as `['win32']` or `['!macos']`.
  Split a case when endpoints need different transports rather than branching
  on the click mode.
- `unsupported` records a known product gap on named endpoints with a reason,
  and `quarantine` suspends a flaky case with an issue and an `expires` date.

All catalog tests use WDIO; custom `desktopDriver` plans remain only in runner
compatibility fixtures. Keep names static and callbacks self-contained. Node helpers may be
dynamically imported inside each callback, but callbacks cannot capture
story-module bindings. The shared Babel config strips all test functions
before native dependency collection. Named cases get independent previews,
sessions, workers, deadlines, results, and failure evidence.

Run with `yarn storybook test --<platform>`, optionally with `--test <name-glob>`
and `--input accessible|physical` to select one input lane. `--list` discovers
cases and their resolved input without executing code. The `stories-and-tests`
smoke mode runs these functions alongside remaining legacy plans, grouped by
story. See the executable test contract
(`@fluentui-react-native/storybook-desktop/references/story-tests.md`) for the
full descriptor, lane, and reporting rules.

The components package's `test:stories` project checks every test-bearing story
without emitting it into the component library. Add new test-bearing files to
`tsconfig.stories.json`; the representative runner contract checks this coverage.
Shared Node-only helpers use `*.wdio.ts` and are dynamically imported by source
extension inside callbacks. They are checked by the story project and excluded
from production emit.

Native-rendered story helpers use `*.story-helpers.tsx` and are also excluded
from library emit while checked by the story project. Use `StoryStatus` for
counter/modality probes: its named accessible View is observable on macOS
Fabric, where a plain paragraph's `testID` is not exposed as an AX element.
An identifier on a structural View does not necessarily appear in AX. Verify the
element's native role and visibility before using it as a click target; prefer a
correctly named static caption over teaching the test to click an unrelated peer.
For multiline editors, prove what owns each native fact. macOS Fabric can put the automation ID and name
on the scroll host while the AppKit text view owns the value. Read the value within that host's subtree
and send Return to the focused editor; `setValue` against a host with no readable value cannot verify clearing.

Focus cases use native `focused`, `checked`, and `selected` properties together
with activation and event-order probes. Cover stale key-up, repeats, disabled
stops, same-target modality, nested themes, focus requests, and selection-before-
focus. Use `try/finally` to release held WebDriver actions. Never replace native
state checks with rendered text alone or a default value for an unsupported
property. Desktop support does not imply identical pointer focus or activation
timing.

### Desktop focus test scope

Keep shared requirements executable on Windows Fabric, Office Win32, and macOS.
Focus cases declare `requires: ['physical-click', 'keyboard', 'focus']`, which
describes native capabilities, not an operating-system allowlist. The physical
lane runs them, the accessible lane excludes them, and a run without a lane
reports a case whose capability the host lacks as unsupported, with its reason,
instead of executing it. A platform difference
usually changes one assertion rather than excluding the entire case.

| Behavior                                                                                                       | Scope and expected result                                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Exactly-once activation, release cleanup, disabled eligibility, focus requests, self-focus, and scene modality | All three desktop endpoints. Assert native focus/state and action counts; include overlapping keys and blur/disable during a press.                                                                                                          |
| Focus automatically follows an ordinary pointer press                                                          | Windows/Win32 only. Use `expectWindowsPointerFocus`; it deliberately does nothing on macOS, without skipping the case's other assertions. Do not use it for a shared keyboard/programmatic focus requirement.                                |
| Return/Space activation phase                                                                                  | macOS activates on keydown; Windows/Win32 activate on the paired keyup. Assert the held-key count per platform, then the shared final count. A later blur cannot undo a macOS action that already occurred.                                  |
| Native Tab/Shift+Tab entry, disabled skipping, and TabList navigation                                          | Shared, with macOS Keyboard navigation enabled for the all-controls Tab lane. Use `focusByTab` from the story's editable entry; do not simulate click-focus on the control under test.                                                       |
| Modified navigation                                                                                            | Shared for chords delivered to the app. Shift+Arrow is portable; macOS Control+Arrow can be a system shortcut and must not be required to reach a TabList handler. Preserve Command/Option text editing separately.                          |
| FocusZone navigation                                                                                           | Shared native ownership, platform-specific destinations: Windows/Win32 default to linear traversal unless `use2DNavigation` is enabled; AppKit is geometric. Its macOS scene explicitly requests focus on click, unlike ordinary Pressables. |

Prefer a narrowly named platform assertion helper when several stories need the
same exception. Do not introduce a generic conditional-expectation layer merely
to hide branching, or make an entire test pass without executing any assertion.
Keep injected `platform` checks inside the extracted callback or its dynamically
imported `*.wdio.ts` helpers; never infer the target from the Node host OS.

On macOS, record the Keyboard navigation setting as part of the run. With that
setting off, AppKit can legitimately skip buttons and return to an editable
field. Interactive development and CI Macs should have this preference enabled;
the shared CI setup enables and verifies it before app startup. Keep input
authority and locked/noninteractive desktop handling separate from this
preference. Do not silently change machine preferences inside a test or
reinterpret the setting as a missing driver feature. Follow the machine owner's
preference, restore changes authorized as temporary, and test the disabled-
setting policy separately when claiming coverage of both modes.

Modality text and focus counters do not establish ring visibility. Use separate
resolved-style coverage without incidental scene rerenders, plus native visual
evidence for renderer appearance. Likewise, a checked/selected state read after
a physical click does not exercise UIA/AX action dispatch.

Report passed, failed, skipped, unsupported, and excluded counts together. A
zero-exit accessible-lane run excludes every focus case and is not
cross-platform focus qualification.

The macOS Fabric View does not project disabled or selected accessibility state
to AXEnabled/AXSelected (C-A11Y-005 in the
repository evidence reference `accessibility.action-transport-evidence`). Those native
announcement assertions are isolated in cases declaring
`unsupported: { platforms: ['macos'], reason }`; shared
focus, activation, and selection-callback cases still run. Do not substitute
rendered state for an AX result or describe these skips as intended macOS
semantics. Track the native projection gap and revisit the cases when the
renderer is upgraded. An already-disabled AppKit responder may also remain
first responder until focus is moved; rejected-request tests start from a
separate native focus owner rather than assuming disabling itself moved focus.

Button uses focused appearance, size, shape, icon, selection, disabled, and constrained-content stories. Icon uses a
source and size overview plus focused font, image, SVG, size, color, and accessibility stories.

Use module-scoped React Native `StyleSheet` objects for story layout, captions, and scenario constraints. Do not restyle a
higher-order component to manufacture a variant. An unstyled primitive may include clearly demonstration-only rendering
so its contract is visible.

Keep stories accessible. Icon-only controls need action-oriented labels. Standalone informative icons need descriptive
labels. Decorative icon slots inside a labeled control should be inaccessible.

### Visual review of native stories

Read the reviewed `SPEC.md` and companions (or primitive `CONTRACT.md`). Map the default, every appearance,
size extremes, shape, slot arrangements, wrapping, availability, selection and other materially different states
to representative examples. Cover interacting axes where they change the result, not the full Cartesian product.
Use consistent sample content. Keep focused behavior stories. Exercise transient focus, pressed, popup and motion
states with real input in those stories, not invented props or restyled controls.

Declare an ordered `spec/overview.json` array of `{ "id": "primary", "caption": "Primary", "requirements": ["BTN-003"] }`
records, using `CONTRACT` for a primitive. Use the story-only `VisualOverview` helper with the directory slug,
inventory and examples keyed by stable ID. Split oversized groups into named `OverviewDetails`-style exports with
the matching optional `story` field on those records. Use `width` for a constrained group in logical units and
`motion: true` for animated samples: they appear in review but are not promoted to static baselines.
Keep the caption outside the padded native group, give
controls real accessible names and check the frame neither masks children nor adds a tab stop. Never accept a
missing, clipped or animated sample as a static baseline. Review omissions against the contract, not just ID counts.

In this repository run `yarn visuals plan macos` in `apps/storybook` after generating the endpoint manifest.
Inspect `artifacts/visual/plan.json` before running `yarn storybook smoke --macos --capture-plan artifacts/visual/plan.json`
on a prepared host. Use the matching endpoint and renderer throughout. The independent Visual capture workflow
selects affected families and their consumers. Shared changes and manual dispatch select all inventories.
Static baseline PNGs live in `spec/visuals/<endpoint>-<renderer>/<arch>/light/<scale>x/<id>.png`, outside npm
contents. After a successful capture the trusted default-branch workflow commits changed static images to the
same-repository PR branch, not to the base. Its screenshot-only commit does not trigger another capture.
Inspect the expandable before/after sections against the PR base before approving the PR. A bot commit is not
design sign-off. Missing captures are not deletions. Fork contributors can apply the downloaded binary patch
with `git apply --check` then `git apply`.

Reuse the behavior fixture for visual review when it shows the required variants at a usable size. Include the
edge cases that a default preview would miss: the smallest and largest density, wrapped text, disabled chrome,
or both directions. Keep the Windows Fabric fixture within its fixed preview; do not bypass native hit testing
to reach clipped controls.

In `apps/storybook`, first list the selected tag with `yarn storybook test --<platform> --list --tag <tag> --input <lane>`.
`STORYBOOK_SMOKE_TAG=<tag>` limits the authored test phase of `smoke --mode stories-and-tests`, not its render
traversal. Run both lanes for a command that supports both: physical success and an AX/UIA role do not prove
that the action exists or invokes the callback. Inspect the actual target-window PNGs alongside the native
results. For stories that explicitly call
`recordVisualReview` in a `*.wdio.ts` helper, `FURN_STORYBOOK_VISUAL_REVIEW=<batch>` opts in to writing the
owned-window captures beneath `artifacts/visual-review`. Use a distinct batch per renderer and attempt. This
local capture requires OS permission; it does not add a capture requirement to normal hosted tests. A screenshot
that was saved but not inspected is not a visual pass. A visually correct frame is not proof of focus, native
accessibility, or screen-reader speech.

## Validation

Run repository CI validation after interactive Storybook smoke has settled. The desktop-test ownership tests share
the machine's per-user workload claim, even when their temporary directories differ.

Use declared workspace scripts:

```sh
yarn workspace @fluentui-react-native/components format
yarn workspace @fluentui-react-native/components lint
yarn workspace @fluentui-react-native/components build
yarn workspace @fluentui-react-native/components test
yarn workspace @fluentui-react-native/agentic-components-storybook storybook bundle --macos
yarn workspace @fluentui-react-native/agentic-components-storybook storybook bundle --windows
```

While iterating, run only the affected component's tests from `packages/agentic/components` (R-VALID-004; the
focused test runs section of `repository.development` defines the selector rules):

```sh
yarn test popover                                           # one component's runtime and type-level test files
yarn test popover -t "opens on press"                       # one test by name
yarn build                                                  # type-checks *.types.test.ts, which Jest cannot
yarn test --findRelatedTests src/common/useFocusVisuals.ts  # every test that imports a shared helper or primitive
yarn update-snapshots popover                               # refresh only one component's snapshots
```

`menu` also selects the `menu-item` and `menu-button` tests; use `src/components/menu/` for one directory. A selector
that matches no test fails the run. Run the full package sequence above before completion, and the root `yarn build`
when public types, manifests, or project references change. Then run `yarn clean-lage-cache` and `yarn lage buildci`
once as final acceptance (R-VALID-003) rather than after each edit.

Run repository/package tests before the owned native Storybook lifecycle, not
concurrently with it: some CLI fixtures still write into the app's generated
state directory. A lease/nonce mismatch is an infrastructure failure, not a
focus-test result; never bypass ownership or authenticated readiness to proceed.

A successful bundle proves story discovery and compilation only. For visual changes, inspect the running target-platform
story across hover, pressed, disabled, optional-slot, and constrained-content scenarios.

Alignment regressions must distinguish the outer frame from the inner text. LayoutStableText's Overview includes an
executable desktop check that the smaller visible Text has a smaller measured height than its reserve and that their
vertical centers agree within one layout pixel. Checking only their centers would let the old stretched-Text bug pass.
Its measurement fixture exposes an explicit group around the primitive and an accessible visible Text rather than
querying the primitive's intentionally inaccessible layout wrapper. macOS Fabric does not expose paragraph test IDs to
AX, so that endpoint reads the Text's actual `onLayout` measurements from a named `StoryStatus` View instead.
Pair geometry checks with native screenshots for glyph ink and caret placement; native element bounds alone do not
prove optical alignment. Never record an unavailable native check as passed.

Adding a new story file changes Metro's `require.context` catalog and may require restarting Metro and the native app
before the running Storybook index includes it.
