---
id: desktop-patterns.remaining-work
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Implementation sequence

This is the proposed rollout, not a record of delivered native support. There
is no new tracking issue or upstream API approval yet. Each slice must name its
implementing owner and target revision before work starts.

## 1. Ratify the minimum observation contract

**Outcome:** platform owners agree on focus visibility, target identity, native
state/event semantics, and unsupported behavior in
[focus observation](focus-observation.md).

Review against real View, Pressable, TextInput, and a native composite/editor
on each endpoint. Check both readings of modality: Windows-native focus reasons
are not a universal model, and a runtime-wide last-input variable is not valid
for multiple windows.

**Completion:** reviewed type/payload spelling, event ordering, per-capability
availability, and conformance cases. Mark the review status explicitly; two
model reviews are design scrutiny, not platform-maintainer approval.
Specify a future provider availability notification before permitting recovery
of a terminal temporarily-unavailable binding without a new mount/session.
The initial contract does not poll.

## 2. Create the types and conformance workspace

**Outcome:** the proposed package can be built, packed, and consumed without
installing any React Native fork.

- Add the minimal manifest, explicit `/focus` type exports, project references,
  declared build/lint/test/format scripts, license, and changeset.
- Register package-owned guidance and validate actual packed Markdown/type
  contents. Do not publish session artifacts, generated caches, or a fake
  production focus backend.
- Add compile-time positive and negative cases for discriminated state/events,
  opaque identities, terminal results, and additive compatibility.
- Implement a deterministic reference model and portable scenario inputs.
  Model tests cover races and invalid transitions, not native focus claims.
- Keep any runner-specific adapter outside the production entry point.
  Introduce a public testing subpath only after two endpoints demonstrate a
  common runner-neutral protocol.

**Completion:** owning workspace scripts, root instruction/package checks,
pack inventory, and final clean-cache CI aggregate pass. A package version alone
still advertises no native implementation.

## 3. Implement native observation and visibility

**Outcome:** a focused component can render native-recommended focus indication
without collecting pointer/key events itself. Visibility changes on an already
focused target are observable without blur/refocus.

Implement separately in React Native macOS, React Native Windows, and React
Native Win32/its authorized native host. Prototype in an opt-in adapter only
where direct platform work needs an experimental bridge. Keep the logical
contract common; do not make a single transport/codegen schema a prerequisite.

**Completion:** observation conformance and real target/visibility evidence for
each advertised renderer/host. Record macOS Paper and Fabric separately.
An unsupported native binary reports unavailable support rather than an empty
successful state. Windows/Office runs require a Windows owner and real endpoint;
a macOS source review cannot qualify them.

## 4. Add confirmed asynchronous requests

**Outcome:** requesters can distinguish actual focus from command dispatch,
refusal, stale targets, readiness, cancellation, and deadlines using
[focus requests](focus-requests.md).

Add native request correlation and commit/readiness integration before changing
FURN hooks. Preserve legacy `focus(): void`; do not retrofit promises onto
unmodified ref implementations or confirm requests from uncorrelated events.

**Completion:** native request cases pass, including already-focused targets,
delayed mount/layout, actual editor ownership, detach/recycle, refusal,
supersession, and cancellation races. A sleeping JavaScript timer is never the
readiness protocol.
Before advertising intent guards, implement the authorized native
input/presenter token issuer, finite expiry, target/presentation binding,
single admission, and arbitration-epoch revocation even for newer no-movement
focus decisions. A JavaScript token factory is not a substitute.

## 5. Add guarded owned-window operations

**Outcome:** popup entry and restoration can cross authorized native windows
without treating React ancestry as native ownership or stealing activation.

Implement [cross-window focus](cross-window-focus.md) only after the same-window
request and observation capabilities are reliable. Hosts can ship the earlier
slices while declining this extension.
Prototype guarded return first, retaining entry handoff in the existing native
presenter; standardize broader transfer orchestration only after that evidence.

**Completion:** current owner/presentation lifetimes, intervening user focus,
outside-click destinations, app deactivation, nested closure, and reused
windows/targets are covered by native evidence. Office application results are
independent of a REX test host or Apple bridging-header compilation.

## 6. Migrate demonstrated FURN consumers

Use one focused control and one popup family as pilots. Leave component-specific
selection, navigation, disabled-focusable policy, ring styling, and dismissal
ownership where they are.

| Existing mechanism                                                        | Replacement gate                                                                                                                            |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Per-control pointer/press inference in `useFocusVisible`                  | Reliable native visibility snapshot and same-target change event                                                                            |
| Root input capture as the custom-ring truth source                        | Target visibility available; preserve root modality for other consumers                                                                     |
| `createFocusTarget` inferring intent from its pending request             | Native request correlation and authoritative observations                                                                                   |
| Clearing ordinary View focus from `TextInputState`                        | Platform fixes general-focus bookkeeping and passes detach/ScrollView regression                                                            |
| Popup mount/layout retries or timers for focus                            | Native readiness and correlated request completion for that endpoint                                                                        |
| Win32 close-and-return or limited focus commands                          | Host implements the specific owned-window/restore contract with native evidence                                                             |
| Generation cleanup relabeling a native operation after its target changed | Preserve the historical native verdict/effect; discard stale consumer continuations without applying the snapshot to a replacement          |
| Different Menu/Dropdown hover intent paths                                | Review hover versus traversal cue policy per owner; never relabel hover as keyboard history or silently suppress native-required indication |
| Restore based only on dismissal strings or a JavaScript focused snapshot  | Native closure token plus native outside-focus/input invalidation                                                                           |
| Making an owned window key before target focus can refuse                 | Report independent window/child effects; no assumed atomic success or automatic rollback                                                    |

Keep old paths explicitly capability-gated until their replacement qualifies.
Do not delete all workarounds merely because the package or one renderer ships.
Qualify editable controls, nested focus owners, native/custom rings, actual
selection-before-focus, and activation count before broadening adoption.

## Later contract families

Reconsider keyboard default ownership, native traversal scopes, anchored
presentation, accessibility relationships/actions, and surface metrics after
the focus slices provide evidence. Each needs its own contract and capability.
Do not infer Tab continuation, modal isolation, or active-descendant support
from successful focus requests.
