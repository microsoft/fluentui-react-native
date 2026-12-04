---
id: desktop-patterns.research-and-decisions
kind: evidence-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Research and decisions

## Evidence boundary

Design date: December 3, 2026. **Observed** below means source inspection, not
native execution. **Historical** retains an earlier study's revision boundary.
**Proposed** describes this package, not an accepted upstream API.

The current FURN source baseline is
`1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b`. The earlier divergence research is
preserved at FURN commit `e1ec2491ebb5cc3dd68b90c07dc3ed50fa19bcc4`, including
`references/guides/platform-divergence.md` and the articles beneath
`references/guides/references/platform-divergence/`.

The current source/lock baseline is core 0.81.6, patched macOS 0.81.9, RNW
0.81.38, and Win32 0.81.9. The shared September focus evidence inspected earlier
Windows/Win32 versions; retain those historical limits rather than silently
upgrading the qualification claim.

Those guide files are not on this worktree's baseline. In a checkout containing
that commit, inspect them with:

```sh
git show e1ec2491ebb5cc3dd68b90c07dc3ed50fa19bcc4:references/guides/platform-divergence.md
git show e1ec2491ebb5cc3dd68b90c07dc3ed50fa19bcc4:references/guides/references/platform-divergence/focus-proposal.md
```

The contracts in this package are self-contained; implementing them does not
require access to another worktree, private review artifacts, or Office source.

## Earlier research used

| Study at the preserved FURN revision                 | Relevant finding                                                                                                        | Boundary                                                            |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `platform-divergence.md`, `platform-capabilities.md` | Core, desktop platform, native component, component policy, and host overlay have different ownership                   | Research, not API acceptance                                        |
| `focus-proposal.md`                                  | A void focus command cannot express readiness, actual ownership, refusal, cancellation, or stale targets                | Illustrative API; not a shipped contract                            |
| `surfaces-proposal.md`                               | Surface/root, native window, runtime, capabilities, readiness, and activation must remain distinct                      | Does not establish a general public window manager                  |
| `component-layering.md`                              | Callout and FocusZone share desired outcomes while their native plumbing and host restrictions differ                   | Source-inspected behavior is not executed qualification             |
| `core-api-evolution.md`                              | Later core View focus/blur and key declarations do not by themselves close observation/confirmation gaps                | November 11, 2026 release/flag survey; not a current release lookup |
| `office-hosting.md`, `office-source-study.md`        | Host ownership, shared lifetimes, registrations, UI queues, native views, and binary/JS alignment constrain integration | Historical Office revision `8b0baa0708`; no fresh private audit     |

Do not repeat the earlier guide's "latest stable" label as a current claim.
Inspect the exact target fork and native feature gates before implementation.
REX behavior, Apple bridging-header compilation, and public React Native Windows
support each prove different things; none qualifies a production Office host.

## Existing FURN mechanisms and the gaps they expose

These are migration evidence, not declarations that existing behavior is broken
on every endpoint. Source links are frozen to the current baseline.

| Observed mechanism                                                                                                                                                                            | Contract gap / proposed response                                                                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Focus targets][targets] track a mount generation and confirm a pending request when their focus callback arrives; their request handle exposes mutable status rather than a terminal promise | Carry authoritative identity and request correlation across the native boundary; define exactly-once terminal settlement and already-focused behavior               |
| [Focus target binding][binding] filters target/currentTarget and composes callback-ref lifetimes                                                                                              | Preserve self-focus versus bubbled focus, but make native logical target identity and lifetime explicit                                                             |
| [Legacy focus-visible inference][legacy-visible] uses press/key events and a local pointer-active flag                                                                                        | Native target visibility must be directly observable, including same-target changes                                                                                 |
| [Root input controller][input] stores pointer/keyboard modality separately from React settings updates                                                                                        | Keep modality useful, but do not require a theme/root capture layer to reconstruct native visibility                                                                |
| [Focus visual selection][visuals] chooses native/custom rendering; the custom path uses focused state and keyboard modality, with an always-visible override                                  | Consume a portable native recommendation while keeping custom/native rendering and explicit component policy separate                                               |
| [Host focus-record cleanup][record] clears ordinary-view focus recorded through TextInput state on blur/detach                                                                                | Fix general focus bookkeeping in the platform; do not make TextInput internals part of the portable API                                                             |
| `packages/agentic/native-core/src/components/nativeOperation.ts`, `nativeTarget.ts`                                                                                                           | Existing request IDs, generations, deadlines, and live-target resolution are useful precedents, but do not by themselves define the stronger general-focus contract |
| `packages/agentic/native-core/src/components/callout/Win32Callout.tsx`                                                                                                                        | Tag-matched compatibility confirmation must not be relabeled native request correlation                                                                             |
| `packages/agentic/native-core/macos/shared/FRNNativeCoreFocusService.swift`                                                                                                                   | Existing field-editor mapping and owner checks inform the design; making an owned window key before target refusal demonstrates possible partial effects            |
| `packages/agentic/native-core/windows/NativeCore/shared/FocusRequest.h` and `components/Callout/Callout.cpp`                                                                                  | Root/island focus checks and popup transfer belong to their native owner; owner-family activity is not effective target activity                                    |

Existing common/platform guidance provides further constraints:
`@fluentui-react-native/skills/references/shared/focus/common.md`,
`@fluentui-react-native/skills/references/shared/focus/macos.md`, and
`@fluentui-react-native/skills/references/shared/focus/windows-win32.md`.
Their version-bound observations in
`@fluentui-react-native/skills/references/shared/focus/platform-evidence.md`
retain their original inspected versions and native-evidence limits.

