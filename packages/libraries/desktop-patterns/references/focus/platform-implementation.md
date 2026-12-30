---
id: desktop-patterns.platform-implementation
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns/src/focus
---

# Platform implementation

Read [package design](../package-design.md), the [view event](event.md)
and [confirmed focus on a view ref](request.md). The renderer owns the
view event, host-instance method, and private delivery paths. Keep the two
public contracts independent: a button can render a cue without making a
request, and a request receipt never depends on observing a view's focus event.

## Common implementation recipe

1. Name the exact platform package/revision, renderer, host, and contract slice.
   Record existing focus commands, props/events, defaults, feature gates,
   native ring behavior, and native target lookup. Preserve compatibility.
   Advertise each supported contract with the [focus support flags](flags.md).
2. Resolve a live mounted target in its actual native surface/window. Keep
   native lookup and mutation on the owning UI thread. Map composite editors
   back to their public logical target without claiming that a structural
   wrapper itself owns keyboard focus.
3. Observe native focus and visibility at the layer that has authoritative
   information. Normalize the resulting state for JavaScript; do not infer it
   from the last captured event in a component. Share native listeners per
   owner rather than attaching an OS-global input hook per control.
4. Bind events and pending work to current owner and mount lifetimes. Detach,
   recycle, surface/window closure, or host reload invalidate uncommitted
   work without rewriting a known result. Clean up idempotently.
5. Preserve existing focus/blur event delivery. Rich events must identify their
   actual target and remain safe when bubbled. State changes on a stationary focused target must have their own
   notification, not synthetic blur/focus.
6. For requests, serialize correlation and settlement with native focus
   arbitration. Establish readiness from attachment/commit/window state;
   verify actual local ownership rather than interpreting a void dispatch as
   success. Do not require active input routing to confirm local focus or
   bring a window to the foreground to get a receipt.
7. Run the exact [conformance scenarios](conformance.md). Record unsupported
   capabilities and unrun endpoints honestly. Never enable a capability based
   only on a matching TypeScript method name.

Expose `requestFocus()` as an imperative method on public React Native `View`
and `TextInput` instances only when the renderer supplies the native operation
and result path. The method constructs the JS handle and dispatches against
the current host identity. A view command can
return void and correlate its native result over an internal renderer channel
that outlives the view; do not make delivery depend on the target remaining
mounted. The existing FocusZone view command and operation-result event are
prior art for correlation, not an implementation of this lifetime guarantee.
Transport and mount identifiers are internal; never expose global `focus(tag)`.

Qualify the web-shaped focus options on both targets. For `TextInput`, check
that `preventScroll: true` suppresses focus-driven reveal in ancestor scroll
containers as well as the renderer's ordinary focus scroll. Do not mask an
unsupported override by scrolling and restoring the offsets afterward.

## Proposed visibility mapping

These are implementation requirements/proposals, not existing APIs or executed
results. There is no universal AppKit "focus-visible policy object" to call;
the platform implementation must supply an explicit policy projection.

| Endpoint   | Proposed native mapping apart from activity/drawing                                                                                                                 | Required additional work                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS      | An eligible ordinary View/editor's retained self-focus recommends visible by default; pointer avoidance remains a separate AppKit focus convention                  | Observe policy/preferences and composite ownership; keep ring enablement and key-window rendering separate; document any specialized-control policy |
| RNW Fabric | Native resolved focus state and user cue policy supply the ordinary recommendation; explicit visible preference and keyboard traversal satisfy the visibility floor | Same-target refresh independent of movement; per-target preference without rewriting physical input or a later target's policy                      |
| Win32 host | Authorized host keyboard-cue/focus policy, including user-required indication                                                                                       | Host attestation and same-target updates; return unknown if the policy is unavailable                                                               |

No mapping may report hidden merely because the native ring is disabled for
custom drawing. Pointer/programmatic/editor behavior is native policy, not a
portable pointer-means-hidden resolver. OS/user-required indication and
deliberate keyboard traversal provide the minimum visibility outcome.
If a host cannot implement a required case, do not claim that part qualified.

## React Native macOS

**Native authority:** AppKit first responder, the appropriate window, and the
platform's focus-indication policy.

- A non-key window can retain or change its first responder. Confirm the
  local responder independently of `windowActive`, which maps to the target's
  `NSWindow.isKeyWindow`, not application `AppState`. The macOS proposal
  accepts either `focusVisible` value and reports AppKit's recommendation.
- The source-inspected RNmacOS 0.81.9 Paper root synthesizes legacy blur/focus
  on key-window changes; Fabric differs. Preserve those legacy callbacks where
  required, but normalize retained-responder activity in the new stream.
  Neither legacy activation callback can confirm a new request.
- `makeFirstResponder` accepting a request is not sufficient confirmation:
  verify the logical target actually owns focus. A current responder can refuse
  to resign, and an editor can use the window's shared field editor.
- Normalize NSTextField/field-editor ownership to the public control. Do not
  leak a private editor pointer as a durable identity or count the editor as an
  independently focusable React target.
- Preserve AppKit click/keyboard conventions, keyboard-navigation/Full Keyboard
  Access settings, and first-click behavior. `acceptsFirstMouse`, accepting
  first responder, and showing a ring are three different decisions.
