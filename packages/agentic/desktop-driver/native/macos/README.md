# macOS native provider

The macOS provider is a source-built Swift helper for macOS 14 or later on
Apple Silicon. It implements the private FDR1 protocol over stdio and uses
public macOS APIs for application identity, accessibility, physical input, and
capture.

Native `AXSplitter` elements expose the portable `separator` role, matching
Windows UI Automation separators.

An AX `find` walks the window but retains only the returned paths and records already
held before the query. A canceled or failed search discards its temporary records.
This keeps repeated Storybook marker lookups from retaining entire retired previews.

The helper is a minimal `LSUIElement` agent app with bundle identifier
`com.microsoft.fluentui-react-native.desktop-driver`. It is unsandboxed because
App Sandbox is incompatible with automating arbitrary applications through
Accessibility.

## Source layout

| Source                                 | Responsibility                                                              |
| -------------------------------------- | --------------------------------------------------------------------------- |
| `Package.swift`                        | macOS 14 executable target, framework links, and `libbsm`                   |
| `Sources/DesktopDriverHost/main.swift` | Helper modes and top-level error handling                                   |
| `Host.swift`                           | FDR1 hello, request queue, framing, cancellation, and disposal              |
| `Driver.swift`                         | Command dispatch, capability reporting, and physical-input scopes           |
| `ApplicationActivation.swift`          | Foreground postcondition and one workspace fallback after AX activation     |
| `ActionTargetOwnership.swift`          | Exact lease checks for raw pointer and keyboard action targets              |
| `KeyboardClear.swift`                  | Keyboard focus, selection acknowledgment, and empty-value verification      |
| `Application.swift`                    | Launch/attach leases, exact process/window identity, and ownership          |
| `ApplicationTermination.swift`         | `terminateOwned`: quit, wait, kill, and verify the exit of an owned process |
| `ApplicationIncarnation.swift`         | One-shot `--application-incarnation`: whether a recorded process exited     |
| `ApplicationLock.swift`                | Stable per-user exclusion for an exact application PID/kernel start time    |
| `Accessibility.swift`                  | AX tree walking, lookup, snapshots, focus, hit testing, actions, and source |
| `Observation.swift`                    | Provider-neutral bounded sampler: request rules, budgets, and BFS result    |
| `AccessibilityObservation.swift`       | AX source for `observe`: multi-attribute reads, shared ids, `observe` run   |
| `Input.swift`                          | Quartz pointer, keyboard, text, wheel, ledger, and recovery behavior        |
| `InputLock.swift`                      | Per-user cross-process physical-input lock and abandoned-owner recovery     |
| `Capture.swift`                        | ScreenCaptureKit window capture, element crop, scale, and PNG encoding      |
| `VoiceOverAnnouncements.swift`         | Scoped capture and settlement for the optional VoiceOver fixture voice      |
| `VoiceCaptureChannel.swift`            | Signed companion peer binding and private announcement message format       |
| `Permissions.swift`                    | TCC preflight/prompt diagnostics and Security.framework signing evidence    |
| `Session.swift`                        | Login-session lock and console diagnostics                                  |
| `ServiceIdentity.swift`                | One-shot `--service-identity`: process identity and exclusive listeners     |
| `Support.swift`                        | Errors, cancellation, mutation effect ledger, JSON helpers, deadlines, AX   |
| `SelfTest.swift`                       | Provider-local framing, identity, AX, input, capture, and permission checks |
| `ObservationSelfTest.swift`            | Synthetic-tree, randomized differential, and command checks for `observe`   |
| `ServiceIdentitySelfTest.swift`        | URL, claim, listener-policy, and live describe/verify checks                |
| `InputIntegritySelfTest.swift`         | Recorded input: counted buttons and drags, cancelled clicks, fail-closed    |
| `PhysicalInputSelfTest.swift`          | Hit-owner scope, foreground fallback, and verified keyboard clear           |
| `HostLifecycleSelfTest.swift`          | In-process host: end of input, write failure, invalid JSON, queued work     |
| `ApplicationTerminationSelfTest.swift` | Termination verification against fake and real child processes              |
| `CaptureSelectionSelfTest.swift`       | Pure capture-window selection and `visible` without geometry                |

The Node build coordinator is
`../../src/native/macos/buildMacOSDriver.ts`; runtime adaptation is under
`../../src/hosts/native`.

## Build

Requirements:

- macOS 14 or later;
- Apple Silicon (`arm64`);
- Xcode and its Swift command-line tools;
- Node 22.19 or later for the package CLI.

Build the package and helper:

```sh
yarn workspace @fluentui-react-native/desktop-driver build
yarn workspace @fluentui-react-native/desktop-driver exec \
  desktop-driver build-driver --platform macos
```

Installed consumers can use the shorter command:

```sh
desktop-driver build-driver --platform macos
```

The coordinator:

1. hashes only `Package.swift`, optional `Package.resolved`, and Swift files
   beneath `Sources`;
2. stages those inputs into an isolated scratch root outside the package;
3. invokes `swift build` for arm64 macOS 14;
4. assembles `FurnDesktopDriverHost.app` with a generated `Info.plist`;
5. strips path-dependent local symbols from release output;
6. signs and verifies the app;
7. performs the one-shot helper handshake;
8. publishes the complete verified bundle to the immutable native cache.

SwiftPM `.build`, DerivedData, editor files, and other generated output never
participate in source identity or staging.

### VoiceOver fixture voice

**Work in progress:** This is an opt-in signed AppKit fixture path. It does
not capture stock VoiceOver output or qualify React Native macOS Fabric/Paper.

