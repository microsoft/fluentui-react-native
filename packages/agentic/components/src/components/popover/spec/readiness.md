# Popover ship readiness

[Contract](../SPEC.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                                               |
| -------------- | --------------- | ---------------- | ------------------------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment, visualReview |
| macOS Paper    | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment, visualReview |
| Windows Fabric | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment, visualReview |
| Win32 REX      | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment, visualReview |
| Office Win32   | Unassessed      | Below Alpha      | primaryUse                                                                |

## Shared evidence (not native qualification)

Checked 2026-12-15 at `e07485349f0d93eea65a08daa188192f6d09238f`. Components 0.9.1. The item is public and its contract is reviewed; neither fact proves POP-009's all-host export condition. No component, host or lockfile change since the assessed native baseline.

- **implementation (passed):** POP-001/002/004/005/008: the public Popover composes Button, the presence latch and native Callout. usePopover.ts waits for native first-focus confirmation, falls back to the surface and distinguishes Escape from outside dismissal. POP-003/007: usePopoverStyles.ts supplies side, alignment, gap and caller style last.
- **build (passed):** Components workspace: yarn build passed.
- **runtime (passed):** yarn test 'src/components/popover/' selected 2 of 71 files, 30/30 tests passed, zero snapshots. Includes controlled rearming, dismiss reasons, refs, fallback focus, nested and unnamed warnings, and mocked native requests. Mocked accessibilityTap does not exercise AX or UIA.
- **types (passed):** The TypeScript build checks popover.types.test.ts: four logical placements, three alignments, both change reasons and negative cases for missing trigger/children, surface replacement, unsupported appearance and physical placement.
- **fidelity (incomplete):** POP-001 through POP-009 have source evidence. POP-005 allows cycling while owner-window boundary continuation is unresolved; POP-006 explicitly gates release on a native trigger-to-popup association. The SPEC records popover-popup-relationships as aligning but spec/source.json does not list that divergence. The all-endpoint condition in POP-009 is not established by the available jobs.
- **coverage (incomplete):** Default bottom/center and top/start hints have assertions; declaring all placement/align values as TypeScript unions does not exercise flipping, RTL start/end, clamping or each placement at runtime. Zero style axes in the token companion does not remove these behavioral axes.

**Manual inspection still needed:**

- The light 1x Overview images show only the closed Details and About triggers on all four targets. Open each and review the actual popup window and anchor together; the side-placement crop does not demonstrate an open surface or its position.
- On each named host, open Default from the keyboard with VoiceOver or Narrator. Inspect the native trigger-to-popup relation and record the actual expanded/name announcements and entry focus. Escape should restore the trigger; outside input should leave focus with its destination. Repeat in a real Office host before making any Office claim.
- Place the trigger near each work-area edge in LTR and RTL at normal and increased scale. Verify start/center/end, flipping, clamping and the host-specific gap. Compare actual surface fill/stroke to surfaceNeutralNearer.rest and strokeNeutralSubtle.rest in light, dark and high contrast; inspect inset, silhouette and shadow. A defined backgroundColor is not a color match.

## macOS Fabric

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct WebDriver, patched RN macOS 0.81.9 Storybook, macOS 27.3 arm64, 2x, compatibility input policy; launch 92a71331-48d6-48fe-919c-5f0824146503. At `3fa1ad802541cdd75b7a5097a547144fc70ac195` the [earlier physical CI job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345614984) passed all five callbacks; native inputs and fixtures are unchanged.

- **primaryUse (passed):** Default was marker-verified. MCP activate opened Details (expanded true, Opened: trigger, focus probe First) and a second activation collapsed it. A separate direct native AXPress opened the group and physical Escape dismissed it. Earlier CI also verified outside-click and trigger dismissal.
- **inputFocus (incomplete):** After switching to the newly opened window, first content was natively focused. Escape reported Closed: dismiss and focus returned to the collapsed trigger. Earlier CI covered static-surface fallback, in-popup cycling and controlled-save restoration. Boundary continuation, anchor loss and app deactivation remain open.
- **semantics (incomplete):** The owner-window search returned no surface even while expanded. Switching to the single new app window exposed role group, name File details. A new window and an expanded state do not establish an AX trigger-to-popup relationship or VoiceOver speech.
- **actions (incomplete):** The trigger published AXPress. Direct invocation recorded one accessibility-action receipt and entered content; Escape recorded one keyboard delivery. Default semantic opening and closing also worked via MCP. No controlled-mode duplicate callback count or AT announcement was measured.
- **alignment (incomplete):** Default bottom/center: after translating the anchor to screen coordinates, horizontal center error was 0 pt and vertical gap was 4 pt (expected 4). No edge, RTL, alternate scale or internal baseline comparison.
- **color (incomplete):** The surface element crop and selected-window capture both included scaled owner chrome and blank padding, despite matching the expected 350x272 raster dimensions. Rejected for surface fill/stroke, shadow and contrast; geometry and accessibility results remain usable.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `trigger`, `side-placement`.

Current scope SHA-256: `8f99a7eb05a27d203f1a24d15d63e595c1b466f3f8e8f65bd756cc3bf4173c1d`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/popover/spec/visuals/macos-fabric).

