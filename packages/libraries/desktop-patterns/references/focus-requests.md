---
id: desktop-patterns.focus-requests
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Confirmed focus requests

Read [focus observation](focus-observation.md) first. This is an additive
extension; legacy `ref.focus(): void` remains unchanged.

## Proposed logical API

```ts
type FocusVisibilityPreference = 'auto' | 'visible';

interface FocusRequestOptions {
  readonly visibility: FocusVisibilityPreference;
  readonly readiness: 'immediate' | 'when-ready';
  readonly timeoutMs: number;
  readonly intentToken?: FocusIntentToken;
}

type FocusAdmissionFailureReason =
  | 'unsupported'
  | 'capability-unknown'
  | 'temporarily-unavailable'
  | 'protocol-mismatch'
  | 'stale-authority'
  | 'negotiation-timeout'
  | 'invalid-protocol';

type FocusRequestOutcome =
  | {
      readonly status: 'focused';
      readonly requestId: FocusRequestId;
      readonly snapshot: FocusSnapshot;
      readonly effect: 'observed-change';
    }
  | {
      readonly status: 'already-focused';
      readonly requestId: FocusRequestId;
      readonly snapshot: FocusSnapshot;
      readonly effect: 'none' | 'observed-change';
    }
  | {
      readonly status:
        | 'not-mounted'
        | 'stale-target'
        | 'not-ready'
        | 'not-focusable'
        | 'inactive-owner'
        | 'refused'
        | 'cancelled'
        | 'superseded'
        | 'timed-out';
      readonly requestId: FocusRequestId;
      readonly effect: 'none' | 'observed-change';
    }
  | {
      readonly status: 'unsupported';
      readonly requestId: FocusRequestId;
      readonly reason: FocusAdmissionFailureReason;
      readonly feature: FocusCapabilityName;
      readonly effect: 'none';
    }
  | {
      readonly status: 'indeterminate';
      readonly requestId: FocusRequestId;
      readonly reason: 'transport-lost' | 'provider-lost' | 'acknowledgment-timeout' | 'invalid-protocol';
      readonly effect: 'indeterminate';
    };

interface FocusRequest {
  readonly id: FocusRequestId;
  readonly result: Promise<FocusRequestOutcome>;
  cancel(): void;
}

interface FocusRequestBinding extends FocusBinding {
  readonly capabilities: FocusCapabilities;
  requestFocus(options: FocusRequestOptions): FocusRequest;
}
```

Identity and snapshot types come from
[focus observation](focus-observation.md). This logical binding is injected by
an authorized platform adapter; it is not a singleton exported by this
types-only package. The adapter binds a live host ref to a native-validated
`FocusTarget`. A JavaScript structural match cannot grant native authority.
The method operates only on that binding's target, not on caller-supplied tags
or an arbitrary target token.

All options are explicit in the initial contract. `timeoutMs` is a finite
positive integer; invalid arguments fail synchronously before dispatch. The
platform declares its accepted maximum and validates the bound. There is no
infinite pending request or arbitrary retry loop.
`unsupported` is exclusively a pre-dispatch admission/negotiation result with
proof that no command crossed the native boundary. Provider/transport loss or
an unknown verdict after dispatch is indeterminate, never unsupported/none.

## Request semantics

- **DP-REQ-01:** A request is intent, not focus. Successful dispatch, a non-null
  React ref, a native API's acceptance, and a cached focused snapshot are not
  success. The native arbiter confirms actual logical ownership at a defined
  commit point and returns that point's snapshot. Successful requests require
  effective native input activity, not merely an inactive window's retained
  responder; an unknown activity state cannot establish this guarantee.
  The snapshot names the exact requested mount, has focused=true and
  windowActive=true, and is a native commit-time receipt.