The optional `FURN Silent Fixture Voice` is a first-party
`AVSpeechSynthesisProviderAudioUnit`. It records the text VoiceOver submits
to this voice, not stock-voice output or audio playback. It is intentionally
silent. **Only use it on a dedicated, unlocked test Mac or VM, never on a
desktop where someone relies on VoiceOver.**

For live testing, use an Apple signing identity with either a local macOS
App Group scoped to the signing team or the registered App Group. For the
local option, set `FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP=1` and leave
both profile variables unset. The build gives the helper and voice extension
the same `<signing-team-ID>.furn.desktop.speech` group. This macOS-only group
requires no provisioning profiles and is not a fallback for a failed
registered-group build.

```sh
export FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE=1
export FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP=1
export FURN_DESKTOP_DRIVER_MACOS_SIGNING_IDENTITY="Apple Development: Developer Name (TEAMID)"
yarn workspace @fluentui-react-native/desktop-driver exec \
  desktop-driver build-driver --platform macos
```

For the registered `group.com.microsoft.furn.desktop.speech` group, leave
`FURN_DESKTOP_DRIVER_MACOS_FIXTURE_LOCAL_GROUP` unset. Supply two macOS
provisioning profiles from the same Apple team, one for each of these
explicit App IDs:

| Bundle          | App ID (without the team prefix)                                   |
| --------------- | ------------------------------------------------------------------ |
| Host            | `com.microsoft.fluentui-react-native.desktop-driver`               |
| Voice extension | `com.microsoft.fluentui-react-native.desktop-driver.fixture-voice` |

```sh
export FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE=1
export FURN_DESKTOP_DRIVER_MACOS_SIGNING_IDENTITY="Apple Development: Developer Name (TEAMID)"
export FURN_DESKTOP_DRIVER_MACOS_FIXTURE_HOST_PROFILE=/absolute/path/host.provisionprofile
export FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE_PROFILE=/absolute/path/voice.provisionprofile
yarn workspace @fluentui-react-native/desktop-driver exec \
  desktop-driver build-driver --platform macos
```

Keep the same environment for service start, `doctor`, and tests so they
select the same cache entry. The build embeds each profile in its own bundle
if provided and signs the extension before the host; it does not register it.
Only the live test proves App Group access and delivered requests. For an
ad hoc compilation and packaging check, keep the fixture opt-in but leave
the signing identity, local-group flag and both profile variables unset.

On the isolated desktop, the operator registers the exact built app's
`Contents/PlugIns/FurnFixtureVoice.appex` using `pluginkit -a`. If PluginKit
doesn't recognize the containing app, run
`open -n "/absolute/path/FurnDesktopDriverHost.app" --args --handshake --json`
and retry registration. Refresh the voice catalog with
`xcrun swift -e 'import AVFoundation; AVSpeechSynthesisProviderVoice.updateSpeechVoices()'`
and allow up to 30 seconds for the voice to appear. Select **FURN Silent
Fixture Voice** in VoiceOver Utility and start VoiceOver.
Grant the helper and its responsible process Accessibility as usual. Do not edit
TCC, disable SIP, or change the system default voice. After the run, restore
the test account's previous VoiceOver voice and remove only the registered
test extension with `pluginkit -r` and the same exact path.

Configure the target with `screenReader: { provider: 'voiceover', locale: 'en-US',
profile: 'furn-fixture-voice-v1' }`. The fixture launcher supplies a fresh,
random 32-character lowercase hexadecimal value in
`FURN_DESKTOP_VOICEOVER_FIXTURE_TOKEN` to the helper's supervisor and the exact
test app, not to the WDIO worker, MCP client, app command line, or logs.
The fixture emits tagged Accessibility announcements inside a mark/read
window. The envelope is `furnfixture <token> begin`, then
`furnfixture <token> phrase <one-based-ordinal> <text>` for each request,
and `furnfixture <token> end <phrase-count>` as the final announcement.
No other app should receive the token. Do not use personal text. If a
capture is abandoned or loses a boundary, restart the fixture and helper
with a new token before making another exact assertion.

Both ends verify the same-user peer and its exact sibling executable or bundle
path. The sandboxed voice checks the helper's live signature against its own
Apple signing certificate without reading the containing app directory.
No socket is opened until a mark; it is released after reading, on close or
helper exit, or at expiry. The helper checks the exact application/window and
VoiceOver incarnation. The stream exports a complete result only when the
authenticated begin/end boundaries and all ordinals arrive without a sequence
gap, interrupted render or overflow. The voice sends the end boundary only
after the final render completes. Cancellation before that point reports a
gap; cancellation afterward is normal cleanup. Untagged or foreign content
is withheld.
This profile does not infer general app attribution, capture a user's stock
VoiceOver output, or claim support for macOS Fabric or Paper story snapshots.

To check the bundle without changing the desktop:

```sh
FURN_NATIVE_DRIVER_TEST=1 FURN_DESKTOP_DRIVER_MACOS_FIXTURE_VOICE=1 \
  yarn workspace @fluentui-react-native/desktop-driver test voiceOver.contract --runInBand
```

Add `FURN_NATIVE_VOICEOVER_TEST=1` only after registering the current
cache-selected, signed artifact and selecting its voice on
the isolated desktop. The live contract launches only the synthetic AppKit
fixture and compares two identical delivered requests; it does not change
VoiceOver.

### Application ownership fixture

The native ownership contracts use a small AppKit application, independent of
Storybook and React Native. From this package, build it into an ignored
artifact directory:

