# Popover ship readiness

[Contract](../SPEC.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                                 |
| -------------- | --------------- | ---------------- | ----------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment |
| macOS Paper    | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment |
| Windows Fabric | Unassessed      | Below Alpha      | primaryUse                                                  |
| Win32 REX      | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment |
| Office Win32   | Unassessed      | Below Alpha      | primaryUse                                                  |

## Shared evidence (not native qualification)

Checked 2026-12-15 at `e07485349f0d93eea65a08daa188192f6d09238f`. Components 0.9.1. The item is public and its contract is reviewed; neither fact proves POP-009's all-host export condition. No component, host or lockfile change since the assessed native baseline.

- **implementation (passed):** POP-001/002/004/005/008: the public Popover composes Button, the presence latch and native Callout. usePopover.ts waits for native first-focus confirmation, falls back to the surface and distinguishes Escape from outside dismissal. POP-003/007: usePopoverStyles.ts supplies side, alignment, gap and caller style last.
- **build (passed):** Components workspace: yarn build passed.
- **runtime (passed):** yarn test 'src/components/popover/' selected 2 of 71 files, 30/30 tests passed, zero snapshots. Includes controlled rearming, dismiss reasons, refs, fallback focus, nested and unnamed warnings, and mocked native requests. Mocked accessibilityTap does not exercise AX or UIA.
- **types (passed):** The TypeScript build checks popover.types.test.ts: four logical placements, three alignments, both change reasons and negative cases for missing trigger/children, surface replacement, unsupported appearance and physical placement.
- **fidelity (incomplete):** POP-001 through POP-009 have source evidence. POP-005 allows cycling while owner-window boundary continuation is unresolved; POP-006 explicitly gates release on a native trigger-to-popup association. The SPEC records popover-popup-relationships as aligning but spec/source.json does not list that divergence. The all-endpoint condition in POP-009 is not established by the available jobs.
- **coverage (incomplete):** Default bottom/center and top/start hints have assertions; declaring all placement/align values as TypeScript unions does not exercise flipping, RTL start/end, clamping or each placement at runtime. Zero style axes in the token companion does not remove these behavioral axes.

**Manual inspection still needed:**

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

## macOS Paper

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct WebDriver, patched RN macOS 0.81.9 Paper Storybook, macOS 27.3 arm64, 2x, compatibility input policy; launch bc67474f-8f8b-4cec-bf7e-8602e9d3c9d9. All five [earlier CI callbacks](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` lacked physical-click. The local scenarios are separate observations, not a rerun of those five cases.

- **primaryUse (passed):** MCP activated the collapsed Default trigger: expanded became true, Opened: trigger appeared and focus entered First. A second semantic activation collapsed it. Separately, a native named AXPress opened the popup and physical Escape produced Closed: dismiss and restored trigger focus.
- **inputFocus (incomplete):** First content was natively focused in the secondary window; Escape restored the owner trigger on both Default and Placement. Tab boundary exit, outside dismissal, deactivation and anchor loss were not exercised on Paper.
- **semantics (incomplete):** Owner-window find alone missed the popup. Direct switching to the single new window exposed the File details group and its focused first control. Native trigger association and VoiceOver speech remain unverified.
- **actions (incomplete):** Invoked the published AXPress on Default and Placement. Each direct scenario recorded one accessibility-action and one keyboard receipt. This does not establish duplicate callback counts or speech.
- **alignment (incomplete):** Default bottom/center measured -0.5 pt horizontal center offset and a 4 pt gap. The separate top/start Placement story had 0 pt leading offset and a 4 pt gap above the trigger. Both match their intended placements within 1 pt; no RTL, flipping, clamping or scaled layouts qualified.
- **color (incomplete):** At default placement both the surface and selected-window images contained owner chrome, not an isolated rendering of the surface. Neither is evidence for its fill, stroke or contrast.

## Windows Fabric

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN Windows 0.81.38 Storybook, 2026-12-11 [accessible job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615321).

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (excluded):** Zero named Popover callbacks in the accessible lane. Each authored callback requires physical input. The run-wide exclusions are not component-level test counts.

## Win32 REX

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). Win32 0.81.9 REX Paper, 2026-12-11 [physical job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615562). Five callbacks passed on first attempt; none selected in the separate accessible lane.

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** Default opens into content, outside input dismisses, and a second trigger press closes without reopening. The dismissal case recorded four physical clicks.
- **inputFocus (incomplete):** Content entry, fallback to the surface, Tab cycling and restoration on Escape/save passed; continuing into the owner window at the tab boundary was not proven.
- **semantics (incomplete):** Observed expanded state and a named group. No invoked UIA ExpandCollapse operation, verified relationship or Narrator announcement.
- **alignment (incomplete):** Default checked horizontal centers and popup top flush with the anchor bottom, each within one driver coordinate unit. The zero gap is a documented Win32 difference; no other placement/scale qualified.
- **color (not-run):** The REX host draws its popup surface; JS style assertions do not verify its rendered fill, stroke or corners.
