# LayoutStableText ship readiness

[Contract](../CONTRACT.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                              |
| -------------- | --------------- | ---------------- | -------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment |
| macOS Paper    | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment |
| Windows Fabric | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment |
| Win32 REX      | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment |
| Office Win32   | Unassessed      | Below Alpha      | primaryUse                                               |

## Shared evidence (not native qualification)

Checked 2026-12-15 at `6061332ea0538cf98805cec9ffe01d925984a58b`. Components 0.9.1, public primitives entry point. The authority is the seven clauses in its local CONTRACT.md, not a component SPEC or a theme palette. Native inputs are unchanged from the assessed main revision.

- **implementation (passed):** layout-stable-text.tsx clones the reserve with opacity zero and accessibility hiding; the visible Text keeps caller styles and its intrinsic line box in a centered absolute-fill, box-none overlay. The non-accessible root forwards unowned props. No token lookup or color choice is made.
- **build (passed):** Components workspace: yarn build passed.
- **runtime (passed):** yarn test 'src/primitives/layout-stable-text/' selected 2 of 71 files, 6/6 tests passed (5 behavioral and 1 type-fixture smoke). Assertions include ref/prop forwarding, changing the visible text without mutating its reserve, hiding the reserve, preserving typography/width constraints and delivering one simulated press.
- **fidelity (passed):** The local contract's reserve/visible metrics, equal available width, style preservation, single accessible label, overlay pass-through and native root forwarding all have corresponding implementation paths. There is no upstream Flex color or token-drift obligation.
- **types (incomplete):** Both Text elements are required by the public declaration. The current SlotProp fixture uses null as never, and its negative children example also omits both required props. A passing build cannot isolate those acceptance/rejection guarantees.
- **coverage (incomplete):** The Overview callback measures a real large-reserve/small-visible composition. ConstrainedContent and Accessibility render fixtures, but have no callback establishing native multiline behavior, duplicate-label suppression or hit-test pass-through. A synthetic layout event is not a measured frame.

**Manual inspection still needed:**

- On each renderer, constrain the parent and change the visible label/weight under a fixed larger reserve. At default and increased text scale, compare the parent's before/after size, visible leading edge, baseline, wrapping and clipping with a normal Text. Compare caller-supplied foreground against that same Text in light, dark and high contrast; do not require a primitive-owned brand color.
- In the Accessibility composition, use VoiceOver or Narrator: expect only the visible label, no separate hidden reserve or wrapper focus stop. In an interactive owning control, Tab and press/click through the overlay and observe exactly one activation. Repeat in an actual Office host before attributing REX observations to it.

## macOS Fabric

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN macOS 0.81.9, patched Storybook Fabric, 2026-12-11 [compatibility job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615540). Same callback also passed in the physical job; it delivered no input.

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** The Overview intrinsic-line callback read both native onLayout measurements. The visible Text had positive height strictly smaller than the reserve and shared its vertical center within one layout unit.
- **alignment (incomplete):** Also asserted leading x within one layout unit and width no larger than reserve + 1. This is measured line-box geometry for one composition, not optical glyph alignment, a color sample or a before/after label-change measurement.

## macOS Paper

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN macOS 0.81.9, patched Storybook Paper, 2026-12-11 [compatibility job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404).

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** Overview passed on first attempt using the two actual native Text line boxes: positive smaller visible height, centers within one layout unit, leading x and width fit.
- **alignment (incomplete):** Both axes checked for the default composition, not the glyph ink, multiline/scaled variants or live label transition.

## Windows Fabric

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN Windows 0.81.38 Storybook, 2026-12-11 [accessible job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615321).

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** Overview used native element rectangles of the reserve group and visible Text. Positive smaller height and vertical centers within one layout unit passed on first attempt.
- **alignment (incomplete):** Unlike the macOS branch, this callback does not assert leading x or available width. No horizontal, optical or scaled qualification.

## Win32 REX

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). Win32 0.81.9 REX Paper, 2026-12-11 [accessible job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615491). The physical job repeated the same passive callback.

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** Overview native element bounds passed the smaller intrinsic height and vertical-center tolerance on first attempt. The test did not use physical input.
- **alignment (incomplete):** The Windows branch measures height and vertical center only; no horizontal, glyph-ink or scaled comparison. This result is for REX, not an Office application.