```sh
node native/macos/fixtures/build.cjs artifacts/desktop/application-fixture
```

The command prints the verified bundle/executable identity and window title.
The arm64 fixture pins its compiler and bundle minimum macOS version to 11.0,
rather than inheriting the build machine's deployment target. The helper itself
requires macOS 14 or later.
The executable accepts `--title <exact-window-title>` and an optional
`--ready-file <path>` containing its PID after window creation; its Increment button
and counter have accessibility identifiers `ownership-fixture-increment` and
`ownership-fixture-count`. Use the normal native host launch API, or launch the
exact executable externally for attach-preservation tests. The test owner must
stop only that process incarnation. The fixture is supporting native evidence,
not Fabric/Paper renderer qualification. Its main run loop requests termination
after five minutes if the test owner never cleans it up.

For crash-recovery contracts, `--descendant-ready-file <path>` starts a bounded
`/bin/sleep 300` child and writes its PID and parent PID as JSON. The fixture does
not terminate that child when its primary process exits. The contract owner
verifies both native start identities and the parent relationship, proves the
descendant survived, and separately stops that exact descendant. This tests the
limits of `uncontained` ownership; it does not add descendant containment.
The crash-owner Node fixture waits at most two minutes before exiting nonzero;
the helper then observes EOF. These fixture-only retirement bounds do not
settle or remove an abandoned workload claim.

## Signing

### Stable development signing

Use a stable identity whenever Accessibility or Screen Recording authorization
must survive ordinary source rebuilds:

```sh
security find-identity -v -p codesigning

desktop-driver build-driver \
  --platform macos \
  --macos-signing-identity "Apple Development: Developer Name (TEAMID)"
```

The option accepts an identity name or SHA-1 hash. It can also be set through:

```sh
export FURN_DESKTOP_DRIVER_MACOS_SIGNING_IDENTITY="Apple Development: Developer Name (TEAMID)"
```

An Apple Development identity is preferred. A contributor without an Apple
account can create one reusable local self-signed **Code Signing** certificate
with Keychain Access Certificate Assistant and trust it for code signing. Do
not recreate the certificate for every build: the leaf-certificate hash is part
of the compatibility identity and authorization continuity.

Certificate-signed builds use Hardened Runtime and a secure timestamp. Artifact
verification compares the actual bundle against the recorded:

- leaf-certificate SHA-1 hash;
- signing authority and identity;
- team identifier when present;
- designated requirement;
- Hardened Runtime state;
- timestamp policy;
- executable and source identities;
- FDR1 handshake.

A helper signed by an unexpected identity fails closed.

### Ad hoc signing

If no identity is configured, the coordinator applies a deterministic ad hoc
signature with no secure timestamp and emits a warning. This path supports
contributor builds but privacy grants can bind to a changing cdhash and may
need to be granted again after a rebuild.