- **DP-REQ-02:** `focused` means this operation established focus.
  `already-focused` requires a fresh native ownership check for this exact live
  target. Neither requires manufacturing a new focus event; both describe a
  moment, not a guarantee that focus remains there after the result is delivered.
  `effect` describes known focus/indication mutation, not just target movement:
  an already-focused request can change visibility. A refused attempt can move
  to the wrong native responder; report `observed-change`, not effect-free failure.
- **DP-REQ-03:** Match completion to request ID, session, target mount, and
  current native domain. An unrelated focus event cannot fulfill a pending
  request merely because it arrived next. Observations still report unrelated
  user/native focus truth independently.
- **DP-REQ-04:** Requests in the same native arbitration domain have one owner.
  A newer admitted request supersedes older uncommitted programmatic work.
  Different React roots sharing that domain do not get independent races;
  independent domains do not cancel each other's work.
- **DP-REQ-05:** An intervening user/native focus decision invalidates a waiting
  request's right to move focus, unless that change is the correlated native
  transition needed by the operation. Settle superseded rather than stealing
  focus when readiness arrives.
  Deferred callers must also preserve the original native intent authority
  across the gap before admission, as described below.
- **DP-REQ-06:** Revalidate the exact live target, eligibility, owner activity,
  readiness, operation validity, and deadline immediately before native mutation.
  Unmount/recycle, owner loss, loss of eligibility, cancellation, and
  supersession invalidate queued effects.
  Disabled state alone is not ineligibility: an intentionally disabled-focusable
  native control can still be eligible under its component contract.
- **DP-REQ-07:** Default requests are same-window and preserve activation. They
  may not make an inactive application/window active or address an arbitrary
  native window. Use the separately negotiated
  [owned-window extension](cross-window-focus.md) when needed.
- **DP-REQ-08:** Each admitted request settles exactly once with an immutable
  terminal result. Duplicate/late callbacks cannot change it, reissue focus, or
  satisfy another request. A valid operational failure resolves as an outcome;
  programmer errors are not disguised as native refusals.

## Readiness and eligibility

`immediate` checks the current native state once. A live but unready target
returns `not-ready`; a detached target returns `not-mounted` or `stale-target`
as appropriate. `when-ready` waits only for that already-bound mount's relevant
native attachment/commit/layout/window readiness within the finite deadline.
It does not wait for an arbitrary future React element with the same key/tag.
The first request slice supports `immediate`; native `when-ready` is an optional
later extension, not a requirement for shipping it. Native waiting
must not wait for a disabled target to become eligible or another window/island
to acquire input. A consumer's readiness subscription followed by one rechecked
immediate request is not an implementation of native waiting.

For a deferred sequence such as "ready event, then request," a native-issued
`intentToken` binds the originating interaction/presentation, domain, and
native arbitration epoch, plus one exact destination target and any originating
presentation generation. The authorized native input dispatcher or presenter
issues it while handling the originating interaction/presentation, before an
asynchronous JavaScript gap; issuance is fallible. Reuse that token at admission;
never resample a current revision or mint a newer token to prolong old intent.
It has a finite native expiry and permits only one admitted use, consumed
atomically at native admission even if that request later fails or is cancelled.
Intervening native focus/input, a newer admitted focus decision even if its
target was already focused and nothing moved, expiry, or originating
presentation closure invalidates it. A rejected stale/replayed token settles
superseded without mutation. Target/session/owner replacement also invalidates
its authority; observing the same focused object again never renews it.

The platform owns fallible token issuance; it is not constructed from a
JavaScript number or the observation's per-target revision. The separately
negotiated intent-guard capability validates it on the UI executor. Without it,
a consumer cannot advertise guarded readiness-then-request behavior; retain the
existing fallback instead of inventing a timer/retry. Direct immediate requests
without a token intentionally begin a new intent at native admission.

Native readiness is not the same as a callback ref becoming non-null.
Eligibility changes must be committed before focus; native state is the final
authority. A rejected responder transition is `refused`, not `not-ready` and
not an invitation to retry forever. There is no implicit scrolling, navigation
to another target, or fallback to the first focusable descendant.

