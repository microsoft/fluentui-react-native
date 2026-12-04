---
id: desktop-patterns.conformance
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Conformance and qualification

Read [focus observation](focus-observation.md) first. Request and window cases
apply only when their independently negotiated extensions are advertised.
These are planned tests: **no executable package tests or native qualification
were added by this documentation-only proposal**.

## What each test tier proves

| Tier                            | Proves                                                                                           | Cannot prove                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| Compile-time                    | Valid/invalid public shapes, exhaustive handling, opaque-handle separation, legacy compatibility | Runtime behavior or actual codegen support              |
| Deterministic reference model   | State transitions, correlation, cancellation, ordering, lifetime invalidation                    | OS focus, native visibility policy, event transport     |
| Renderer/transport integration  | Real mount/commit ordering, payload mapping, delayed/recycled events, provider cleanup           | Physical input or actual window activation by itself    |
| Native semantic fixture         | Actual native focus owner and adapter mapping, request results, owner readiness/activity         | Keyboard/pointer hit testing, screen-reader speech      |
| Physical input                  | Real Tab/click/key sequences, no focus stealing, first-click/window behavior                     | Assistive-technology navigation or announcement quality |
| Visual and assistive technology | Ring rendering/exclusivity and real Narrator/VoiceOver behavior                                  | Universal support beyond the recorded endpoint/version  |

A mock focus event, a dispatched command, a fulfilled promise, or a passing
JavaScript snapshot is not the native focus oracle. Where possible, inspect the
actual platform focus owner independently of the API under test. For a field
editor, assert the native owner and its mapping to the public control.

## Portable fixture protocol

Begin with scenario data and an injected clock/scheduler, not a dependency on
Jest, WebdriverIO, Storybook, React, or a desktop driver in production.
Native platform repositories provide their own fixture runners.

A fixture needs the ability to attach/detach/replace a target, commit eligibility
and readiness, produce native observations, block/release native work, cancel
requests, advance a fake deadline, and inspect resulting observations, terminal
outcomes, and attempted native effects. These are **test controls**, not proposed
production APIs or permissions to synthesize real OS focus.

Use explicit barriers for races and hold native application at named points.
Do not use arbitrary sleeps or let a test runner's timeout implement the
production deadline. Assert one immutable terminal outcome and the absence of
forbidden late effects. Run distinct orderings deliberately.

## Observation and visibility cases

| Case   | Stimulus                                                            | Required observation                                                                                                                           |
| ------ | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| OBS-01 | Focus a mounted leaf with keyboard, then blur it                    | Actual target gains/loses focus; snapshots and events agree                                                                                    |
| OBS-02 | Focus a child under a handler-bearing ancestor                      | Child is self-focused; ancestor receives descendant information, not false self-focus                                                          |
| OBS-03 | Switch native indication policy while the same target stays focused | Visibility change is observable without blur/refocus or another focus request                                                                  |
| OBS-04 | Pointer-focus an editable control and an ordinary button            | Each follows its native recommendation; no universal pointer-means-hidden rule                                                                 |
| OBS-05 | Programmatic, hover, restoration, and accessibility paths           | Cause/intent is not physical modality; visibility is an independent outcome                                                                    |
| OBS-06 | Two roots in one window; two windows in one runtime                 | Shared native focus domain is respected; no runtime-global last-input leakage                                                                  |
| OBS-07 | Deactivate/reactivate a focused window                              | Rich activity and retained focus remain distinct; preserve any required legacy Paper callbacks without treating them as logical movement       |
| OBS-08 | Visibility cannot be determined                                     | Explicit unknown value; never silently converted to hidden/pointer                                                                             |
| OBS-09 | Target replacement, tag reuse, ref callback handoff                 | No stale event updates the new mount; ref bookkeeping alone does not invent a native detach                                                    |
| OBS-10 | AppKit field-editor entry/exit and native composite control         | Public logical target maps to actual ownership; private editor identity does not escape                                                        |
| OBS-11 | Subscribe/read concurrently with native state changes               | No missed change between snapshot and subscription; revisions/order remain coherent                                                            |
| OBS-12 | Duplicate, late, or out-of-order native notifications               | Duplicates are harmless; stale state cannot regress the current snapshot                                                                       |
| OBS-13 | Provider loss, surface/window closure, host reload                  | Old session identities and observations become unusable; cleanup is idempotent                                                                 |
| OBS-14 | Missing native extension or mismatched protocol                     | Explicit capability failure, not a successful fabricated initial snapshot                                                                      |
| OBS-15 | Disable native ring drawing while using a custom renderer           | Visibility recommendation is unchanged; native/custom paint remains exclusive                                                                  |
| OBS-16 | Deliberate native keyboard traversal or required accessibility cue  | Supported visibility recommends visible; unknown is not a passed case                                                                          |
| OBS-17 | A's loss and B's gain share native sequencing; B subscribes late    | Per-receiver deduplication retains B's update and seed                                                                                         |
| OBS-18 | Unsubscribe with a callback queued                                  | Idempotent unsubscribe suppresses that callback and all future delivery                                                                        |
| OBS-19 | Attached target becomes committed/layout-ready                      | Readiness notification changes independently of focus/eligibility/activity                                                                     |
| OBS-20 | Negotiation succeeds but initial seed never arrives or arrives late | Finite bootstrap expiry emits unavailable once, releases resources, rejects late seed, and never polls; a seeded idle observer does not expire |