Ad hoc signing is not a distribution model. The current source does not
implement a Developer ID distribution or notarization pipeline. If an
organization-distributed helper is added, its external release infrastructure
must apply Developer ID Application signing, Hardened Runtime, a secure
timestamp, notarization, and stapling. That optional work is tracked in
[microsoft/fluentui-react-native#4345](https://github.com/microsoft/fluentui-react-native/issues/4345).

## Helper lifecycle

Supported modes:

```text
furn-desktop-driver-host --handshake --json
furn-desktop-driver-host --stdio
furn-desktop-driver-host --self-test
furn-desktop-driver-host --permissions [--prompt]
furn-desktop-driver-host --release-input [--sweep]
furn-desktop-driver-host --service-identity
furn-desktop-driver-host --application-incarnation
```

The long-lived `--stdio` process:

1. emits a verified macOS/arm64 FDR1 hello;
2. processes one command at a time on its worker queue;
3. handles correlated cancellation before accepting later side effects;
4. holds a per-user `flock` while physical input is active;
5. releases tracked keys and buttons on failure, cancellation, disposal, end of input, and a response it cannot
   write;
6. exits after a `dispose` that closed every launched application.

A closed stdin ends the session: the helper drops queued requests, cancels the running one, releases held input and
the lock, and returns. It ignores `SIGPIPE`, so a client that disappears surfaces as a failed write, which also
releases input before the helper exits. A frame that is not valid JSON, or whose JSON is not an object, fails the
transport: the helper writes a fixed diagnostic and exits with status 1 instead of skipping the frame.

The one-shot `--application-incarnation` mode reads exactly `{ "pid", "startedAt" }` from stdin and answers whether
that exact process, a process id and its start time, has `exited`, is `running`, or cannot be told (`unknown`).
New leases use kernel start timestamps with exactly six fractional digits.
For these identities, `running` requires equality and `exited` requires a gone/zombie PID
or a strictly later kernel start time; unreadable/earlier identities are unknown.
Legacy lower-precision records retain their historical one-second exit tolerance.
Settlement recovery uses it to decide whether a launched application that the helper
could not prove closed is really gone; [PROTOCOL.md](../PROTOCOL.md) defines its request and answer.

The input lock lives beneath
`~/Library/Caches/com.microsoft.fluentui-react-native.desktop-driver`, so
helpers started through different Aqua bootstrap namespaces still serialize
physical input. Restricted `--release-input` accepts only the Node-owned ledger.
On an unexpected exit, the supervisor invokes it even with an empty ledger.
An empty recovery never posts input or waits on another process's lock. With
input available and unmasked, it removes only a matching record whose owner is
proven exited. If an `input-busy` error names a live owner PID, wait for that
helper to finish before attempting recovery.
`--sweep` is an operator recovery diagnostic, not normal cleanup.
Exact application leases hold a separate owner-only `flock` beneath that root's
`applications` directory. It excludes other helpers for the same PID and
microsecond start identity, independent of checkouts or temporary directories.
Attached leases only release the lock; they never terminate the app. Launched
leases distinguish `launch-services` from `direct-child` causal ownership and
report `uncontained`: neither promises descendant containment.
The one-shot `--service-identity` mode describes a service process or verifies a
service claim for `describeMacOSService` and `createMacOSServiceVerifier`; it
uses only public process and socket information APIs and links `libbsm` for the
audit session. See [the macOS service verifier](../../references/security.md#macos-service-verifier).

Neither the stdin reader nor the worker thread runs a run loop, so nothing
drains their autorelease pools between requests. The reader runs each frame, and
the worker each request, inside its own `autoreleasepool`; without that, every
frame read, JSON parse, tree read, and observation added to the helper's
resident memory for the life of the session (about 25 KB for a `probe`, 80 KB
for a `tree`, and 250 KB for a 500-element `observe`). A new thread that serves
requests must drain a pool per request too.

The main run loop refreshes `NSWorkspace.runningApplications` and `NSRunningApplication.isTerminated`.
Without it, the workspace's cached array can omit a newly launched application and retain an exited one.
Descriptor-based discovery therefore enumerates the current user's kernel PIDs
and constructs `NSRunningApplication` instances directly instead of trusting that cached array.
Enumeration failure refuses discovery; exact window and uniqueness checks still apply.
Termination verification and lease checks independently read the kernel through `ApplicationIncarnation`.

## Application and window identity

The helper uses server-owned `bundleIdentifier`, `executablePath`,
`windowTitle`, and optional launch arguments. An owner-generated attach lease
can additionally carry:

- a nonce;
- endpoint identity;
- PID and process launch time;
- executable and bundle identity;
- exact window identity.

Attach validates every supplied field against the live application. Lease
timestamps allow only the bounded precision required by
`NSRunningApplication.launchDate`. Zero or ambiguous application/window matches
fail.

Launch uses `launchTimeoutMs` for each native wait: LaunchServices completion
or bare-executable registration, then unique-window discovery. Each wait
defaults to 90 seconds; there is no single shared native launch budget. The
server's overall launch deadline defaults to 120 seconds and cancels the helper
request if reached. A launch that
fails, times out, or is cancelled after the application started ends that
application with the same quit, wait, kill, and verify sequence as `closeApplication`
(`terminateOwned`), bounded to fit Node's cancellation deadline, instead of only
asking it to quit. If LaunchServices completes after timeout or cancellation, the
late completion ends only a new application causally owned by that request, never
a preexisting app. Failed or cancelled launches report settlement and captured
process identity when known; see the [native protocol](../PROTOCOL.md#application-leases).
A bare executable is started with its standard
streams on `/dev/null`, so it never inherits the helper's FDR1 pipes, and the
helper polls until Launch Services registers it instead of reading the
registration once.
On October 22, 2026 (UTC), the helper built, handshook, and self-tested on
macOS, and real FluentTester launches with a configured 180-second timeout
succeeded. The late-completion branch remains covered only by code review.

Leases record whether the app was launched or attached. Session deletion
preserves attached apps and closes only an exact process owned by the helper.
For launched applications, `closeApplication` and `dispose` succeed only after
the helper proves the exact process exited: they verify its incarnation (process id and start time), ask it to
quit, wait, send `SIGKILL` if it is still running, and verify again. A process
whose identity cannot be matched is never signalled. When the exit is not proven, the
command fails with `automation-failed` and the lease, its window ids, and its
element records stay in place, so a retry can finish the close and a failed
`dispose` leaves the helper running. Window and element records are forgotten only
after the close succeeds, and a lease registered before its window resolved is
rolled back if the resolution fails. A window marked destroyed by Accessibility
is not revived by title. Without that notification, refresh may rebind a stale
window ID to a uniquely titled replacement in the same live lease. A successful
`closeWindow` means the close action was accepted, not that destruction was
independently confirmed.
Opaque helper IDs represent windows and AX elements; native references never
cross the public WebDriver boundary.

An AX result must be a real `AXWindow` or `AXSheet`. The provider rejects an
`AXApplication` placeholder even if `AXIsProcessTrusted()` is true. It checks
the windows, main-window, and focused-window attributes, refreshes replaced
window identities, and uses CoreGraphics only as a uniquely correlated geometry
fallback. Listing windows requires a readable `AXWindows` result and
role-verified candidates; a focused or main window missing from `AXWindows`, as
happens briefly while key status settles after a popup closes, is listed as a
candidate instead of failing. Attaching by title still requires every fallback
window to appear in `AXWindows` so uniqueness can be proven. Transient
enumeration failures are retried for up to one second, or up to three seconds
while window notifications are still arriving, before they are reported. A
tracked window that Accessibility reports destroyed is no longer listed.

## Window events and command journal

Each observed application has an `AXObserver` on a dedicated run-loop thread,
so notifications arrive while the worker thread executes commands. The monitor
records window created, destroyed, focused-window, main-window, minimize, and
application activation notifications in a 512-entry ring. Live window events
carry a descriptor read when the notification arrives: role, subrole, role
description, identifier, title, frame, parent, child count, and the matching
WindowServer window's number, layer, alpha, on-screen state, and name.
Activation events record which application owns system-wide keyboard focus.
Destroyed notifications for tracked windows close them and publish the FDR1
`window-closed` event once. A window closed through `closeWindow` publishes none:
the helper marks the window before it presses the close button, because the
destroyed notification can reach the observer thread before the command returns
and forgets the window. A `closeWindow` that fails removes the mark, so the
window's later destruction is published. The 512-event ring is shared by the
helper's observed applications; `eventsTruncated` remains true for an
application whose older events were evicted, even when a diagnostic requests
the entire retained ring. Stopping observation clears that application's
events and truncation state.

A 128-entry command journal records each helper command's start, duration,
outcome, and window or element identifiers on the same monotonic clock. It
never records text, values, or native handles. Activation annotates its entry
with the method used, elapsed time, and the previously focused application.
The `windowEvents` command returns both logs with `ageMs` values for
`furn/window-events` and failure evidence. Entries newer than the diagnostic
clock sample report zero age. Both logs are diagnostics only.

Descriptor reads set a messaging timeout on the notification's own element.
Never set one on the system-wide element: `AXUIElementSetMessagingTimeout`
applies a system-wide timeout to every Accessibility request in the process.

## Accessibility and input

The AX provider supports:

- lookup by React Native `testID`, normalized role, accessible name, and text;
- bounded tree/source generation;
- snapshots with explicit supported/unsupported state;
- active element, focus, hit testing, clear, and accessibility activation;
- the action names an element publishes (`accessibilityActions`), including authored custom actions;
- primary and secondary application windows.

AppKit omits `AXEnabled` from elements that have no disabled state, and React
Native macOS Paper views publish it only when `accessibilityState.disabled` is
set. The provider therefore reports `enabled: true` when an element's attribute
list does not contain `AXEnabled`, matching how assistive technologies treat
it. An element that lists `AXEnabled` without a readable value still reports
an unsupported enabled state. Fabric views always publish the attribute.

Snapshot state such as `visible` is unsupported when an element's position and
size cannot be read, and bounded `observe` omits unreadable geometry. Legacy
snapshot rectangles can be zero, and window rectangles may use cached or zero
geometry. XML page source writes unsupported `enabled` or `visible` as
`false`; it is not an authoritative state check. A tree walk fails with
`automation-failed` rather than treating an element whose children cannot be read
as a leaf, a hit test, focus, or clear against an unresponsive target fails as `target-non-response`, and a
cancellation is checked at every element of a walk. Reads that tolerate a React Native Fabric remount, where an
element briefly answers `failure` or `illegalArgument`, still treat those two errors as an absent value.
The `accessibilityActions` command reads `AXUIElementCopyActionNames` for a live
element; an element whose actions are unsupported yields an empty list. AppKit
lists an `NSAccessibilityCustomAction` as
`Name:<name>\nTarget:<address>\nSelector:<selector>`, so the provider returns
only `<name>` and no process address or selector leaves the helper. Standard
actions pass through unchanged. React Native macOS Fabric publishes each declared
action by `name` (`Toggle`, `Select`), whereas Paper publishes only actions that
declare a `label` and names them by it (`C-A11Y-007` in
`accessibility.action-transport-evidence`). The command itself never performs
an action.

The `performAccessibilityAction` feature pairs each listed action with a key:
HMAC-SHA256 of the raw action string under a secret generated when the helper
starts, truncated to 32 hex characters. The key therefore distinguishes custom
actions that share a name without revealing their target address, and stops
matching if the application replaces an action. `performAccessibilityAction`
re-reads `AXUIElementCopyActionNames`, refuses unless exactly one raw action
has the key (`action-changed`), and calls `AXUIElementPerformAction` with it.
It moves no pointer and takes no physical input lock, unlike `activate`,
`setWindowRect`, and `closeWindow`, which move keyboard focus or windows another helper may be typing into and
therefore wait for the same cross-process lock as physical input. It is a tracked mutation: a failure or
cancellation reports an `effect`.

Quartz Event Services supplies physical pointer, keyboard, text, and wheel
input. Physical input requires Accessibility/PostEvent authority for the
responsible process and an unlocked interactive Aqua session. Missing authority
returns `input-unavailable`; the provider never substitutes unrelated
accessibility activation and reports physical success. A positive wheel
`deltaX` scrolls right and a positive `deltaY` scrolls down, as on Windows. Quartz
scrolls left and up for positive values, so both deltas are negated, then
rounded and clamped to signed 32-bit values before conversion. See the
[action value rules](../PROTOCOL.md#action-values) for direct helper requests.

Element and viewport origins in pointer moves and scrolls require fresh,
readable Accessibility geometry with positive area. The helper does not use a
zero snapshot rectangle or the window's last-known frame for placement; it
returns `move-target-out-of-bounds` before posting that action's input.

Raw `performActions` button presses, drags and scrolls require a hit inside a
window or sheet of an exactly leased process. No hit or unverifiable ownership
is a refusal, unlike the permissive no-hit path on Windows. Raw key presses
verify that exactly one live leased application reports `AXFrontmost` before
each press. Only the first press can activate the verified primary window and
then recheck focus. Releases and cancellation still unwind
input that the helper owns even when focus changes. See the [native action
rules](../PROTOCOL.md#action-values).

After posting a pointer-move sequence, the helper allows about 200 ms of
bounded position reads for the OS to acknowledge its destination. It never
reposts the move to force acknowledgment. An unreadable or unsettled pointer
fails `input-failed`; a click never posts its button press before the position
is verified. Cancellation stops these reads and preserves the posted effect.

The helper advertises `strictClear`. `clear` writes an empty `AXValue` when
`AXUIElementIsAttributeSettable` reports the value settable, and otherwise
activates the application, focuses the element, selects the document with
Command-Up then Command-Shift-Down, and presses Delete under the physical
input lock. A request may name `mechanism`:
`semantic` only writes `AXValue` and fails `element-not-interactable` with
effect `none` when the value is not settable, and `keyboard` skips the write
and needs the same physical input authority as the fallback. Every successful
clear returns `{ "mechanism": "semantic" | "keyboard" }`. The `probe` feature
is `true` even without Accessibility trust, because each mechanism reports its
own refusal.

Keyboard clear requires a readable value before posting input. It waits up to
200 ms for native keyboard focus and posts the two document-navigation chords
once, rather than relying on an application-provided Select All menu command.
Paper's focused `NSTextField` can ignore Command-A even though the menu item
is present; document navigation reaches the field editor without that menu
route. When the provider exposes `AXSelectedTextRange`, clear waits up to
200 ms for the complete UTF-16 value to be selected before posting Delete
once. It then verifies an empty value for up to one second. An unreadable
value is unsupported; missing focus fails before keys are posted.
Unacknowledged selection or retained text fails `input-failed`, with the
posted input's partial effect. Verification never replays keys or substitutes
a semantic clear.

A locked screen or a login session that is not the active console prevents
applications from publishing complete accessibility windows and from receiving
physical input. Launch, attach, window discovery, and new pointer, keyboard,
text, or wheel input check the login session and fail immediately with
`input-unavailable` and a `session` diagnostic instead of retrying into a
window-enumeration error. Physical input fails closed: a login session or pointer
position the helper cannot read is a failure, not permission to proceed. Key and
button releases remain allowed so recovery can complete while the session is locked.

Activation first sets the application's `AXFrontmost` attribute and checks
the foreground postcondition, not just the setter's acknowledgment. It falls
back once to `NSRunningApplication.activate` when the write fails **or** the
application is still not frontmost. The latter path is journaled as
`accessibility+workspace`. Cooperative workspace activation was observed to wait about
a second for the active application to yield. Activation completes when the
application reports `AXFrontmost` and the primary window reports `AXMain`;
a timeout names the application that kept keyboard focus. The window is also
raised with `AXRaise`, but only as a hint: SwiftUI windows, such as Calculator's
on macOS 27, refuse it with `attributeUnsupported`, so that refusal and
`actionUnsupported` are recorded in the journal entry and the frontmost and
main checks decide.

A physical click first hit-tests its target. When another element owns the
point, `element click intercepted` names the occluding element, or the external
application and process that own it.

Only a hit proven to belong to another process has an opaque window identity
distinct from the target, allowing the agent to activate the target and recheck.
A same-process covering window, or a hit whose owner cannot be established,
retains the target's obstruction scope and is refused before activation, with
effect `none`. Raising through a same-application popup could dismiss or reorder
it, so that is not a physical click. A hit on the target's
own window or chrome is not proof that its descendants receive input:
genuinely covered or clipped controls remain refused.

React Native macOS does not move keyboard focus on ordinary mouse-down. Portable
tests should assert the platform's actual activation behavior rather than
copying a Windows focus expectation.

Keyboard and pointer events carry modifier flags derived from the helper's
pressed-key ledger, including left/right Shift, Control, Option, and Command.
Do not rely on the OS having processed a previously posted modifier event:
fast W3C sequences such as Shift+Tab must retain their chord deterministically.
Release and recovery paths update the ledger after each emitted keyup.
Repeated keydowns are still posted but do not add another held physical key.
Aliases for the same key share one entry; left and right modifiers remain
independent. One release must remove that physical key from later keyboard and
pointer flags.

## Bounded observation

The helper advertises `boundedObservation` in `hello.features` and in the
`features` map of `probe`, where it is `trusted` when Accessibility access is
granted, as for `tree`. `observe` returns one budgeted, breadth-first sample of
a window's accessibility tree and `releaseElements` drops the helper's records
for ids Node no longer needs (see [PROTOCOL.md](../PROTOCOL.md)). Both are reads:
they report no `effect` and never quarantine a target.

`Observation.swift` is provider-neutral. It parses and validates the request,
shapes facts, and runs the sampler against an `ObservationSource`, so the
self-test drives the same code with a synthetic tree and a controllable clock.
`AccessibilityObservation.swift` supplies the AX source:

- **One round trip per element.** `AXUIElementCopyMultipleAttributeValues` reads
  role, subrole, identifier, title, description, help, and children, plus only the
  attributes the requested facts need (value, enabled, focused, expanded,
  selected, position, and size). Per-slot errors keep the semantics of snapshots:
  an unsupported or empty attribute is an absent fact, `invalidUIElement` is a
  stale element, and any other slot error makes that one element `unreadable` for
  the sample instead of failing the call.
- **Shared ids.** `observe`, `tree`, `find`, and `snapshot` register elements in
  one record table that dedupes by `CFEqual`, so an element keeps one id across
  commands until it is released. The table holds 10,000 records. At capacity
  `observe` ends the sample with the `references` truncation, where `tree` fails
  with `tree-too-large`.
- **Observe-only facts.** `helpText` (`AXHelp`) and `required` (`AXRequired`)
  exist only through `observe`; snapshots never report them. Secure text fields
  never report `value` or `text` through `observe`, whereas the snapshot path has
  no secure-field rule and reports whatever `AXValue` returns.
- **Actions.** The `actions` fact and `accessibilityActions` publish an empty
  list when the action query answers that the element has no list. AppKit split
  dividers answer `kAXErrorFailure`, and one of them must not drop the element
  from a sample. `click` keeps its strict handling of the same errors.
- **Deadline.** The sampler checks the deadline and cancellation between
  Accessibility calls and never sets a messaging timeout, so a deadline cannot
  interrupt one call to an application that has stopped responding. Measured
  against a stopped Calculator on macOS 27.2, the system fails such a call after
  about 1.5 seconds whatever the deadline: a failed root read ends the command as
  `automation-failed` with the reason `target-non-response`, and a failure later
  in the walk marks the affected element or its children `unreadable` instead.
  The next command succeeds as soon as the application resumes, with no helper
  restart. A walk can overrun its deadline by one such call.

A sample is not one instant. AppKit creates some accessibility elements lazily,
so the first read of a just-launched application can see one element fewer than
later reads: Calculator and Font Book each gained a depth-3 group on the second
read, through both `observe` and `tree`.

## Mutation effects

Failed and cancelled mutating commands (`activate`, `clear`, `click`,
`closeWindow`, `performAccessibilityAction`, `performActions`, `releaseActions`, `sendKeys`, `setWindowRect`)
report an FDR1 `effect`, so Node can tell a rejection from a mutation that may
have reached the application (see [PROTOCOL.md](../PROTOCOL.md)). Reads and
lifecycle commands carry none.

The worker owns an `EffectLedger` that `Driver.execute` resets at the start of
each command. It counts only primary mutations, at the point they are
dispatched:

- an `AXPress` (`click` and `performAccessibilityAction`), an `AXValue` write, the close-button press, and each
  window position or size set, bracketed by `dispatching()` and `completed(_:)`;
- every posted key, button press and release, and wheel event, through `delivered()`, and each pointer move made
  while a button is held (a drag).

An AX call that succeeds is applied. One that returns an error the platform
documents as a rejection (`actionUnsupported`, `attributeUnsupported`,
`illegalArgument`, `invalidUIElement`, `noValue`, `notImplemented`, `apiDisabled`,
`notEnoughPrecision`) did nothing. Any other result, including `cannotComplete`
from a busy or modal target, stays unresolved, so a failure reports `unknown` and
Node quarantines the target. That can quarantine a target that was not changed,
but it never lets a possibly applied mutation be retried as a rejection.

Focus, window raise and activation, bare pointer moves, and key or button releases that
clean up counted input are idempotent and not counted. A click cancelled or failed between its
press and release therefore reports `partial`, never `none`, so Node quarantines the target
instead of retrying a second activation. `setWindowRect` checks that
both position and size are settable before it sets either, so a non-resizable
window rejects without moving. A queued mutating request that is cancelled before
it starts reports `none`, a queued read or lifecycle command reports no `effect`,
and neither ever runs. A cancel for an id the helper does not hold also reports
`none` (a settled request already reported its effect). A new provider-side
mutation must bracket its platform call with the ledger and be listed in
`Driver.trackedMutations`.

## Capture

ScreenCaptureKit captures the application window whose frame agrees with the
tracked AX window and encodes
PNG output through ImageIO. A candidate must be an ordinary window (layer 0) whose
four edges are within 2 points of the AX frame, which absorbs rounding but not a
different window; a title match narrows the candidates first. The provider never
captures the nearest window of the application, such as a panel or another
document. Element screenshots crop the window image using the
matched AppKit display's backing scale factor. Retina output therefore reports
pixel dimensions and `scaleFactor` separately from point geometry.

Screen Recording permission is degradable. Without it, the helper does not
advertise screenshot capabilities, while AX and input automation can continue
when their own authority is present. An attempted native capture without
Screen Recording permission reports `capture-failed` with a permission
diagnostic. Missing or uncorrelated ScreenCaptureKit windows also report
`capture-failed` with `no-process-window`, `uncorrelated-window-geometry`, or
`ambiguous-window-geometry`. A correlated minimized or off-screen window,
or an element without a positive-area rectangle, reports
`unsupported-operation`. If a positive-area element rectangle cannot be
cropped to the resulting image, the helper reports `capture-failed`.

The provider does not implicitly restore or move a window to make capture pass.

## Privacy permissions and diagnostics

Inspect the exact verified helper without prompting:

```sh
desktop-driver doctor --platform macos --permissions
```

The versioned JSON reports:

- helper PID, parent PID, executable, and app bundle;
- Accessibility trust;
- PostEvent preflight state;
- Screen Recording preflight state;
- cdhash, signer, team identifier, and designated requirement when
  Security.framework exposes them;
- the login session: whether it is on the console, finished logging in, and
  locked, read from `CGSessionCopyCurrentDictionary`;
- whether each value is available and whether this mode can prompt for it.

Values that cannot be read are marked unavailable rather than inferred.
`PostEvent` is preflight-only in this mode and cannot be prompted.

Prompt deliberately and interactively:

```sh
desktop-driver doctor --platform macos --permissions --prompt
```

Only this mode may request Accessibility and Screen Recording access. Build,
resolve, ordinary doctor, handshake, self-test, stdio, and normal service
startup never request privacy permission. Restart the helper after changing
Screen Recording access.

V1 starts the helper directly as a child of Node. macOS can therefore attribute
privacy-sensitive work to Terminal, an IDE, or another responsible parent in
that process tree. Interpret `parentPid`, signing evidence, and all preflight
fields together. A `true` preflight value alone does not prove that the helper
bundle owns the grant.

A prior qualification experiment launched the helper app externally through
LaunchServices and gave that experimental process a distinct TCC identity. The
checked-in runtime does not use that path: it starts the helper directly from
Node. The experiment did not make AX window publication more reliable, so V1
retains direct spawn and defers a persistent broker until evidence demonstrates
an authority or reliability benefit. LaunchServices is still used normally
when the helper launches a target application.

First use `doctor --permissions` and determine which process macOS treats as the
responsible TCC subject. Only then, for manual reset-and-reprompt diagnosis of a
grant that actually belongs to the helper bundle, macOS supports:

```sh
tccutil reset Accessibility com.microsoft.fluentui-react-native.desktop-driver
tccutil reset ScreenCapture com.microsoft.fluentui-react-native.desktop-driver
tccutil reset PostEvent com.microsoft.fluentui-react-native.desktop-driver
```

Do not run these commands as a generic fix. A bundle-scoped reset affects only
the actual TCC subject; if responsibility belongs to Terminal, Node, or an IDE,
the commands above do not reset that grant. Resetting a parent application's
grant can affect unrelated automation, so follow the owning environment's
policy. Never edit `TCC.db`, disable SIP, or use undocumented responsibility
APIs.

## Tests

Run portable package checks:

```sh
yarn format
yarn lint
yarn build
yarn test
```

Run the real native build/cache/handshake/self-test contract:

```sh
FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand
```

Include stable-signature coverage:

```sh
FURN_NATIVE_DRIVER_TEST=1 \
FURN_DESKTOP_DRIVER_MACOS_SIGNING_IDENTITY="<identity>" \
  yarn test --runInBand
```

The Swift self-test covers framing, JSON, action value conversion without
posting input, input ledger and lock recovery,
capture scaling, snapshot normalization, AX diagnostics, CoreGraphics fallback
classification, custom AX action name parsing, permission and login-session diagnostics, hello identity, and
bounded observation: request validation, each truncation reason, a randomized
differential check against a reference model, record release and reuse, and the
`observe` and `releaseElements` commands. The Node native
contract additionally builds, verifies, reuses, and directly resolves the app;
starts the actual long-lived process; exercises malformed-frame recovery;
requires a run of 1,000 `probe` round trips to leave the process's resident
memory within 8 MiB (it grew by about 25 MiB before the autorelease pools); and
replays the self-test's observation samples through the protocol oracle that
checks every `observe` result.

Native contract tests do not prove TCC authority against a real app. Real
qualification must attach to a built React Native macOS application and cover
AX identity, authored interactions, secondary windows, Retina crops,
permission denial, helper restart, and ownership-safe cleanup.

## CI

Authoritative macOS automation uses a managed, self-hosted Apple Silicon Mac
with:

- an auto-logged-in Aqua user;
- a stable code-signing identity;
- Accessibility and PostEvent approval for the actual responsible process;
- an MDM PPPC policy where organization policy permits;
- serialized physical input;
- access-controlled evidence retention.

Do not run the helper through `sudo`, a daemon, or an SSH-only session.
Screen Recording can remain optional for non-capture tests when it cannot be
preauthorized; screenshot-required tests should report a capability skip.
Semantic or input tests must fail when their required authority is absent.

GitHub-hosted macOS smoke is useful regression signal, but it is not
authoritative proof of first-run or durable TCC authorization. The checked-in
package does not implement Developer ID/notarization release infrastructure or
managed PPPC deployment. Those items, clean-machine
install/upgrade/rollback, and explicit permission-revocation qualification
are tracked in
[microsoft/fluentui-react-native#4345](https://github.com/microsoft/fluentui-react-native/issues/4345).

## Troubleshooting

| Symptom                                       | Action                                                                                                   |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `no-verified-prebuilt`                        | Build once or restore the matching signed cache; `doctor` never builds                                   |
| Signature or designated-requirement mismatch  | Select the intended identity, rebuild, and do not mutate cached output                                   |
| Accessibility true but no real AX window      | Preserve diagnostics, restart/retry the app and helper, and do not accept an `AXApplication` placeholder |
| Physical input unavailable                    | Grant the actual responsible process Accessibility/PostEvent access and use a logged-in Aqua session     |
| Screen locked or session not on console       | Unlock or switch to the session, confirm `session` in `doctor --permissions`, and retry                  |
| Screen capture unavailable                    | Grant Screen & System Audio Recording, restart the helper, and rerun noninteractive doctor               |
| Ambiguous application or window               | Correct the registered identity or owner lease; never choose the first match                             |
| Input lock reports an abandoned owner         | Ensure the prior process is gone, use the verified helper's release mode, then retry                     |
| Element becomes stale after a Storybook reset | Resolve it again in the new preview generation                                                           |
| Unexpected extra window after a popup closes  | Read `failure-window-events.json` and `failure.png`; a focused `AXSheet` can be an app error overlay     |
| Activation is slow or fails                   | Check the `activate` journal entry's `method`, `elapsedMs`, and focused application                      |

See [Native helpers](../../references/native-helpers.md) for cache and
resolution policy, [CI integration](../../references/ci-integration.md) for
cross-platform gates, and [Security](../../references/security.md) for the
service trust boundary.

## Apple references

- [Inside Code Signing: Requirements](https://developer.apple.com/documentation/technotes/tn3127-inside-code-signing-requirements)
- [Accessibility API](https://developer.apple.com/documentation/applicationservices/axuielement)
- [Quartz Event Services](https://developer.apple.com/documentation/coregraphics/quartz-event-services)
- [ScreenCaptureKit](https://developer.apple.com/documentation/screencapturekit)
- [Resetting access to protected resources](https://developer.apple.com/documentation/xcode/resetting-access-to-protected-resources-in-macos)
- [Privacy Preferences Policy Control](https://developer.apple.com/documentation/devicemanagement/privacypreferencespolicycontrol)
