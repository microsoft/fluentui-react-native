# LayoutStableText ship readiness

[Contract](../CONTRACT.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                                            |
| -------------- | --------------- | ---------------- | ---------------------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment, visualReview |
| macOS Paper    | Alpha candidate | Alpha            | types, coverage, inputFocus, color, alignment, visualReview            |
| Windows Fabric | Alpha candidate | Alpha            | types, coverage, inputFocus, color, alignment, visualReview            |
| Win32 REX      | Alpha candidate | Alpha            | types, coverage, inputFocus, color, alignment, visualReview            |
| Office Win32   | Unassessed      | Below Alpha      | primaryUse                                                             |

## Shared evidence (not native qualification)

Checked 2026-12-15 at `6061332ea0538cf98805cec9ffe01d925984a58b`. Components 0.9.1, public primitives entry point. The authority is the seven clauses in its local CONTRACT.md, not a component SPEC or a theme palette. Native inputs are unchanged from the assessed main revision.

- **implementation (passed):** layout-stable-text.tsx clones the reserve with opacity zero and accessibility hiding; the visible Text keeps caller styles and its intrinsic line box in a centered absolute-fill, box-none overlay. The non-accessible root forwards unowned props. No token lookup or color choice is made.
- **build (passed):** Components workspace: yarn build passed.
- **runtime (passed):** yarn test 'src/primitives/layout-stable-text/' selected 2 of 71 files, 6/6 tests passed (5 behavioral and 1 type-fixture smoke). Assertions include ref/prop forwarding, changing the visible text without mutating its reserve, hiding the reserve, preserving typography/width constraints and delivering one simulated press.
- **fidelity (passed):** The local contract's reserve/visible metrics, equal available width, style preservation, single accessible label, overlay pass-through and native root forwarding all have corresponding implementation paths. There is no upstream Flex color or token-drift obligation.
- **types (incomplete):** Both Text elements are required by the public declaration. The current SlotProp fixture uses null as never, and its negative children example also omits both required props. A passing build cannot isolate those acceptance/rejection guarantees.
- **coverage (incomplete):** The Overview callback measures a real large-reserve/small-visible composition. ConstrainedContent and Accessibility render fixtures, but have no callback establishing native multiline behavior, duplicate-label suppression or hit-test pass-through. A synthetic layout event is not a measured frame.

**Manual inspection still needed:**

- Compare the visible Stable label in the light 1x regular, large-reserve and matching crops on each target. Review the smaller label's vertical centering in the large reserve; static crops do not show a live transition or establish the reserve's line box.
- On each renderer, constrain the parent and change the visible label/weight under a fixed larger reserve. At default and increased text scale, compare the parent's before/after size, visible leading edge, baseline, wrapping and clipping with a normal Text. Compare caller-supplied foreground against that same Text in light, dark and high contrast; do not require a primitive-owned brand color.
- In Accessibility, compare the visible label against actual VoiceOver output on Fabric and Paper; the two local AX trees differed despite both displaying the same words. On Windows and Office repeat with Narrator. In an interactive composition, Tab and press/click through the overlay and observe exactly one owner activation.

## macOS Fabric

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct driver, repository-patched RN macOS 0.81.9 Fabric Storybook on macOS 27.3 arm64, 2x; launch 92a71331-48d6-48fe-919c-5f0824146503. No input was needed to measure the line boxes. The [earlier CI geometry callback](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615540) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` is separate evidence.

- **primaryUse (passed):** In marker-verified Overview, the unique native-metrics probe reported reserve (0,0,102,23) and visible (0,4,102,15) in logical points. The visible line retained its smaller intrinsic height inside the larger reserve.
- **alignment (incomplete):** The leading edges, widths and vertical centers matched exactly (0 pt error) in the measured composition. This does not measure glyph ink, wrapping under scale or a live label/weight transition.
- **semantics (failed):** Accessibility story: the scoped preview PNG visibly reads Accessible label, but complete MCP checks found neither its name nor text. The reserve was absent as expected. A separate direct all-nodes preview read contained only the root and scroll area (2 nodes). The required positive native label was missing on this Fabric fixture; this is not a diagnosis of the cause or a VoiceOver transcript. Preview PNG SHA-256 665b7177907dda078da237816039d7f6444df6e4cdd83f5765df062c0be31116.
- **color (incomplete):** The capture confirms visible text but this fixture does not supply a distinct caller color and reference Text for comparison. No primitive-owned palette is expected.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `regular`, `large-reserve`, `matching`.

Current scope SHA-256: `7f56ca0f949a62fda479582141299c10c724555f15c90a295e981eed3119bf2d`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/primitives/layout-stable-text/spec/visuals/macos-fabric).

**Manual inspection still needed:**

- All three light 1x macOS Fabric crops have a dark top strip and grayer background than Paper. Verify the captured region and unobscured appearance before judging text color or alignment.

## macOS Paper

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct driver, repository-patched RN macOS 0.81.9 Paper Storybook on macOS 27.3 arm64, 2x; launch bc67474f-8f8b-4cec-bf7e-8602e9d3c9d9. No input was needed to measure the line boxes. The [earlier CI geometry callback](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404) ran at `3fa1ad802541cdd75b7a5097a547144fc70ac195`.

- **primaryUse (passed):** Overview native metrics: reserve (0,0,103,23.5), visible (0,4,103,15.5) in logical points. The smaller Text retained its intrinsic height; Paper's half-point measurements were preserved.
- **alignment (incomplete):** Leading x, width and vertical center matched exactly (0 pt error) in this fixture. Multiline, scaled and live-transition behaviors remain unqualified.
- **semantics (passed):** In the marker-verified Accessibility preview, complete scoped searches found exactly one Accessible label and no Hidden reserve label. Direct inspection corroborated one text-bearing node (reported as textbox with the expected name/value) under the scroll area. The matching preview PNG visibly showed the label. This checks native projection in this composition, not spoken output. PNG SHA-256 c959dbc2dedfdaf72b24a4818be53f5c4d529006b42368c425ad2602e89a4e41.
- **color (incomplete):** The visible label was captured, but caller-specified color preservation was not measured against a reference Text.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `regular`, `large-reserve`, `matching`.

Current scope SHA-256: `1ae4e827b62af2b6e66b54f8fcabffe30741d1dd1b0977f09724ad2f427b6a7e`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/primitives/layout-stable-text/spec/visuals/macos-paper).

## Windows Fabric

Checked and tested 2026-12-15 at `bb8accc723f5d75b17343afbd0aa87c6d92b0602`. Live RN Windows 0.81.38 Fabric in the registered React Native Test App Storybook, run 7e09e047-5c1c-4278-b6e6-692fc5500fef. Protected MCP and separately delegated WebDriver marker-verified Overview and Accessibility. The earlier [accessible CI](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615321) at 3fa1ad802541cdd75b7a5097a547144fc70ac195 measured native wrapper and visible Text height and vertical center only.

- **primaryUse (passed):** Overview reserve large/show small at 96 DPI: the onLayout probes gave reserve 103x28 DIP and visible 103x17 DIP. Leading X and available width matched; the visible line center was 0.5 DIP above reserve center, within 1 DIP. No input was needed for this passive measurement.
- **alignment (incomplete):** Direct WebDriver exposed the onLayout Text line boxes; scoped MCP and WebDriver UIA rectangles instead reported a rounded 102x27 wrapper and a 103x17 visible frame with equal leading edge and vertical center. The 1 DIP UIA width delta is between unlike nodes, not a difference in the measured Text widths. Dynamic stability, constrained wrapping and scaled/glyph-ink comparisons were not measured.
- **semantics (passed):** In the same Accessibility preview, complete scoped MCP checks found no Hidden reserve label (5 ms, 352 bytes) and exactly one Accessible label (3 ms, 392 bytes); whole native source via WebDriver corroborated 0 and 1 (133 ms, 15,260 bytes). The visible label was also pictured. UIA inspection is not Narrator speech.
- **color (not-run):** The pictured text is from an unstyled primitive; no caller-color preservation comparison with a reference Text was performed.
- **manual (not-run):** No optical or Narrator signoff; input pass-through was not exercised.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `regular`, `large-reserve`, `matching`.

Current scope SHA-256: `9b31bcd9f503b06ee176c75e76d54c337c073d030dca79e5d2e4c393ccd4efd2`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/primitives/layout-stable-text/spec/visuals/windows-fabric).

**Manual inspection still needed:**

- Review both hosts' 96 DPI Overview and Accessibility samples for optical alignment. Verify stable neighbor positions and caller color through a state change, and use Narrator to hear the visible label once without the reserve label.

## Win32 REX

Checked and tested 2026-12-15 at `bb8accc723f5d75b17343afbd0aa87c6d92b0602`. Live Storybook on prebuilt REX 0.81.1, RN Win32 0.81.9 Paper (not Office), run fdb38168-4885-4ad6-8e58-4fb700d9cd76. Protected MCP and separately delegated WebDriver marker-verified Overview and Accessibility. Earlier [accessible CI](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615491) at 3fa1ad802541cdd75b7a5097a547144fc70ac195 ran the passive callback; the physical job repeated it without physical input.

- **primaryUse (passed):** Overview, reserve large/show small at 96 DPI: WebDriver and scoped MCP agreed on the wrapper/visible Text bounds of 103x27 / 103x16 DIP. The visible rect had the same leading x and available width and its center was 0.5 DIP above the wrapper's center, within 1 DIP. No input was needed for this passive measurement.
- **alignment (incomplete):** The UIA frame comparison covers leading edge, available width, smaller height and vertical center. The story's onLayout status stayed Waiting for native layout through a bounded retry; do not relabel the UIA wrapper as the reserve Text line box. Dynamic stability, constrained wrapping and scaled/glyph-ink comparisons were not measured.
- **semantics (passed):** In the same Accessibility preview, complete scoped MCP checks found no Hidden reserve label (6 ms, 352 bytes) and exactly one Accessible label (5 ms, 392 bytes); direct native source corroborated 0 and 1 (128 ms, 19,305 bytes). The visible label was present in the capture. UIA inspection is not Narrator speech.
- **color (not-run):** The pictured text is from an unstyled primitive; no caller-color preservation comparison with a reference Text was performed.
- **manual (not-run):** No optical or Narrator signoff; input pass-through was not exercised.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `regular`, `large-reserve`, `matching`.

Current scope SHA-256: `f6dcf46e4f26d7a28b94d54e768ba3041021af2dab52bab44e62db10f4febfb4`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/primitives/layout-stable-text/spec/visuals/win32-paper).

**Manual inspection still needed:**

- Review the pictured Overview and Accessibility cases at 96 DPI for optical alignment. Verify stable neighbor positions and caller color through a state change, and use Narrator to hear the visible label once without the reserve label.