OBS-03 must exercise a real supported native visibility transition, not simply
call the JavaScript callback with the expected boolean. If an endpoint cannot
produce the transition, do not claim that part of native conformance passed.

## Confirmed-request cases

| Case   | Stimulus                                                                                                                                    | Required outcome/effect                                                                                                                |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-01 | Native command accepts but target does not own focus                                                                                        | Never report confirmed focus                                                                                                           |
| REQ-02 | Already-focused live target                                                                                                                 | Confirm from current native state without waiting for a nonexistent new focus event                                                    |
| REQ-03 | Mounted target is not yet attached/layout-ready                                                                                             | Respect the selected readiness mode and finite deadline; no timer-as-readiness shortcut                                                |
| REQ-04 | Target detaches/recycles while request waits or is queued                                                                                   | Reject stale work; replacement receives no late focus                                                                                  |
| REQ-05 | Request is cancelled before dispatch                                                                                                        | One cancelled result; no native focus effect                                                                                           |
| REQ-06 | Cancel and native focus race in both orders                                                                                                 | Defined native arbitration winner; cancellation is not a request to restore old focus                                                  |
| REQ-07 | Requests compete for different targets in the same focus domain                                                                             | Supersession/order rules are deterministic; old completion cannot confirm the new request                                              |
| REQ-08 | Requests run in independent native focus domains                                                                                            | No accidental process-global supersession                                                                                              |
| REQ-09 | Unrelated user/native focus arrives during a request                                                                                        | Report actual focus truth without falsely correlating the request                                                                      |
| REQ-10 | Native responder refuses or target becomes ineligible                                                                                       | Distinguish refusal/ineligibility from successful dispatch                                                                             |
| REQ-11 | Native deadline expires before mutation                                                                                                     | Timed-out/none; queued work cannot mutate later                                                                                        |
| REQ-12 | Provider loss or capability invalidation mid-request                                                                                        | Bounded explicit terminal failure; no hanging promise                                                                                  |
| REQ-13 | Unsupported extension                                                                                                                       | No native dispatch, activation, synthetic focus, or success-shaped fallback                                                            |
| REQ-14 | Focus policy/visibility changes on already-focused target                                                                                   | No blur/refocus; request cause does not overwrite physical modality                                                                    |
| REQ-15 | Native focuses target and subsequently another target wins                                                                                  | Confirmation describes its commit moment, not a promise of future focus ownership                                                      |
| REQ-16 | Surface and destination move between roots/windows                                                                                          | Old routing authority is invalid; re-resolve through current authorized ownership                                                      |
| REQ-17 | Request an inactive target or one whose effective activity is unknown                                                                       | No activation; inactive-owner or explicit unavailable support, never confirmed retained focus                                          |
| REQ-18 | Request an unsupported/unknown option or stale capability epoch                                                                             | Typed feature/reason; no dispatch or void-focus fallback                                                                               |
| REQ-19 | Accepted preference, subsequent qualifying input, then auto policy                                                                          | Per-target preference lifetime; no rewrite of physical input history                                                                   |
| REQ-20 | Clock origins differ and native admission is delayed                                                                                        | Conservatively translated deadline; no renewed timeout at any hop                                                                      |
| REQ-21 | Ready notification, then user focus/input or a newer admitted already-focused/no-movement decision; deferred request retains original token | Superseded without stealing or resampling; also reject expired, replayed, wrong-target, and closed-presentation tokens                 |
| REQ-22 | Malformed/unknown terminal payload after dispatch                                                                                           | Indeterminate/invalid-protocol; binding invalidates and no promise hangs                                                               |
| REQ-23 | Native attempt refuses or maps focus to the wrong responder                                                                                 | Refused/observed-change only if ownership/indication actually changed; unchanged refusal is refused/none, never confirmed target focus |
| REQ-24 | Commit wins before capability/owner invalidation                                                                                            | Proven historical verdict is retained; no stale snapshot updates a replacement                                                         |
| REQ-25 | After presenter-authorized handoff to a new RNW popup island, request its child                                                             | Explicit visible policy gives correct cue without copying scene modality; base request performs no island handoff                      |
| REQ-26 | Native commit, cancellation, then delayed ACK within the finite bound                                                                       | Native success wins; disposed consumer continuation cannot run                                                                         |
| REQ-27 | Native commit followed by missing ACK past the bound                                                                                        | One indeterminate result; later correlated observation does not resettle it                                                            |
| REQ-28 | Target replacement after commit but before receipt delivery                                                                                 | Old-target historical result only; replacement receives no effect or state update                                                      |

