---
id: desktop-patterns.remaining-work
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Implementation sequence

These are proposed contracts, not native support. Each implementing change
must name its platform owner and target revision.

## 1. Deliver the native view event

Implement [DesktopFocusEvent](focus/event.md) with same-target cue and
activity updates. Review real View, Pressable, TextInput and composite
editor behavior. Native/custom rings must agree on cue policy without both
painting the ring. Qualify Paper and Fabric separately on macOS, RNW Fabric,
and each claimed Win32 host; an unsupported host keeps the legacy path.
Advertise support only after both parts of the event contract work; see the
[flag contract](focus/flags.md).

## 2. Prototype `requestFocus()` on `View` and `TextInput`

Prototype the [request contract](focus/request.md) on AppKit and RNW
Fabric. Keep `focus(): void` unchanged. The renderer must verify native
focus ownership, correlate replies, preserve commit-time results across
detach, and prove that cancellation and deadlines fence uncommitted work.
Verify the cue and scroll options on a mounted ordinary `View` and an
editable `TextInput` in scrollable content. Assess Win32 only with an
authorized host implementation; do not simulate receipts from focus
events. Advertise `View` and `TextInput` request support independently.
Use the [planned cases](focus/conformance.md) to record the exact
renderer build and evidence. A deterministic race fixture is useful before
the native run but does not replace it.

The [macOS walkthrough](focus/platform-implementation.md#evidence-status)
does not close the receipt race observed during review. Fix and retest it
in the renderer: if native reported `not-ready` and the ref detached before
JS delivery, preserve `not-ready` rather than relabeling it `not-mounted`.

## 3. Migrate demonstrated FURN consumers

Pilot the native cue in one control and confirmed requests in TabList. Keep
legacy inference for unsupported endpoints and preserve component
navigation, selection, and disabled-focusable policy.

| Existing mechanism                                                                | Replacement gate                                                   |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Per-control pointer/press inference in `useFocusVisible`                          | Reliable native view payload including same-target cue updates     |
| Root input capture as the custom-ring truth source                                | Target visibility available; keep modality for its other consumers |
| `createFocusTarget` inferring confirmation from a pending request and focus event | Native receipt for the exact mounted element                       |
| Clearing ordinary View focus from `TextInputState`                                | Platform fixes bookkeeping and passes detach/ScrollView regression |
| Generation cleanup relabeling a native operation after its target changed         | Preserve the historical verdict; drop stale consumer continuations |

Qualify editable controls, actual selection/focus order, activation count and
legacy compatibility before broadening adoption.

## Later contract families

Keyboard defaults, native traversal scopes, anchored presentation,
accessibility relationships/actions and surface metrics need separate
behavioral contracts. They are not effects of a successful view focus request.
