---
id: desktop-patterns.conformance
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns/src/focus
---

# Conformance and qualification

Read the [view event](event.md) and [request contract](request.md).
The package checks TypeScript and synthetic event payloads. The cases below
are planned **native qualification**, not passing platform results.

Use the platform's actual native focus owner as the independent oracle.
For a field editor, assert both the native responder and its mapping to the
public control. A dispatched command, fulfilled promise, mock event or
snapshot is not proof of OS focus. Use actual Tab, pointer, application
activation, ring rendering and assistive-technology evidence where applicable.

For ordering and cancellation, control attachment, recycling, queue release,
native focus commit and receipt delivery at explicit barriers. Exercise both
orders of each race and assert no forbidden late effect. Do not equate a test
runner's timeout with the deadline used by native code.

## Capability advertisement cases

| Stimulus                                                   | Required behavior                                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| No native getter, disabled rollout, or older native binary | The corresponding check returns false; legacy focus/blur still work.                              |
| Event support enabled                                      | Enriched focus/blur and the direct state callback both satisfy the view event cases.              |
| Only one ref kind supports requests                        | Only that kind advertises support and exposes the confirmed method.                               |
| Hosts or renderers differ within one runtime               | Read support from the actual host or renderer; a positive result for one does not enable another. |
| A base request getter returns true                         | Verify each option separately; the getter alone does not establish override support.              |

## View event and visibility cases

| Case   | Stimulus                                                                   | Required behavior                                                                                                                            |
| ------ | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| EVT-01 | Traverse to a mounted leaf with keyboard, then blur it                     | Target state reports self-focus and recommends the required keyboard cue; blur reports not focused and hidden                                |
| EVT-02 | Focus a descendant under a handler-bearing ancestor                        | The event describes the descendant, not the ancestor                                                                                         |
| EVT-03 | Change the cue policy with the same responder                              | Deliver the new recommendation without synthetic blur or refocus                                                                             |
| EVT-04 | Pointer-focus an editable control and a button                             | Follow actual native recommendations, not a universal pointer-means-hidden rule                                                              |
| EVT-05 | Deactivate/reactivate a window that retains its responder                  | Activity changes independently; legacy callbacks do not mislabel retained self-focus                                                         |
| EVT-06 | Recommendation cannot be determined                                        | Explicit unknown; never report hidden as an inference                                                                                        |
| EVT-07 | Replace a view or hand the same instance to another callback ref           | No stale event updates the replacement; ref bookkeeping alone does not invent detach                                                         |
| EVT-08 | Enter and leave an AppKit field editor or another native composite         | The event describes the logical public control                                                                                               |
| EVT-09 | Attach the view's state callback while native state changes                | Direct seed and updates pass the `DesktopFocusEvent` guard; a racing change appears in the seed or a later update, not a fake focus callback |
| EVT-10 | Disable native ring drawing in favor of custom styling                     | Preserve the recommendation and never paint both rings                                                                                       |
| EVT-11 | Use native-required accessibility indication, then move only the AT cursor | Honor the required cue; AT navigation alone does not report keyboard focus                                                                   |
| EVT-12 | Use a host that only ships legacy focus events                             | The type guard rejects the unsupported payload and the existing handler still works                                                          |
| EVT-13 | Switch key windows on macOS or islands in one active Windows window        | `windowActive` follows `NSWindow.isKeyWindow` or the receiving island, independently of retained local focus                                 |

## Confirmed-request cases

