# Button ship readiness

[Contract](../SPEC.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                              |
| -------------- | --------------- | ---------------- | -------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | types, coverage, semantics, color, alignment             |
| macOS Paper    | Unassessed      | Below Alpha      | primaryUse                                               |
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
- Open Appearance, Size and WithLongText in light, dark and high contrast. Compare rest/hover/pressed/disabled fill, text, stroke, contrast and focus ring to the resolved theme. At normal and increased scale, measure icon/text insets and vertical centers and inspect the wrapped label and ring for clipping. No native color sample or optical comparison was recorded.

## macOS Fabric

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN macOS 0.81.9, repository-patched Storybook, 2026-12-11. [Physical job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345614984): 11/11 Button callbacks passed on first attempt. The separate compatibility job passed 3 and reported 8 unsupported.

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). The CI checkout and the assessed main commit have the same Git tree (3dc321caa).

- **primaryUse (passed):** FocusManagement verified callback counts 1/2/3/4 after pointer, Enter, Space, pointer. The case recorded 3 keyboard and 4 physical-click deliveries.
- **semantics (incomplete):** NativeNames verified all five expected names and role; default and disabled state assertions passed. No native decorative-icon tree or speech observation.
- **inputFocus (passed):** FocusManagement and FocusRequests checked actual Tab navigation, disabled skipping, same-target modality, key repeats and request rejection. This does not prove ring appearance.
- **color (not-run):** The pointer case checked a PNG header, not expected pixel colors or contrast.
- **alignment (not-run):** No measured native inset, icon/label center or glyph baseline comparison.

## macOS Paper

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN macOS 0.81.9, patched Storybook Paper, 2026-12-11 [compatibility job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404).

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (unsupported):** 3 Button callbacks passed (role/enabled, disabled, native names); all 8 physical cases lacked physical-click, including the callback-count scenario. Rendering 11 stories did not exercise activation.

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