[targets]: https://github.com/microsoft/fluentui-react-native/blob/1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b/packages/framework-base/src/hooks/focusTarget.ts
[binding]: https://github.com/microsoft/fluentui-react-native/blob/1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b/packages/framework-base/src/hooks/useFocusTarget.ts
[legacy-visible]: https://github.com/microsoft/fluentui-react-native/blob/1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b/packages/framework-base/src/hooks/useFocusVisible.ts
[input]: https://github.com/microsoft/fluentui-react-native/blob/1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b/packages/agentic/design/src/theming/rootInputController.ts
[visuals]: https://github.com/microsoft/fluentui-react-native/blob/1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b/packages/agentic/components/src/common/useFocusVisuals.ts
[record]: https://github.com/microsoft/fluentui-react-native/blob/1ec4a6ae9abe68d876dc7394c6b33a56c61ec51b/packages/framework-base/src/hooks/hostFocusRecord.native.ts

## Decision status

The design is proposed for platform-owner review. Model review is not approval
from React Native macOS, React Native Windows, React Native Win32, or Office
maintainers. No native implementation, physical input, assistive-technology
run, or production Office qualification occurred in this planning work.

See the normative contracts for behavior and
[remaining work](remaining-work.md) for implementation gates.

## Proposed design decisions

These are coordinator-selected recommendations following reciprocal review,
not maintainer ratification. Rejected alternatives are intentional exclusions.

| Decision                 | Selected design                                                                                                                            | Rationale / rejected alternative                                                                                                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| DEC-01: package boundary | Documentation now; later dependency-free type-only `/focus`, with opt-in portable testing after demonstrated reuse                         | Reject a production visibility resolver, React provider, native singleton, or mandatory test runner in this package                                                                                                                                                |
| DEC-02: visibility       | Native-produced indication recommendation apart from activity/drawing, with explicit unknown and a keyboard/accessibility visibility floor | Reject Windows reason enums and a universal keyboard/pointer truth table as the portable result                                                                                                                                                                    |
| DEC-03: activity         | The target's own effective native window/island input routing                                                                              | Reject process AppState and foreground owner-family membership as substitutes                                                                                                                                                                                      |
| DEC-04: observation      | Typed pending/initial/change/unavailable lifecycle, self/within distinction, readiness and same-target updates                             | Focus-only enrichment misses policy changes and late subscribers; per-target revisions prevent shared-cursor event loss                                                                                                                                            |
| DEC-05: requests         | Additive, bound-target operation with one immutable native-arbitrated verdict and explicit effect knowledge                                | Reject cached/event-next confirmation, `Promise<boolean>`, and a changed return type for legacy void focus                                                                                                                                                         |
| DEC-06: cancellation     | Native commit/invalidation decides the known result; bounded missing verdict is indeterminate                                              | Reject relabeling proven success on late disposal. Opus preferred immediate local cancellation with an indeterminate effect; the selected contract instead requires consumers to drop continuation authority immediately while awaiting the bounded native verdict |
| DEC-07: readiness/intent | Immediate requests first; optional later native waiting; native intent token across deferred caller gaps                                   | Reject pre-mount queues, future-enable waiting, arbitrary delays, and refreshing a JavaScript revision to prolong stale intent                                                                                                                                     |
| DEC-08: cue preference   | Initial `auto` and optional `visible` only                                                                                                 | Defer forced hidden and explicit preserve/source-sampling; neither is needed for observation and both need separate policy/lifetime validation                                                                                                                     |
| DEC-09: cross-window     | Presenter-owned, optional extension; native closure mints single-use guarded return; partial transfer is explicit                          | Reject arbitrary window focus, JS dismissal guards, open-time nomination as authority, and assumed atomic activation/child focus                                                                                                                                   |
| DEC-10: target ownership | Opaque token binds one mount plus owner configuration; owner transfer invalidates/rebinds without faking a React remount                   | An alternative stable node ID with mutable owner facts is possible, but old authority must not follow a moved view into a new window                                                                                                                               |
| DEC-11: adoption         | Native observation first, confirmed requests next, guarded return separately; migrate one demonstrated consumer/popup at a time            | Reject shipping heuristic FURN adapters as if they implement the new native guarantees or removing every workaround at once                                                                                                                                        |

Owned-window entry remains a presentation-owner responsibility. Its outcome is
designed here for composability, not a new general entry service in the first
release. Guarded return is the first proposed cross-window prototype.

## Reciprocal review provenance

Two independent whole-scope designs used **Astra 6.2 (`gpt-6.2-astra`)** and
**Opus 5.5 (`claude-opus-5.5`)**, both requested with **max reasoning** and
**long context**. Each then reviewed the other's report and the assembled
package proposal. Private report/transcript artifacts are not package inputs.

Both reviews converged on observation before requests, visibility independent
of native drawing/activity, one terminal result, effective rather than family
activity, and native closure-issued return authority. Reconciliation added the
typed observation/negotiation lifecycle, per-target revision rules, explicit
uncertain effects, historical commit-time results, readiness/intent guards,
Paper normalization, and partial window outcomes. DEC-06 records the remaining
settlement preference difference rather than claiming unanimous API approval.
The bounded final pass also tightened observation bootstrap liveness,
pre-dispatch-only unsupported results, single-use intent authority including
no-movement arbitration, restoration failure classification, and presenter-owned
entry versus guarded-return prototype ordering.

No model review substitutes for platform-maintainer approval, native
implementation, or endpoint qualification.