## Owned-window and restoration cases

| Case   | Stimulus                                                                      | Required outcome/effect                                                                        |
| ------ | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| WIN-01 | Owned popup becomes ready, then requests initial child focus                  | Window readiness, authorized key transfer, and actual child focus are separately established   |
| WIN-02 | Popup closes before entry focus completes, then reopens                       | Old presentation cannot focus or restore over the new generation                               |
| WIN-03 | Escape closes popup while owner remains eligible                              | Guarded restoration reaches the intended live target in the intended window                    |
| WIN-04 | Outside click focuses another React or non-React native control/window        | Dismissal cleanup does not steal focus back                                                    |
| WIN-05 | User switches applications while a restore is pending                         | No application reactivation or delayed focus stealing                                          |
| WIN-06 | Trigger is unmounted, becomes ineligible, is replaced, or moves               | Appropriate base failure with no arbitrary fallback; disabled-focusable alone remains eligible |
| WIN-07 | Nested child and parent popups close in either order                          | One restoration owner per operation; ancestor closure invalidates child authority              |
| WIN-08 | Another root or host-native/windowless control in the same window gains focus | Host-attested guard detects native-domain change, not just React subtree changes               |
| WIN-09 | Owner window is destroyed or native identity is reused                        | Old opaque authority cannot address the new window                                             |
| WIN-10 | Host denies cross-window activation                                           | Explicit unsupported/refused outcome; no generic window-manager fallback                       |
| WIN-11 | Popup dies after key transfer but before target focus                         | No false atomic success; native state is observable and there is no unconditional rollback     |
| WIN-12 | Target/presentation is in a different runtime or process                      | Reject authority outside the negotiated scope                                                  |
| WIN-13 | Outside pointer dismissal leaves the same focused object                      | No return token merely because focus identity is unchanged                                     |
| WIN-14 | Application switches away and back before restoration                         | Old token stays invalid even when current identities match again                               |
| WIN-15 | Native close already restored the exact owner target                          | Fresh native already-focused result; no extra handoff/movement                                 |
| WIN-16 | Another window/island in the foreground app becomes the input origin          | Owned entry declines rather than stealing input within the same app                            |
| WIN-17 | Host cannot observe required outside-input invalidators                       | No guarded-return token or advertised support                                                  |
| WIN-18 | New post-close typeahead/IME leaves the same focused object                   | Previously issued token is revoked; the original close gesture alone is exempt                 |

Focus requests do not qualify Tab continuation, focus trapping, accessibility
isolation, selection, or exactly-once activation. Existing component scenarios
for those behaviors remain migration gates rather than implicit package claims.

## Requirement-to-case map

The normative requirement is authoritative if a fixture expectation disagrees.
Before advertising a capability, the implementing change must link every
applicable row to actual results, not just to an authored test name.