- Obtain visibility changes from native focus-indication policy; do not assign
  `keyboard` to every programmatic focus or copy Windows `FocusState` values
  into a supposedly platform-neutral truth source.
- Keep keyboard focus distinct from VoiceOver navigation focus and AX actions.
  An accessibility action is not evidence that the first responder changed.
- Separate ordinary-view focus bookkeeping from TextInput keyboard management.
  The existing FURN cleanup of a stale `TextInputState` record is migration
  evidence; do not perpetuate private TextInput reach-ins as the contract.
- Qualify native/custom ring exclusivity, key-window transitions, clipping,
  scale, appearance, and contrast. Native focus recommendation does not promise
  that application styling drew visible pixels.
  In particular, disabling native ring drawing must not disable the portable
  recommendation consumed by a custom renderer.

Paper and Fabric need independent adapters and evidence wherever each is
supported. A ref may use different command plumbing across versions. Check
native-only feature flags and renderer behavior at the target revision; the
historical research's core-version comparisons are not present-day guarantees.

Apple implementation work in this repository must preserve CocoaPods-module and
Office bridging-header builds. Passing those builds does not qualify an Office
application's runtime focus behavior.

## React Native Windows

**Native authority:** the mounted renderer's focus owner, Composition/root or
island focus lifecycle, and native focus-indication policy.

- Windows can distinguish native keyboard, pointer, and programmatic focus
  states. Those are inputs to native policy, not the portable visibility API.
  A programmatic request must not relabel the physical input history.
- A root can keep the same focused component when focus intent or visibility
  changes. Implement a state-change path independent of focus movement. Never
  blur/refocus merely to obtain a new focus reason or repaint a ring.
- Source inspection of RNW 0.81.38 shows programmatic state resolution is
  root-local. Derive a request's cue in the target's actual input island,
  not from React ancestry or the last input recorded in another root.
- Resolve targets in the correct mounted surface/island and validate identity
  at native execution time. Do not reuse Paper UIManager identifiers in Fabric
  or equate a reused tag with the original host instance.
- Derive `windowActive` from the window or input island receiving keys, not
  the active top-level window. Multiple islands may share one native window;
  two React roots are not necessarily two independent keyboard-focus domains.
- Do not advertise traversal or modal isolation as part of the view method.
- Validate native/custom ring ownership and high-contrast behavior. Scale and
  clipping requirements belong to the renderer, not to target identity or
  request settlement.

React Native Windows Fabric and historical UWP/XAML Paper are different
endpoints. This plan targets Fabric first; it does not assert support for the
older renderer.

## React Native Win32 and Office hosts

**Native authority:** the authorized host's actual view/window focus owner and
its input/activation policy.

- React Native Win32 Paper is not React Native Windows Fabric merely because
  both can run in a Win32 executable. Do not infer native registrations,
  provider support, or command behavior from `Platform.OS` alone.
- Add the contracts to the real host integration surface. Publishing JavaScript
  types cannot add an event or method to a prebuilt host.
- A host can implement the event without the method. If it cannot supply
  a correlated native verdict, do not forward the new operation to a void command.
- Historical host focus/zone/popup commands motivate additive extensions but
  do not prove current implementation or production Office support. Preserve
  legacy registrations and their established behavior.
- Keep host window ownership, reload/shutdown, UI-thread scheduling, native/JS
  version alignment, and shared-runtime boundaries explicit.
- A REX test host result qualifies that host only. An Office application must
  qualify its own renderer integration, real native tab stops, deactivation,
  and assistive-technology behavior.
- An OS window-focus query alone can miss windowless or host-managed controls.
  Native confirmation must use the host's actual input authority.
- Do not require Office-specific feature IDs, delivery services, bundle
  management, or internal native classes in the public contract.

Authorized platform/Office owners must establish current source targets and
production validation surfaces before implementation. This proposal imports
no private source bodies and performs no fresh private Office audit.

## Evidence status

[microsoft/react-native-macos#3243](https://github.com/microsoft/react-native-macos/pull/3243)
was open against `0.81-stable` at `f464c07` on 2026-12-29. Its RNTester
walkthrough is implementation evidence, not a release or native qualification:

- **Bridgeless Fabric:** The mount-time request reported `not-ready`. The
  offscreen input gained focus without scrolling with `preventScroll: true`;
  the normal-scroll control revealed it.
- **Paper:** The example rendered and reported initial state. The interactive
  mount and scroll walkthrough was not completed.

Neither walkthrough established key-window switching, physical-input or
assistive-technology behavior. The following status is for this package:

| Endpoint                            | Proposed-contract implementation   | Native qualification |
| ----------------------------------- | ---------------------------------- | -------------------- |
| macOS Paper, where supported        | Not implemented here               | Not run              |
| macOS Fabric                        | Not implemented here               | Not run              |
| React Native Windows Fabric         | Not implemented here               | Not run              |
| React Native Win32/Office Paper     | Not implemented here               | Not run              |
| Production Office application hosts | Host participation not established | Not run              |

Existing FURN capabilities and their evidence retain their original scope.
None is automatically upgraded to conformance with this proposal.
