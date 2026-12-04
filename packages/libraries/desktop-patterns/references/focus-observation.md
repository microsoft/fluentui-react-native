---
id: desktop-patterns.focus-observation
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Focus observation and visibility

## Semantic boundary

**Focus visibility is portable; the policy that produces it is platform-native.**
Windows focus reasons, AppKit first-responder/ring rules, keyboard-navigation
preferences, editable controls, and explicit focus requests need not use the
same heuristic. A component should receive the resulting recommendation rather
than reconstruct it from pointer/key capture.

The recommendation is whether the target's current focus tenure calls for
focus indication, **apart from effective window activity**. It is not proof
that pixels were drawn, a promise about ring geometry, or an alias for window
activity. An inactive window can retain a focus-visible target while no active
ring is presented. A backend unable to separate these facts reports unknown
rather than equating inactivity with hidden indication.
Disabling native ring drawing to use a custom renderer must not turn the
recommendation off. This describes a focus cue, not the caret, selection, or
assistive-technology cursor.

| Concept             | Meaning                                                                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Target focus        | The live logical control owns native keyboard focus/responder state, including retained focus in an inactive window where the platform supports it |
| Focus-within        | Self or a native descendant in the input boundary is focused; descendant focus is not ancestor self-focus                                          |
| Focus visibility    | Native recommendation to indicate the target's focus tenure, independent of active-window rendering                                                |
| Window activity     | The target's own native window/input island effectively receives keys; not domain/family activity or process-wide AppState                         |
| Input modality      | Physical input history scoped by the native owner; optional policy input, not portable visibility                                                  |
| Request intent      | Why an owner requested focus; it must not rewrite physical input history                                                                           |
| Accessibility focus | Assistive-technology navigation state, separate from keyboard focus                                                                                |

## Proposed logical types

These are platform-neutral type shapes, not a codegen schema or an installed
API. Identity tokens are minted and validated by the native endpoint, not
reconstructed from tags or OS handles.

```ts
declare const focusToken: unique symbol;
type FocusToken<Kind extends string> = string & {
  readonly [focusToken]: Kind;
};

type FocusSessionId = FocusToken<'session'>;
type FocusSurfaceId = FocusToken<'surface'>;
type FocusWindowId = FocusToken<'window'>;
type FocusDomainId = FocusToken<'domain'>;
type FocusTargetId = FocusToken<'target'>;
type FocusRequestId = FocusToken<'request'>;
type FocusIntentToken = FocusToken<'intent-authority'>;

interface FocusTarget {
  readonly session: FocusSessionId;
  readonly surface: FocusSurfaceId;
  readonly window: FocusWindowId;
  readonly domain: FocusDomainId;
  readonly target: FocusTargetId;
}

type FocusVisibility = 'visible' | 'hidden' | 'unknown';
type FocusChangeSource = 'keyboard' | 'pointer' | 'programmatic' | 'accessibility' | 'system' | 'unknown';

interface FocusSnapshot {
  readonly target: FocusTarget;
  readonly revision: number;
  readonly focused: boolean;
  readonly focusWithin: boolean | 'unknown';
  readonly visibility: FocusVisibility;
  readonly windowActive: boolean | 'unknown';
  readonly readiness: 'pending' | 'ready' | 'unknown';
}

interface FocusStateEvent {
  readonly snapshot: FocusSnapshot;
  readonly changed: readonly ('focus' | 'focus-within' | 'visibility' | 'window-activity' | 'readiness')[];
  readonly source: FocusChangeSource;
  readonly subject?: FocusTarget;
  readonly transition?: 'gained' | 'lost';
  readonly relatedTarget?: FocusTarget;
  readonly requestId?: FocusRequestId;
}

type FocusUnavailableReason =
  | 'unsupported'
  | 'capability-unknown'
  | 'temporarily-unavailable'
  | 'protocol-mismatch'
  | 'stale-authority'
  | 'not-mounted'
  | 'detached'
  | 'provider-lost'
  | 'transport-lost'
  | 'negotiation-timeout'
  | 'invalid-protocol';

type FocusObservationState =
  | { readonly status: 'pending' }
  | { readonly status: 'observed'; readonly snapshot: FocusSnapshot }
  | {
      readonly status: 'unavailable';
      readonly reason: FocusUnavailableReason;
    };

type FocusObservationEvent =
  | { readonly kind: 'initial'; readonly snapshot: FocusSnapshot }
  | ({ readonly kind: 'change' } & FocusStateEvent)
  | {
      readonly kind: 'unavailable';
      readonly reason: FocusUnavailableReason;
    };

interface FocusBinding {
  readonly target: FocusTarget;
  getSnapshot(): FocusObservationState;
  subscribe(listener: (event: FocusObservationEvent) => void): () => void;
}
```

