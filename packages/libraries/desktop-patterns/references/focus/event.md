---
id: desktop-patterns.desktop-focus-event
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns/src/focus/event.ts
  - packages/libraries/desktop-patterns/src/focus/types.ts
---

# DesktopFocusEvent

**Public TypeScript contract; proposed native behavior.** The
[event and type guard](../../src/focus/event.ts) use the
shared [DesktopFocusState](../../src/focus/types.ts).
The event extends React Native's `FocusEvent`: existing `target`,
`currentTarget`, and `nativeEvent.target` keep their RN meanings. The platform
adds one field, `nativeEvent.desktopFocus`. This is a snapshot for the **logical
event target**, not the ancestor handling a bubbled event. It is not a native
handle or authority to request focus.

## What goes into a ring decision

- **Self-focus:** Does the control own keyboard focus? A composite text control
  reports the public control, not its private field editor. A focused descendant
  or a screen reader's navigation cursor does not confer self-focus.
- **Visibility:** Does native policy recommend a cue for this focus tenure?
  Keyboard traversal and required accessibility cues recommend visible. A
  pointer-focused editor may also need a cue. Unknown means the host cannot
  determine the recommendation; it does not mean hidden. A target that lost
  focus has hidden visibility. Disabling native ring _painting_ for a custom
  ring must not change the recommendation.
- **Keyboard routing (`windowActive`):** Are keys routed to the target's
  window or input island (an embedded region with independent keyboard
  routing)? Report `'unknown'` when the host cannot determine this. On macOS
  use the target's `NSWindow.isKeyWindow`, not app foreground state. A non-key
  window can retain its first responder and visibility recommendation without
  drawing an active indicator. On Windows, identify the child window or island
  receiving keys; activation of a shared top-level window is insufficient.

The payload keeps `windowActive` distinct from `focused`: the former describes
the keyboard route, the latter local ownership. `FocusVisibility` names the
type of `visibility`, not a second field or the `focusVisible` request option.

There is deliberately no required keyboard/pointer reason, focus-within bit,
request ID or related-window handle. None is needed to paint this cue.

For consuming the payload and rendering a cue, see the
[focus user guide](../../src/focus/README.md#read-focus-state-and-render-a-cue).

## Platform delivery and validation

Enrich existing focus and blur events without adding calls to legacy handlers
or changing their order. Deliver the **post-change** state, including retained
self-focus on a legacy key-window blur. For components that opt in, also
provide a direct, non-bubbling callback (proposed `onDesktopFocusChange`, not
a stock `View` prop). Both its seed and later updates are `DesktopFocusEvent`
values: `target` is the logical view and `nativeEvent.desktopFocus` holds
the state. Deliver updates when visibility or activity changes **without
focus movement**. Do not synthesize blur/refocus. Keep updates ordered for
the current mount, and stop delivery on detach. Map the native responder
to the public control before dispatch.

The first state callback seeds the current state; do not synthesize a legacy
focus transition. A state change racing attachment must be reflected in the
seed or delivered afterward. Late notifications from a previous mount must
not affect a replacement. Native policy is authoritative for keyboard traversal,
programmatic focus and required accessibility cues. If activation changes
without moving the responder, keep the retained `focused` state and deliver
the new `windowActive` value.

The helper validates only this event's additive fields. It neither tests for
the state callback nor establishes native qualification. Without native support,
keep the legacy path; don't cast stock events or augment RN's global declarations.
For platform acceptance, exercise keyboard traversal, pointer focus on an
editor, a bubbled child event, same-target cue changes, inactive/active retained
focus and exclusive native/custom drawing. See the
[view event conformance cases](conformance.md#view-event-and-visibility-cases).