## macOS Paper

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct WebDriver, patched RN macOS 0.81.9 Paper Storybook, macOS 27.3 arm64, 2x, compatibility input policy; launch bc67474f-8f8b-4cec-bf7e-8602e9d3c9d9. All five [earlier CI callbacks](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` lacked physical-click. The local scenarios are separate observations, not a rerun of those five cases.

- **primaryUse (passed):** MCP activated the collapsed Default trigger: expanded became true, Opened: trigger appeared and focus entered First. A second semantic activation collapsed it. Separately, a native named AXPress opened the popup and physical Escape produced Closed: dismiss and restored trigger focus.
- **inputFocus (incomplete):** First content was natively focused in the secondary window; Escape restored the owner trigger on both Default and Placement. Tab boundary exit, outside dismissal, deactivation and anchor loss were not exercised on Paper.
- **semantics (incomplete):** Owner-window find alone missed the popup. Direct switching to the single new window exposed the File details group and its focused first control. Native trigger association and VoiceOver speech remain unverified.
- **actions (incomplete):** Invoked the published AXPress on Default and Placement. Each direct scenario recorded one accessibility-action and one keyboard receipt. This does not establish duplicate callback counts or speech.
- **alignment (incomplete):** Default bottom/center measured -0.5 pt horizontal center offset and a 4 pt gap. The separate top/start Placement story had 0 pt leading offset and a 4 pt gap above the trigger. Both match their intended placements within 1 pt; no RTL, flipping, clamping or scaled layouts qualified.
- **color (incomplete):** At default placement both the surface and selected-window images contained owner chrome, not an isolated rendering of the surface. Neither is evidence for its fill, stroke or contrast.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `trigger`, `side-placement`.

Current scope SHA-256: `08208ebbf8bd430fa7f76c5ecbebdf8e737a2d953b25d71bcf4c679b8a446d96`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/popover/spec/visuals/macos-paper).

## Windows Fabric

Checked and tested 2026-12-15 at `bb8accc723f5d75b17343afbd0aa87c6d92b0602`. Live RN Windows 0.81.38 Fabric in the registered React Native Test App Storybook, run 7e09e047-5c1c-4278-b6e6-692fc5500fef. Protected MCP and separately delegated WebDriver marker-verified Default, Placement, StaticContent and Controlled across the run. The earlier [accessible CI](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615321) at 3fa1ad802541cdd75b7a5097a547144fc70ac195 selected no named callbacks, which require physical input.

- **primaryUse (passed):** POP-002/005: physical opening reported Opened: trigger; outside input and Escape reported Closed: dismiss, and a second trigger press reported Closed: trigger and stayed collapsed. Controlled Save changed the label and reported Closed: saved.
- **inputFocus (incomplete):** POP-004/005: first content received native focus on open; StaticContent used the surface. WebDriver saw First -> Second -> First on Tab, not exit into the owner. Escape and Save ended with the trigger focused; outside click left focus on the clicked entry. Separate UIA open/close sequences confirmed active Open -> Details.
- **semantics (incomplete):** POP-006: closed surface lookup returned zero; Default and Placement reported expanded state and a named group File details when open. No verified trigger-to-popup relationship or Narrator announcements.
- **alignment (incomplete):** POP-003: direct WebDriver screen rectangles at 96 DPI measured a 4 DIP bottom gap and 0 DIP center offset for Default, and a 4 DIP top gap and 0 DIP leading offset for Placement. Both met the 1 DIP tolerance; REX was flush and offset 11 DIP horizontally. No RTL, work-area edge, or scaled qualification.
- **color (incomplete):** MCP and direct element crops measured 228x116 px but showed owner status/chrome and were rejected. After selecting the additional owned popup window, both originals showed Quarterly report, Open and Share (identical PNG SHA-256 13cd33094864953d58efc91e3b4a9e13dd70c2a93647a2a7fc0f1b5a76c131fd). The Flex cool light interior sampled #ffffff on both hosts. Other themes, shadow and optical review are open.
- **actions (incomplete):** MCP sent published UIA Expand, but the reason stayed None and no surface appeared (1917 ms, 1039-byte reply). Named Invoke independently opened into First (108 ms, 1262-byte reply); a second Invoke closed with trigger. Named Collapse on an Invoke-opened popup closed with dismiss and focused Details. Each direct open/close sequence delivered two accessibility actions and no pointer or keyboard input.
- **manual (not-run):** No independent design or Narrator signoff.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `trigger`, `side-placement`.

Current scope SHA-256: `3123fb8c2e9e236c7e6471f2fb2e79d75ac11311756865ebe04619f23de0010a`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/popover/spec/visuals/windows-fabric).

**Manual inspection still needed:**

- Review both hosts' light owned-window captures for silhouette, inset and contrast. Investigate Fabric's ineffective Expand separately from working Invoke and Collapse; verify the relation and announcements with Narrator, and test dark, high contrast, RTL and scaled edges separately.

## Win32 REX

Checked and tested 2026-12-15 at `bb8accc723f5d75b17343afbd0aa87c6d92b0602`. Live Storybook on prebuilt REX 0.81.1, RN Win32 0.81.9 Paper (not Office), run fdb38168-4885-4ad6-8e58-4fb700d9cd76. Protected MCP and separately delegated WebDriver marker-verified Default, Placement, StaticContent and Controlled across the run. Earlier [physical CI](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615562) at 3fa1ad802541cdd75b7a5097a547144fc70ac195 passed five callbacks; the accessible lane selected none.

- **primaryUse (passed):** POP-002/005: physical trigger open reported Opened: trigger; outside input and Escape reported Closed: dismiss; a second trigger press reported Closed: trigger and stayed collapsed. Controlled Save changed the label and reported Closed: saved.
- **inputFocus (incomplete):** POP-004/005: first content received native focus on open; StaticContent used the surface. WebDriver saw First -> Second -> First on Tab, not exit into the owner. Escape and Save restored trigger focus; outside click left focus on the clicked entry.
- **semantics (incomplete):** POP-006: closed surface lookup returned zero; Default and Placement reported expanded state and one named group File details when open. UIA ExpandCollapse worked, but it does not prove a trigger-to-popup relationship or Narrator announcements.
- **alignment (failed):** POP-003: direct WebDriver screen rectangles at 96 DPI showed 0 DIP bottom gap in Default and 0 DIP top gap in Placement (expected flush). Default center and Placement leading edge were each 11 DIP left of the trigger reference, outside the 1 DIP alignment tolerance in this run. No RTL, work-area edge, or scaled qualification.
- **color (incomplete):** MCP and direct element crops measured 229x114 px but contained owner status/chrome and were rejected. After switching to the additional owned popup window, both original 229x114 captures visibly showed Quarterly report, Open and Share (identical PNG SHA-256 595407b17b14773f186d47cc678074dda88976801feb23d8bb6b4a31536991ce). The light Flex cool interior sampled #ffffff; REX draws the shell. Stroke, shadow, other themes and optical review are open.
- **actions (passed):** MCP performed the published UIA Expand then Collapse: 129 ms / 1263 bytes and 121 ms / 981 bytes, respectively. Both delivered accessibility, changed reason and expanded state, and Expand entered First. Direct default activation independently delivered one accessibility receipt and opened into First; no pointer receipt was added.
- **manual (not-run):** No independent design or Narrator signoff, and no Office host qualification.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `trigger`, `side-placement`.

Current scope SHA-256: `53de7484bdb15125f96000f9dceaa995679db6bcb2d92ae34c30113f36614857`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/popover/spec/visuals/win32-paper).

**Manual inspection still needed:**

- Review the actual owned-window light captures for silhouette, inset and contrast. Recheck the 11 DIP horizontal offset against the 1 DIP expectation; verify the relation and announcements with Narrator, and test dark, high contrast, RTL and scaled edges separately.