`FocusTarget` denotes one native mount in one owner configuration. A new mount,
host reload, or move to a different surface/window requires a new identity.
Numbers/tags can be used inside a renderer but are not the public authority.
The same native instance surviving a React callback-ref handoff retains its
identity. A structurally similar new instance never inherits an old token.
A native view moving windows can keep its public ref, but gets a new
owner-bound token. Emit unavailable/stale-authority for the old binding and
allow rebinding the same instance; do not require a fake React unmount.
A session binds the native provider, authorized JavaScript runtime, and protocol
lifetime. Shared Office feature/runtime arrangements do not grant another
runtime access to its identities.

A focus domain is the native arbitration boundary, not a React root. Roots in
one native window must share the relevant arbitration/observation authority;
embedded islands may require a host coordinator. A host must not invent
independence merely because roots have different surface IDs.
`windowActive` means this target's own native window/input island actually
routes keyboard input, including application activity. An active owner family
does not make the retained parent or every island active while a popup receives
keys.

The adapter exposes a bound observation, not an arbitrary global target lookup.
Before a native seed, `getSnapshot()` is pending, never a successful unfocused
snapshot. A subscriber receives one initial native-backed snapshot followed by
changes, or an unavailable terminal event if binding fails. A late subscriber
receives the current seed and subsequent ordered changes without a gap.
`getSnapshot()` returns an immutable cached object, stable until its state
changes. Unsubscribe is idempotent and suppresses future callbacks, including
callbacks already queued for that subscription.

`snapshot.target` is the observed receiver. `subject` identifies the actual
mapped control responsible for a focus/blur transition, where known and
authorized; `transition` describes its gain/loss, not ancestor self-focus.
For a direct visibility update the subject can be the receiver. `source`
describes this update's native provenance, not a remembered cause that changes
meaning midway through a focus tenure.
Movement-only fields (`transition` and `relatedTarget`) are omitted on pure
visibility/activity/readiness updates. `requestId` can still identify a
native-correlated same-target visibility update; it is not limited to movement.

## Observation requirements

- **DP-OBS-01:** Report the actual logical target, current mount/owner identity,
  retained target focus, visibility recommendation, and relevant window activity.
  When visibility or activity cannot be determined, use `unknown`; missing
  capability is not a successful fabricated snapshot.
- **DP-OBS-02:** A nonfocused target has `visibility: 'hidden'`. A focused target
  may have any visibility value. No universal keyboard-visible/pointer-hidden
  truth table is imposed. Editable controls can remain focus-visible following
  pointer input.
  The accessibility floor for supported visibility is that deliberate native
  keyboard traversal to an eligible target, and indication required by OS/user
  accessibility policy, recommend visible. This is a minimum outcome, not a
  mandatory modality classifier. Unknown remains honest but does not pass the
  corresponding native qualification case.
- **DP-OBS-03:** Emit a state event when visibility changes on an already-focused
  target. Do not require focus movement, synthetic blur/refocus, or another
  imperative request. Report window-activity changes independently, even when
  the target remains focused and visibility does not change.
  Custom active-ring rendering ordinarily requires focused, visible, and active
  facts together; inactive/de-emphasized presentation remains a separate style
  decision. Unknown facts use a documented fallback, not an asserted native fact.
- **DP-OBS-04:** Preserve self-focus versus descendant focus. For legacy bubbling
  events, the rich payload still identifies the actual target; the handler's
  currentTarget is not a substitute. An ancestor derives focus-within through
  native containment/scope observation, not by relabeling itself focused.
  `focusWithin` includes self and native descendants in that input boundary;
  known self-focus implies known focus-within. Moving between children leaves
  focus-within true. A React portal to another window does not grant its trigger
  native focus-within. With self=false, unobservable descendants mean unknown;
  self=true still proves focus-within even without descendant observation.
- **DP-OBS-05:** Map native composite/editor ownership to its public logical
  control. A shared AppKit field editor must not become a permanent standalone
  React target or cause the public TextInput to appear unfocused.
