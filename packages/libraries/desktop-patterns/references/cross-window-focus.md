---
id: desktop-patterns.cross-window-focus
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Cross-window focus

Read [focus requests](focus-requests.md) first. **Recommendation:** plan an
owned-window extension, but do not block the first observation/visibility slice
on it. Do not introduce a general-purpose window manager or cross-application
activation API.

## Why it is useful

Desktop popups can occupy another native window/island while sharing a React
runtime and ancestry with their trigger. Making the popup key is different from
focusing its intended child. Closing it is different from restoring a still-live
owner control. The contract needs both native ownership and timing information
to eliminate readiness timers and unconditional focus return.

The useful scope is **authorized related windows in one live host session**:
popup entry and guarded return, not arbitrary focus by window ID or OS handle.
An Office host may decline this extension while supporting ordinary target focus.

## Proposed extension shape

```ts
type FocusPresentationId = FocusToken<'presentation'>;
type FocusReturnToken = FocusToken<'return-authority'>;

interface OwnedFocusTransfer {
  readonly presentation: FocusPresentationId;
  readonly target: FocusTarget;
  readonly options: FocusRequestOptions;
}

interface FocusReturnCapture {
  readonly presentation: FocusPresentationId;
  readonly owner: FocusTarget;
}

interface OwnedFocusTransferOutcome {
  readonly requestId: FocusRequestId;
  readonly windowEffect: 'unchanged' | 'transferred' | 'unknown';
  readonly targetOutcome:
    | FocusRequestOutcome
    | {
        readonly status: 'not-attempted';
        readonly reason: 'window-transfer-refused' | 'stale-presentation' | 'unsupported' | 'cancelled';
      };
}

type GuardedFocusReturnOutcome =
  | FocusRequestOutcome
  | {
      readonly status: 'guard-declined';
      readonly requestId: FocusRequestId;
      readonly effect: 'none';
      readonly reason: 'newer-focus-or-input' | 'stale-presentation' | 'unobservable-guard';
    };
```

These are proposed data shapes, not authority-creating constructors.
The host mints the presentation identity while establishing the actual native
owner/popup relationship. Capture nominates a destination; it does not mint
redeemable return authority. Only an eligible **native closure acknowledgment**
can supply a single-use return token, after validating the live owner,
presentation lineage, actual input ownership at close, and permitted close path.
Retaining a React ref or recording a dismissal reason in JavaScript cannot
create such a token.

The first prototype is guarded return. The broader presenter-owned lifecycle
has three operations to evaluate, not a generic entry service exported by this
package:

1. Nominate a return destination for the validated owner and presentation.
2. Let the existing native presenter authorize and perform entry handoff,
   reporting window transfer separately from the child request's actual-target
   result. A base focus request cannot perform that handoff.
3. Consume return authority from native closure to request guarded restoration;
   qualify this operation before standardizing broader entry orchestration.

Capture is fallible and reports unsupported/stale/ineligible ownership explicitly.
Transfer and restoration use request IDs, bounded readiness, native arbitration,
and terminal outcomes from the base request contract. Add a guarded-decline
outcome instead of disguising an intentionally skipped restore as success.
Use `guard-declined` only for guard/close-path/lineage failures. An inactive
owner, stale/unmounted target, or unsupported capability uses the corresponding
base request outcome, not a second guard-failure classification.
Do not freeze final public method spelling until platform/host prototypes
demonstrate the authority lifecycle below.
Each operation still has one immutable result. Transfer uses
`OwnedFocusTransferOutcome`; return uses `GuardedFocusReturnOutcome`.
If target focus is attempted, its request ID is the enclosing operation's ID.
`windowEffect` reports known window/island input transfer independently of
child focus. It can be transferred with a refused or indeterminate child
outcome; no result implies atomic rollback.

## Native authority and lifecycle

- **DP-WIN-01:** Presentation identity binds an authorized owner relationship,
  host session, window/surface generations, and one open/presentation generation.
  Close/reopen, host reload, owner destruction, or replacement invalidates old
  tokens. React ancestry and arbitrary window IDs grant no authority.
- **DP-WIN-02:** Entry requires content/window readiness, current ownership, a
  live eligible destination, and application foreground eligibility. It can
  transfer key/input ownership only within that authorized foreground
  presentation family. It must not activate another application or unrelated
  window.
  At execution, the actual input origin must still be the authorized owner
  participating in this presentation transaction. Foreground family membership
  alone cannot authorize stealing input from another window/island in that app.