| Requirement | Planned cases                                                          |
| ----------- | ---------------------------------------------------------------------- |
| DP-OBS-01   | OBS-01, OBS-07, OBS-08, OBS-10, OBS-14                                 |
| DP-OBS-02   | OBS-04, OBS-05, OBS-15, OBS-16                                         |
| DP-OBS-03   | OBS-03, OBS-07, OBS-15                                                 |
| DP-OBS-04   | OBS-02, OBS-06, OBS-10                                                 |
| DP-OBS-05   | OBS-10                                                                 |
| DP-OBS-06   | OBS-11, OBS-12, OBS-17                                                 |
| DP-OBS-07   | OBS-11, OBS-17, OBS-20                                                 |
| DP-OBS-08   | OBS-09, OBS-12, OBS-13, OBS-18                                         |
| DP-OBS-09   | OBS-05, REQ-09, REQ-25                                                 |
| DP-OBS-10   | OBS-08, OBS-14, OBS-19, REQ-18                                         |
| DP-REQ-01   | REQ-01, REQ-02, REQ-17, REQ-23                                         |
| DP-REQ-02   | REQ-02, REQ-14, REQ-15, REQ-19, REQ-24                                 |
| DP-REQ-03   | REQ-07, REQ-09, REQ-22                                                 |
| DP-REQ-04   | REQ-07, REQ-08                                                         |
| DP-REQ-05   | REQ-09, REQ-21                                                         |
| DP-REQ-06   | REQ-03, REQ-04, REQ-06, REQ-10, REQ-11, REQ-16, REQ-20                 |
| DP-REQ-07   | REQ-17, WIN-16                                                         |
| DP-REQ-08   | REQ-05, REQ-06, REQ-11, REQ-12, REQ-13, REQ-22, REQ-26, REQ-27, REQ-28 |
| DP-WIN-01   | WIN-02, WIN-07, WIN-09, WIN-12                                         |
| DP-WIN-02   | WIN-01, WIN-05, WIN-10, WIN-16                                         |
| DP-WIN-03   | WIN-11, REQ-27                                                         |
| DP-WIN-04   | WIN-02, WIN-07, WIN-09, WIN-17                                         |
| DP-WIN-05   | WIN-04, WIN-05, WIN-08, WIN-13, WIN-14, WIN-18                         |
| DP-WIN-06   | WIN-03, WIN-06, WIN-09, WIN-14, WIN-17                                 |
| DP-WIN-07   | WIN-03, WIN-15                                                         |
| DP-WIN-08   | WIN-07, WIN-10                                                         |

## Native endpoint matrix

Every advertised combination needs its own row in the implementation's evidence
record: macOS Paper where supported, macOS Fabric, React Native Windows Fabric,
React Native Win32 Paper/test host, and each production Office host being claimed.
Do not collapse them into one `desktop` pass.

For each applicable row exercise ordinary Views/Pressables, editable controls,
native composites, disabled/disabled-focusable controls, nested owners, multiple
roots, and multiple native windows. Physical/visual/AT qualification includes:

- Tab and reverse Tab, click/hover policy, same-target visibility transitions,
  active/inactive windows, app switching, and first-click behavior.
- macOS keyboard-navigation settings, field editor, key/main-window distinction,
  VoiceOver focus versus keyboard focus, and module/bridging-header build modes.
- Windows/Win32 native focus state, shared-window islands, high contrast,
  Narrator, and host-native popup/owner tab stops.
- Native/custom ring exclusivity, geometry, clipping, appearance, scale/DPI, and
  correct behavior when visual indication is requested but styling is defective.

Respect permission gates and unrelated interactive sessions. A skipped physical
lane, disconnected input desktop, or unavailable assistive technology is
**skipped/not run**, never passed.

## Evidence record and acceptance

For every case, record requirement/case ID, contract protocol version, exact
source revisions and package versions, renderer, host/provider, fixture/runner
revision, OS/settings, input lane, command, native assertion, artifact locator,
date, and result. Use **passed, failed, skipped, not run, or unsupported**.
Record capability availability separately from readiness and test outcome.

Keep detailed run evidence with the implementing change or tracking issue.
Package docs describe durable behavior and link the latest evidence; they
should not become an append-only build log. A capability is releasable only when
its required non-skipped cases and native evidence exist for the endpoint
advertising it.
