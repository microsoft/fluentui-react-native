# Button ship readiness

[Contract](../SPEC.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                              |
| -------------- | --------------- | ---------------- | -------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | types, coverage, semantics, color, alignment             |
| macOS Paper    | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment |
| Windows Fabric | Unassessed      | Below Alpha      | primaryUse                                               |
| Win32 REX      | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment |
| Office Win32   | Unassessed      | Below Alpha      | primaryUse                                               |

## Shared evidence (not native qualification)

Checked 2026-12-15 at `f8fbe56bbe7303c33aeb5c1b7c7a1c8ad9c6b132`. Components 0.9.1. The pilot changed assessment tooling, not Button, its dependencies, stories, or shipping build inputs.

- **implementation (passed):** BTN-001/002/004: useButton.ts sets secondary/medium/rounded defaults, preserves explicit naming, and filters trailing-only content; renderButton.tsx orders only present slots. BTN-003/005/006: button.styles.ts subtracts stroke from insets and useButtonStyles.ts applies root styles, decorative icons and ring geometry.
- **build (passed):** Components workspace: yarn build passed (TypeScript project references). This is not a consumer or native renderer test.
- **runtime (passed):** yarn test 'src/components/button/' selected 2 of 71 files: 52/52 tests and 5/5 resolved-style snapshots passed in the macOS Jest preset. Includes disabled behavior, native-name inference, slot order, fallback colors and keyboard event cleanup.
- **fidelity (passed):** All six BTN requirements map to the reviewed local contract. spec/source.json resolves the selection, single-icon and square-shape divergences and accepts native focus visuals. spec/tokens.json declares no token gaps. This assesses the pinned contract, not a newer upstream tip.
- **types (incomplete):** button.types.ts builds but the item has no committed button.types.test.ts covering accepted and rejected public props/slots.
- **coverage (incomplete):** Four appearances, three sizes and five visual states have value/style assertions, but the resolved-style snapshots are not native images. The Shape and constrained-content stories render; there is no corresponding native placement assertion for the circular or wrapping case.

**Manual inspection still needed:**

- On each claimed host, open NativeNames with VoiceOver (macOS) or Narrator (Windows/Office). Traverse and invoke the ordinary and icon-only buttons; record name, role, disabled state, exactly one action and whether decorative icons make a second stop.
- Extend the macOS Primary-at-rest samples to the other appearances, states, scales and ring treatments. In Size and WithLongText inspect icon insets, baselines, clipping and contrast, including high contrast. Record the expected optical tolerance with design; correct fill pixels do not qualify the whole visual contract.

## macOS Fabric

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated inspection of repository-patched RN macOS 0.81.9 Storybook on macOS 27.3 arm64, 2x. Protected desktop-driver MCP and direct WebDriver attach, compatibility input policy; launch 92a71331-48d6-48fe-919c-5f0824146503. Separately, the [earlier physical CI job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345614984) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` passed all 11 Button callbacks; component, renderer patches, stimuli and locked dependencies are unchanged.

- **primaryUse (passed):** In marker-verified Focus Management a direct physical click changed the counter from 0 to 1, with one delivered physical-click receipt. The earlier CI case separately checked the 1/2/3/4 pointer, Enter, Space, pointer sequence.
- **semantics (incomplete):** MCP Native Names: all five unique buttons had their expected names (Save, Slot label, 0, Create document, ARIA action). The disabled stop was natively disabled. Decorative-icon traversal and VoiceOver announcements were not tested.
- **inputFocus (passed):** The earlier physical CI FocusManagement and FocusRequests cases checked Tab navigation, disabled skipping, same-target modality, repeats and rejected focus requests. Only pointer delivery was repeated locally; neither establishes ring appearance.
- **actions (unsupported):** On Focus and activate, MCP default accessibility activation was rejected as unsupported with no effect; the counter stayed 0. The independent physical pass is not an AX action pass.
- **color (incomplete):** Overview Primary at rest, Flex cool/standard, confirmed via toolbar. Visually identified two 136x64 element crops at 2x. Flat interior fill/text in sRGB were #242424/#ffffff in light and #ffffff/#242424 in dark, matching the resolved tokens after alpha compositing (15.52:1). Capture SHA-256: light 041c42d5a3a79a7bfb50431e796fcb32c47731f6bf146e052df7732eb08fe38c; dark 01cb18da1be7e998baa7f173aedd320de7cee450af5cb5170bfda282fd2aab57. No Fabric high-contrast or interaction-state pixel pass.
- **alignment (incomplete):** The Primary target was 68x32 logical points. The bounding box of fully foreground-colored interior text pixels centered 0.25 pt right and 1.75 pt below the crop center in both schemes. Descriptive ink geometry, not an approved baseline or a check of icon/wrapped layouts.

## macOS Paper

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct driver, repository-patched RN macOS 0.81.9 Paper Storybook, macOS 27.3 arm64, 2x, compatibility input policy; launch bc67474f-8f8b-4cec-bf7e-8602e9d3c9d9. The [earlier CI job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` passed three semantic cases and lacked physical-click for eight others; those cases were not retroactively passed.

- **primaryUse (passed):** Focus Management: in one clean scene one delivered physical click changed 0 to 1. In a separate scene Tab from the entry focused the Button; Enter then Space produced counts 1 then 2. Input receipts for the keyboard scene: one physical click and four keyboard deliveries.
- **inputFocus (incomplete):** Native focus moved entry -> Button -> next eligible control, skipping the disabled stop. Repeats, stale key-up, programmatic focus and ring appearance were not exercised in this inspection.
- **semantics (incomplete):** The disabled stop and all five Native Names role/name pairs passed. No screen-reader speech or decorative-icon traversal receipt.
- **actions (unsupported):** MCP default accessibility activation of Focus and activate was rejected with no effect; the counter stayed 0. Physical activation succeeded in a separate scenario.
- **color (incomplete):** Overview Primary at rest, Flex cool: 136x64 scoped 2x crops matched fill/text #242424/#ffffff in light and the reverse in dark (15.52:1). Light with app-selected High contrast produced the same crop as Standard; the selection was verified and restored. Light/high SHA-256 8cccc220c4449ee6506ccf7d44fa1850dc65153a0ce960947c8e7748a2681209; dark f14e260764903ed054e1d6254d54298495b11c25495ea0e49f5539ba8e9c2396. Not an OS high-contrast or hover/pressed/disabled qualification.
- **alignment (incomplete):** 68x32 pt medium target. Fully foreground-colored interior glyph pixels centered 0.5 pt right and 1.75 pt below target center in the sampled light, dark and high-contrast-light states. No optical approval or icon/wrap measurements.

## Windows Fabric

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN Windows 0.81.38 Storybook, 2026-12-11 [accessible job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615321).

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (excluded):** All 3 selected Button callbacks passed: role/enabled, disabled, and native names. The lane excluded the callback-count and physical focus cases; neither native Invoke nor a physical activation was established.

## Win32 REX

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). Win32 0.81.9 REX Paper, 2026-12-11 [physical job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615562): 10 passed, 1 quarantined/unsupported. The accessible job passed the three semantic cases.

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** FocusManagement verified exactly one callback per ordinary pointer, Enter and Space activation; 3 keyboard and 4 physical-click deliveries recorded.
- **inputFocus (quarantined):** The intervening-key pressed-feedback case is quarantined on Win32 (#4373). Ordinary activation passing does not prove onPressOut and cleanup on that path.
- **color (not-run):** No native high-contrast or custom-ring pixel comparison.
- **alignment (not-run):** Renderability does not measure alignment.
