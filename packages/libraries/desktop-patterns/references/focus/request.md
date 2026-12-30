---
id: desktop-patterns.focus-requests
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns/src/focus/request.ts
---

# Confirmed focus on a view ref

The [TypeScript contract](../../src/focus/request.ts) proposes
`ref.requestFocus(options?)` as an imperative method on React Native `View`
and `TextInput` elements. The method is additive to `ref.focus(): void` and
is implemented by the renderer or authorized host, not by this package. A
mounted host ref already identifies the destination: the caller does not
register it, pass a tag, or allocate a request key.

The renderer returns a `FocusRequest` synchronously. Its `id` is opaque
diagnostic information, unique among requests in the renderer runtime for
its lifetime. The `result` promise is the single verdict; there is no mutable
status and the handle is not itself a promise. `cancel()` does not require
the view ref to still be current or a particular `this` binding.

For consumer usage and interpreting results, see the
[focus user guide](../../src/focus/README.md#request-focus-on-a-host-ref).

## Request contract

- **DP-REQ-01:** Success is a native receipt. At the commit point the exact
  mounted receiver is the local keyboard focus owner in its window or
  input island, such as the first responder of a non-key AppKit window. The
  receipt's [DesktopFocusState](../../src/focus/types.ts) has `focused: true`;
  `windowActive` independently reports whether input is routed there, and
  may be `true`, `false`, or `'unknown'`. Changing a preferred Tab stop or
  marking a view focusable is not enough. Neither dispatch, a non-null ref,
  an unrelated `onFocus`, nor cached focus is confirmation.
- **DP-REQ-02:** Retained focus requires a fresh native check. Set
  `effect: 'focused'` only when the operation newly established focus on
  the receiver. Report other observed focus or cue changes as `changed`,
  including when native refused but the attempt had an effect.
- **DP-REQ-03:** Correlate a verdict to the operation, runtime and exact
  mount/owner it targeted. A newer target reusing the same native tag has
  no claim to the request or receipt. Do not send the result to a replacement
  view or depend solely on a view event prop that disappears on unmount.
  Preserve the original native verdict: detachment before JS delivery cannot
  turn a known `not-ready` failure into `not-mounted`.
- **DP-REQ-04:** Serialize arbitration on the owning UI executor. A newer
  admitted request in the same native input domain supersedes older
  uncommitted work, even if the newer target is already focused. Two React
  roots sharing an input domain share this arbitration; independent domains
  do not cancel each other's requests.
- **DP-REQ-05:** A newer user/native focus decision wins over pending work.
  Treat an independent decision observed after native admission as
  supersession, not a reason to take focus back after the UI queue unblocks.
  The method does not preserve intent across an earlier JavaScript delay.
- **DP-REQ-06:** Immediately before mutation, verify the mounted receiver and
  owner, eligibility, readiness, cancellation and deadline. Execute one
  attempt; there is no automatic waiting for a future mount/layout or retry.
  Report `failed` with `reason: 'not-mounted'` for a detached or replaced
  receiver, or `reason: 'not-ready'` for a live but unready receiver.
  Disabled state alone does not disqualify an intentionally disabled-focusable
  control. Do not scroll the receiver into view, navigate, or focus an
  arbitrary descendant as a fallback on failure.
- **DP-REQ-07:** Use the same view-level focus behavior as `ref.focus()`.
  Do not reject an attempt merely because window activity is `false` or
  `'unknown'`, and do not explicitly activate a window or application to make
  it succeed. Report `failed` with `reason: 'host-blocked'` when a known system
  or host policy prevents the attempt. If native attempts but does not grant
  focus to the receiver, report `refused` with its known effect. If the verdict
  itself is unknown after dispatch, report `indeterminate`, not a failure
  inferred from window activity.
- **DP-REQ-08:** Settle the original promise exactly once. Operational outcomes
  resolve as results; invalid API arguments throw before dispatch. Duplicate or
  late acknowledgments cannot resettle an operation or act on a newer one.
- **DP-REQ-09:** Apply the cue and scroll options below when focus moves,
  without altering physical input history. Check support for overrides before
  mutation, and preserve the original focus and scroll position if unsupported.

## Options, cancellation, and deadlines

`focusVisible` and `preventScroll` use the HTML standard's
[FocusOptions](https://html.spec.whatwg.org/multipage/interaction.html#focusoptions)
names and apply when the request moves focus. For all options, including
`timeoutMs`, explicit `undefined` means omission.

**`focusVisible` is a preference.** Omission uses native policy. For `true`
(prefer a visible focus indicator) and `false` (prefer no indicator), document
which behavior applies:

- Honor the preference for the resulting focus tenure, subject to required
  accessibility indicators and subsequent input or policy changes.
- Accept both values but leave the recommendation to native policy, as the
  [macOS implementation](https://github.com/microsoft/react-native-macos/pull/3243)
  does with AppKit. A different recommendation is not a failure.
- Reject an unsupported override with `failed` / `unsupported` before any
  focus, indicator or scroll change.

Never rewrite physical input history. A focused receipt reports the actual
`state.visibility` recommendation, not an echo of the option.

**`preventScroll: true` is a requirement.** Suppress scrolling caused by
the request, including in ancestor scrollers, or return `failed` with reason
`unsupported` before moving focus or scrolling. Scrolling and restoring the
offsets afterward is not suppression. Omission or `false` allows normal
platform behavior without promising a scroll or prescribing its geometry.
Unrelated scrolling and layout changes remain possible.

An already-focused receiver still needs a fresh native receipt, but neither
option asks native to reapply a cue, scroll, or synthesize blur/refocus when
focus stays on the receiver.

Start a finite budget at the method call, using `timeoutMs` or a documented
renderer default. Validate the timeout before dispatch. The renderer must
carry that budget across the queue using a shared monotonic clock or a
conservative translation, not start a fresh timeout on native admission.
Return `failed` with `reason: 'timed-out'` only when uncommitted work is fenced before mutation. A
JS watchdog is not that fence. The adapter also bounds how long JS waits for
acknowledgment; this grace does not extend permission to mutate.

`cancel()` is idempotent and stops only uncommitted work. If it wins the
native race, resolve `failed` with `reason: 'cancelled'`; if focus already committed, preserve its
historical result. A transport loss, missing verdict past the acknowledgment
bound, or malformed result after dispatch is `indeterminate` when the effect
cannot be known. Consumer cleanup still discards its continuation immediately;
it need not wait for cancellation to win. A late success is not current state.

## Renderer boundary

Leave the method absent when the renderer cannot implement confirmed
requests. Do not silently substitute a void `focus()` call.

Use a view-bound command and a correlated native receipt, or equivalent
renderer plumbing. The JS host method constructs the handle; a generated
native view command does not return the JS object. Internal request IDs,
mount/owner identity, cancellation routing and receipt delivery are renderer
details. The per-runtime receipt path survives view detachment long enough to
deliver a known verdict and settles within the acknowledgment bound while
JS is running. It is not a public subscription API. See the [platform guide](platform-implementation.md)
and [request cases](conformance.md#confirmed-request-cases).