- **DP-OBS-06:** Serialize state changes at the native authority. Revisions are
  strictly increasing per observed target lifetime, need not be contiguous,
  and cannot be compared across targets or sessions. An event's
  snapshot is the post-change state. Combine simultaneous facets of one target
  update rather than publish contradictory intermediate snapshots, but never
  erase genuine focus movements, request correlation, or terminal outcomes.
- **DP-OBS-07:** Initial snapshot delivery and subscription form a gap-free
  handshake. Changes racing attachment are included in the initial snapshot or
  delivered after it in order. A JavaScript cached snapshot is the last observed
  state, not a fresh synchronous native query.
  After successful negotiation, each binding has a finite advertised bootstrap
  budget beginning at attachment. If no valid seed arrives within that budget,
  terminate unavailable/negotiation-timeout once, release native resources, and
  reject delayed seeds. This bounds initial seeding, not an already-seeded idle
  observer; there is no periodic inactivity timeout.
- **DP-OBS-08:** Reject duplicate/stale revisions and wrong-session/mount events.
  Deduplication is keyed by session, observed target, and revision, never by a
  shared domain cursor that could discard B's gain after A's loss. A new
  subscription must seed B even if another target already has a newer revision.
  Detach, provider loss, or owner destruction terminates observation with an
  explicit unavailable state. Observers release native resources idempotently.
- **DP-OBS-09:** `source` is native-known provenance, with `unknown` when not
  known. Never infer it merely from a pending request, call a hover move a
  pointer press, or describe VoiceOver navigation as keyboard focus. A request
  ID is present only when the native arbiter can correlate that specific effect.
- **DP-OBS-10:** Observation, focus-within, visibility, and activity support are
  independently negotiated. A backend can report truthful focus with unknown
  optional values; it cannot advertise visibility conformance while always
  guessing from keys.
  Optional readiness observation reports whether this already-mounted target
  is attached and committed enough to attempt focus, not whether it is eligible
  or active. Snapshot readiness pending is a known native fact; observation
  status pending means no native snapshot has been seeded yet.

Unavailable is terminal for that binding. Do not poll or automatically rebind
after temporary unavailability. Renegotiation requires a new mount/session or
an explicit provider availability notification; the latter is future work,
not an implied notification API in this proposal.

## Event integration

Prefer additive data on existing native focus/blur events plus a state-change
notification that can express visibility/activity changes without movement.
Platforms can initially expose an opt-in subscription adapter. The logical
payload above is common; event registration, view refs, and wire schemas are
platform-owned.

Focus/blur handlers keep their legacy invocation semantics. Enriching them must
not add duplicate activation or change Pressability's event ownership.
`changed` identifies all state facets changed in the transaction. An initial
snapshot is explicitly initial, not a fake focus transition.

The rich stream preserves actual movement order where one native authority
observes it. It does not impose a new ordering on existing React Native
bubbling/dispatch or invent a total order across unrelated roots/windows.
macOS Paper's legacy activity-related blur/focus can remain; if the logical
responder is retained, normalize those notifications to rich activity updates,
not new focus movement or request confirmation.

Related target identity is supplied only when known, live,
and in the authorized endpoint scope. Its absence means unavailable/unknown,
not proof that focus left the application. No cross-window total ordering is
promised unless the host supplies a common authority.

## Consuming visibility

A consumer uses native visibility for the ordinary automatic path. An explicit
component policy, such as a persistent indicator while focused, remains a
consumer decision and must not rewrite the native recommendation or change
focus. Native and custom rings must not both draw the same indication.

If visibility is unknown, the consumer chooses and documents an accessible
fallback, for example indicating any focused target. That fallback must remain
distinguishable from native state and must not mutate it to `visible` or
`hidden`. During FURN migration, capability-gated legacy inference can remain
an explicitly labeled fallback rather than silently claiming new conformance.

Avoid subscribing every control to global modality. Subscribe to the relevant
target/scope changes; keep subscriptions independent of theme boundaries.
Physical input tracking may remain useful elsewhere, but native visibility
must work without a mandatory Fluent ThemeProvider.

## Why not just add a focus reason?

A keyboard/pointer/programmatic reason describes a cause, not the current
recommendation. It misses editable-control rules, user preferences, restored
focus, same-target policy changes, and inactive-window behavior. A portable
visibility value plus independent native provenance provides the useful
component contract without imposing Windows focus vocabulary on AppKit.