## Visibility preference is not modality

`auto` asks the platform's ordinary policy. `visible` requests focus indication
without rewriting physical input history. Both describe indication apart from
activity, not an instruction to draw pixels or activate a window.

Explicit preferences are separately negotiated capabilities. A backend must
not silently ignore a supported preference. User/accessibility policy can
require more indication; the returned snapshot is authoritative and can differ
from a preference where that native policy takes precedence. Document the
precedence in the endpoint implementation.

An accepted preference lasts only for that target's current focus tenure.
A newer accepted preference, qualifying native physical input, focus loss,
detach, or owner invalidation ends/replaces it according to native policy.
`auto` restores normal policy; an uncommitted failed/cancelled request leaves
no sticky preference.

There is deliberately no initial `hidden` preference: forcing indication off
can defeat accessibility settings and is not needed to establish portable
visibility. A component can own a reviewed decorative/hover policy without
claiming a native focus-state change. Revisit explicit suppression only with
platform-owner agreement and conformance cases.
Likewise, defer an explicit `preserve` option until prototypes define its live
source, absent-source behavior, and transfer semantics. Native automatic
restoration can retain its own policy without a portable source-sampling API.

Already-focused visibility changes must use the native visibility policy path,
not blur/refocus. If an endpoint supports observation but cannot apply a
requested preference, its operation returns unsupported for that option.

## Cancellation, deadlines, and uncertain completion

Cancellation is a request to stop uncommitted work, not rollback.
`cancel()` is idempotent and can race a native focus commit:

1. If native invalidation wins, settle `cancelled`; the operation performs no
   later focus mutation.
2. If native focus commit wins, settle with its success result. Later
   cancellation cannot relabel it cancelled or restore the previous target.
3. If transport/provider loss hides which won, settle `indeterminate`.
   Do not claim effect-free cancellation, refusal, or timeout.

`cancel()` does not promise immediate local settlement after dispatch. The
new operation is deliberately different from a legacy mutable-status helper.
Consumer cleanup cancels and drops its continuation authority immediately;
before acting on any later success it must still check its own owner/mount or
presentation generation. A closed popup must not run `onFocusHeld` merely
because a historically successful request's acknowledgment arrived late.
The finite native/acknowledgment bounds below end the wait without rewriting
the native verdict.

The same native arbitration rule applies to deadlines. A native deadline is
checked before queued work can mutate focus; a JavaScript `Promise.race` is not
cancellation. Define the deadline clock/budget transfer in the platform adapter
so queueing cannot silently restart the budget. A timeout result requires
authority to invalidate any uncommitted operation. If that cannot be confirmed
after a lost connection, the honest result is indeterminate.

Native commit and result production must be serialized: a lost acknowledgment
after a successful native mutation cannot be reported as a known effect-free
failure. `indeterminate` means a native effect might already have occurred;
consumers must observe current state and may not automatically retry focus.
Any session/provider replacement invalidates old tokens and work.
Validity is decided at native commit, not acknowledgment delivery: a proven
success for an old mount remains a historical success after replacement.
Never apply its snapshot to the replacement or rewrite it to cancelled/stale.

Known cancellation/timeout stops further uncommitted work; it does not erase
earlier observed effects. `effect: 'none'` requires native proof of no mutation
or proof the operation was never dispatched. If a local watchdog cannot learn
the native verdict after handoff, it must resolve indeterminate rather than
mislabel the operation effect-free.

An adapter must own finite liveness handling even when the bridge or provider
disappears. This is distinct from the user-supplied native operation deadline.
It may resolve indeterminate on confirmed connection loss, but cannot provide
an exact wall-clock callback guarantee while the JavaScript runtime is paused.

## Capability negotiation

The same handshake serves observation-only implementations; request fields are
empty/null when requests are unsupported. These logical types are not a
mandatory wire format:

```ts
type FocusCapabilityName =
  | 'observation'
  | 'focus-within'
  | 'visibility'
  | 'activity'
  | 'readiness'
  | 'confirmed-request'
  | 'intent-guard'
  | 'native-readiness-wait'
  | 'visibility-preference'
  | 'owned-transfer'
  | 'guarded-return';

type FocusCapability =
  { readonly status: 'supported'; readonly version: 1 } | { readonly status: 'unsupported' | 'unknown' | 'unavailable' };

interface FocusCapabilities {
  readonly protocol: 1;
  readonly session: FocusSessionId;
  readonly epoch: number;
  readonly features: Readonly<Record<FocusCapabilityName, FocusCapability>>;
  readonly visibilityPreferences: readonly FocusVisibilityPreference[];
  readonly readinessModes: readonly ('immediate' | 'when-ready')[];
  readonly observationLimits: {
    readonly maxBootstrapMs: number;
  } | null;
  readonly requestLimits: {
    readonly maxTimeoutMs: number;
    readonly acknowledgmentGraceMs: number;
  } | null;
}

type FocusNegotiationResult =
  | { readonly status: 'available'; readonly capabilities: FocusCapabilities }
  | {
      readonly status: 'unavailable';
      readonly reason: FocusUnavailableReason;
    };
```

Negotiation is side-effect-free, opt-in, and subject to a finite caller budget.
Expiry is `negotiation-timeout`; no compatible protocol is `protocol-mismatch`.
Neither produces a successful binding or dispatch. Missing fields are unknown,
not inferred from platform/version. A legacy method's existence is not a
handshake.
Supported observation requires a finite positive `maxBootstrapMs`; the limit
is null when observation is unsupported. It bounds binding attachment to its
initial native seed, independently of negotiation and request deadlines.

Distinguish supported, unsupported, temporarily unavailable, and unknown
negotiation state. None is readiness or proof that a target is focusable.
Protocol mismatch, provider loss, or a stale capability record must not fall
through to a legacy void focus command.
Temporary unavailability terminates the current binding without polling.
Renegotiate only on a new mount/session or an explicit future provider
availability notification; no automatic retry stream is implied.

The request/observation binding captures session and capability epoch. Commands carry that
authority internally; native admission and mutation recheck it. An epoch change
invalidates the old binding/service and dependent pending work; negotiate and
seed a new binding rather than continue from old snapshots. A known pre-commit
invalidation can settle with no effect; an unobservable post-dispatch verdict
is indeterminate. Capability advertisement is a provider claim, not evidence
that qualification passed.

Supported feature versions, option lists, and request limits must agree.
Confirmed requests require reliable target observation, effective activity
checks, enforceable native deadlines, and finite acknowledgment liveness.
`acknowledgmentGraceMs` is a finite positive grace beyond the original operation
deadline for obtaining its native verdict, not a way to extend permission to
mutate. Local cancellation can obtain an earlier native verdict; otherwise it
waits no longer than that original bound before returning indeterminate.

The adapter must establish a common monotonic deadline domain or a bounded,
conservative clock translation at admission. Queueing/hops cannot restart the
budget. Never compare unrelated JavaScript/native clock origins or let a delayed
transport begin a fresh full timeout. An adapter unable to enforce expiry
before native mutation cannot advertise confirmed requests.

Reject malformed/incompatible negotiation before dispatch. A malformed or
unknown terminal payload after a command might have crossed the boundary
settles indeterminate/invalid-protocol and invalidates the binding; it must
neither hang nor fabricate a known effect-free failure. Late native state
observations remain truthful, but no late reply changes an immutable terminal
result. There is deliberately no second public settlement promise.

## Why asynchronous focus is valuable

The primary value is truthful completion and bounded lifecycle handling, not a
Promise wrapped around `focus()`. It replaces native-readiness timers, prevents
stale requests from focusing recycled views, supports refusal and already-focused
targets, and lets popup owners sequence selection/entry only after actual focus.
It should ship after authoritative observation, not as a JavaScript-only facade.