- **DP-WIN-03:** Window transfer and child focus are not promised to be atomic.
  Report whether native window ownership changed if a subsequent child focus
  fails. Preserve actual observations; do not report all-or-nothing success,
  perform hidden rollback, or unconditionally reactivate the old owner.
- **DP-WIN-04:** Return authority includes a native focus/activation guard and
  the authorized transition lineage. It is single-use, scoped to the current
  closed presentation generation, and has a finite native validity budget.
  Closing/opening another generation or completing/discarding the return
  operation invalidates it. A nomination captured while open is not redeemable.
- **DP-WIN-05:** Intervening outside/user focus or application deactivation
  revokes return authority. Observe native focus outside React as well:
  host-native controls, another root/island in the same window, unrelated
  windows, and another application. A JavaScript pointer listener or dismissal
  string cannot prove that no external destination won.
  Switching away and back permanently revokes the old token even if the same
  window/target becomes current again; equality is not an unchanged native epoch.
  Meaningful user input after close also revokes pending return authority, even
  if it leaves the focused object unchanged. No token is issued for outside
  pointer dismissal, independently owned Tab continuation, or an unexplained
  close path merely because a JavaScript caller labels it Escape.
  The guard observes new independent key/text commands, pointer contact, and
  assistive-technology actions, not just focus movement. The known remainder of
  the authorized close gesture is not a new interaction. If the host cannot
  distinguish these transitions, no ticket is issued.
- **DP-WIN-06:** Immediately before return, recheck the owner target's exact
  identity, mount/eligibility, intended owner window, current application state,
  guard validity, and request/deadline. Restore only if all hold.
  The intended owner must already be the effective input context, or have been
  returned there by a separately attested native close transition. Validate and
  consume single use on the UI executor immediately before mutation; revalidate
  after any asynchronous wait. Redemptions cannot unconditionally make it key.
- **DP-WIN-07:** A native automatic owner-key transition during popup close can
  be part of the guarded authorized lineage. Do not confuse it with external
  user focus, but do not broadly exempt every transition to the owner window.
  An already-restored owner is checked natively and reported truthfully.
- **DP-WIN-08:** There is one restoration owner per operation. Nested popup
  families carry explicit lineage; closing an ancestor invalidates descendant
  work. Child and parent cleanup cannot compete to refocus different targets.
  Cancellation, failure, or ineligible owner causes no arbitrary fallback.

The token is a capability to attempt guarded return, not a guarantee or a
focus lock. It must never prevent user interaction. Consumers can always
decline restoration; they cannot bypass native invalidation by reusing the token.

## Declining versus failing restoration

Escape often requests return; outside click and app deactivation generally do
not. That remains owner policy, not a mandatory popup behavior in this package.
Even an Escape-driven attempt can be declined if a newer native focus decision
won before execution.

Define separate observable dispositions when prototyping: restored,
already-restored, declined because the guard no longer holds, stale/unmounted
owner, host-denied/unsupported operation, cancelled/superseded, timed out, or
indeterminate transport completion. Record partial window effects for transfer;
do not encode all of these as `false` or a fulfilled void promise.

Neither a caller-supplied dismissal reason nor an assumption that closing a
popup always restores its trigger authorizes native mutation.

## Scope deliberately excluded

- Arbitrary cross-application/cross-process focus or foreground-stealing rights.
- Cross-runtime restoration without an explicit future host broker.
- OS window handles in JavaScript or a global focus registry.
- Automatic navigation to first/last controls, owner-relative Tab continuation,
  focus trapping, modal accessibility isolation, or active-descendant behavior.
- A popup manager, window creation, geometry, placement, or automatic dismissal.

Those capabilities need independent contracts and native evidence. Guarded
focus return is valuable on its own and should compose with existing native
popup owners rather than replace them.

## Prototype exit gate

Before stabilizing the extension types, demonstrate the
[WIN conformance cases](conformance.md#owned-window-and-restoration-cases)
on AppKit, React Native Windows Fabric, and an authorized Win32 host.
The prototype must show how real native controls revoke authority and how
close/reopen, nested families, partial window transfer, and lost acknowledgments
are represented. Where a host cannot implement this safely, keep the extension
unsupported and retain its documented consumer fallback.