| Case   | Stimulus                                                                                                              | Required outcome/effect                                                                                                                                                                |
| ------ | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-01 | Command accepts but the target never owns focus                                                                       | No `focused` receipt                                                                                                                                                                   |
| REQ-02 | Focus a receiver, then request focus again without changing its cue                                                   | Both statuses are `focused`; the effects are `focused` then `none`, without a new focus event on the second request                                                                    |
| REQ-03 | Request before native readiness, including from the first effect after mount in a newly presented container           | `failed` with reason `not-ready`; no waiting for a future commit or unsolicited retry                                                                                                  |
| REQ-04 | View detaches or is recycled before the UI executor applies work                                                      | `failed` with reason `not-mounted`; no effect on the replacement                                                                                                                       |
| REQ-05 | Cancellation wins before native dispatch/commit                                                                       | One `failed` receipt with reason `cancelled` and effect `none`                                                                                                                         |
| REQ-06 | Cancellation races focus commit in both orders                                                                        | Earlier native winner stands; no rollback                                                                                                                                              |
| REQ-07 | Competing requests in two roots sharing a domain, including a newer already-focused request                           | Older uncommitted work fails with reason `superseded`; receipts do not confirm a different request                                                                                     |
| REQ-08 | Competing requests in independent domains                                                                             | No process-wide supersession                                                                                                                                                           |
| REQ-09 | Native/user focus or an unrelated focus event intervenes                                                              | A newer decision wins; an unrelated event cannot confirm the request                                                                                                                   |
| REQ-10 | Target becomes ineligible or the responder refuses                                                                    | Distinguish `failed`/`not-focusable` from `refused`; disabled-focusable alone remains eligible                                                                                         |
| REQ-11 | Native deadline expires before mutation                                                                               | `failed` with reason `timed-out` and effect `none`; releasing the queue later does not focus                                                                                           |
| REQ-12 | Transport is lost after dispatch                                                                                      | Bounded `indeterminate` result with reason `transport-lost` and no effect field                                                                                                        |
| REQ-13 | Renderer lacks the method, rejects a `focusVisible` override, or cannot suppress scrolling for `preventScroll: true`  | Keep legacy focus available; leave an unavailable method absent. Reject unsupported overrides with `failed`/`unsupported`, effect `none`, before any focus, indicator or scroll change |
| REQ-14 | Request an already-focused target with different supported cue or scroll options                                      | Confirm retained focus without reapplying a cue, scrolling, or synthesizing blur/refocus                                                                                               |
| REQ-15 | Another responder wins after the requested focus committed                                                            | Earlier receipt remains historical truth                                                                                                                                               |
| REQ-16 | The original instance moves to another surface/window with work queued                                                | Old owner binding cannot move focus in its new context                                                                                                                                 |
| REQ-17 | Request an eligible target in an inactive window or one whose activity is unknown, where the host permits local focus | Confirm the native local focus owner and return `focused` with `windowActive: false` or `'unknown'` respectively; no explicit activation                                               |
| REQ-19 | Move focus with `focusVisible` omitted, `true`, and `false`; then move focus again without an override                | Check the renderer's documented preference behavior below. Preserve required accessibility indicators and physical modality; no preference carries to the next focus tenure            |
| REQ-20 | Clock origins differ and native admission is delayed                                                                  | Conservatively translated deadline; no renewed time budget                                                                                                                             |
| REQ-22 | Malformed acknowledgment after dispatch                                                                               | `indeterminate` with reason `invalid-result` if the verdict is unknown; no fabricated failure                                                                                          |
| REQ-23 | Attempt lands on the wrong responder or refuses unchanged                                                             | `refused` with effect `changed` or `none` respectively; never confirm the intended target                                                                                              |
| REQ-26 | Native commit, then cancel and detach before a valid receipt arrives                                                  | Known success still settles the original handle; disposed consumer continuation cannot run                                                                                             |
| REQ-27 | Commit followed by no verdict beyond acknowledgment bound                                                             | One `indeterminate` result with reason `acknowledgment-timeout`; no late resettlement                                                                                                  |
| REQ-28 | Replace the target after commit but before the known receipt arrives                                                  | Receipt belongs only to the original operation, not the replacement                                                                                                                    |
| REQ-29 | Invalid timeout or option at the call site                                                                            | Programmer error before dispatch; no native effect                                                                                                                                     |
| REQ-30 | System or host explicitly prevents a local focus attempt                                                              | `failed` with reason `host-blocked`; inactivity by itself does not imply a block                                                                                                       |
| REQ-31 | Focus an offscreen `View` and `TextInput` in scrollable content with `preventScroll` omitted, `false`, and `true`     | Omission and `false` allow normal behavior without requiring a scroll. `true` must suppress all request-caused scrolling, including in ancestors, or fail before mutation as in REQ-13 |
| REQ-32 | Native reports `not-ready` for a live receiver, then the ref detaches before JS delivery                              | The original request still receives `not-ready`, not `not-mounted`; compare REQ-04                                                                                                     |

For REQ-19, omission uses native policy. A renderer honoring the preference
should recommend a visible indicator for `true` and none for `false`, subject
to accessibility requirements. A renderer documenting native policy accepts
both values and lets the platform decide. On macOS, that means AppKit.
For either behavior, compare the focused receipt's `state.visibility` with
the actual native recommendation, not the argument. For a renderer rejecting
an unsupported preference, verify REQ-13 instead.

## Requirement-to-case map

| Requirement | Planned cases                                                          |
| ----------- | ---------------------------------------------------------------------- |
| DP-REQ-01   | REQ-01, REQ-02, REQ-15, REQ-17, REQ-23                                 |
| DP-REQ-02   | REQ-02, REQ-14, REQ-19, REQ-23                                         |
| DP-REQ-03   | REQ-04, REQ-07, REQ-09, REQ-16, REQ-26, REQ-28, REQ-32                 |
| DP-REQ-04   | REQ-07, REQ-08                                                         |
| DP-REQ-05   | REQ-07, REQ-09                                                         |
| DP-REQ-06   | REQ-03, REQ-04, REQ-06, REQ-10, REQ-11, REQ-16, REQ-20, REQ-32         |
| DP-REQ-07   | REQ-17, REQ-23, REQ-30                                                 |
| DP-REQ-08   | REQ-05, REQ-06, REQ-11, REQ-12, REQ-13, REQ-22, REQ-26, REQ-27, REQ-29 |
| DP-REQ-09   | REQ-13, REQ-14, REQ-19, REQ-31                                         |

## Evidence and acceptance

Report macOS Paper and Fabric separately, RNW Fabric separately, and Win32
test-host and production Office results separately. Cover View/Pressable,
TextInput, native composites and disabled-focusable controls. Include
multiple roots and windows, real focus traversal, and input/deactivation
while a request is pending. A legacy host can qualify the view event
without implementing `requestFocus()`.

Record case ID, exact native/JS revisions, renderer and host, OS/settings,
input lane, command, native assertion, artifact, date and result. Use
**passed, failed, skipped, not run, or unsupported**; any skipped physical
lane or unavailable assistive technology is not evidence of support.
