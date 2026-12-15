# Popover ship readiness

[Contract](../SPEC.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                                 |
| -------------- | --------------- | ---------------- | ----------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | fidelity, coverage, semantics, inputFocus, color, alignment |
| macOS Paper    | Unassessed      | Below Alpha      | primaryUse                                                  |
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

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN macOS 0.81.9, repository-patched Storybook, 2026-12-11 [physical job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345614984). All five Popover callbacks passed on first attempt. The compatibility job reported all five unsupported.

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (passed):** Default opened on the trigger and closed without reopening on outside input and a trigger press (four physical-click receipts in the dismissal case).
- **inputFocus (incomplete):** Entry, static-surface fallback, in-popup Tab cycle, Escape restoration and controlled-save restoration passed. The Escape scenario recorded five keyboard and one physical-click delivery. Boundary continuation, anchor loss and app deactivation were not demonstrated.
- **semantics (incomplete):** Observed collapsed/expanded and the named File details group in the owned window. No AX association, action invocation or VoiceOver speech receipt.
- **alignment (incomplete):** POP-003 default: observed horizontal popup/trigger centers and popup top at trigger bottom + 4 within one driver coordinate unit. The helper converts owner bounds to screen coordinates. No edge, RTL or internal content comparison.
- **color (not-run):** Native callbacks inspect geometry and semantics, not pixels or contrast.

## macOS Paper

Checked 2026-12-15 at [60ebabffb](https://github.com/microsoft/fluentui-react-native/commit/60ebabffbf153c1f57663a1ccb0954ddc098278b). RN macOS 0.81.9, patched Storybook Paper, 2026-12-11 [compatibility job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404).

Native evidence: [3fa1ad802](https://github.com/microsoft/fluentui-react-native/commit/3fa1ad802541cdd75b7a5097a547144fc70ac195). Identical Git tree (3dc321caa).

- **primaryUse (unsupported):** All five named Popover callbacks reported missing physical-click. No open/dismiss observation; this is a runner limitation, not evidence that the popup fails.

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
