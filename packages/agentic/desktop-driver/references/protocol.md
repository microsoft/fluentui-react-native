---
id: desktop-driver.protocol
kind: instruction-reference
owner_paths:
  - packages/agentic/desktop-driver
---

# WebDriver contract

Desktop Driver is a W3C WebDriver Classic-compatible native desktop remote end.
It implements native application semantics rather than claiming browser
conformance.

V1 platform names are `macos` and `windows`. Endpoint names are `macos`,
`windows`, and `win32`.

## Sessions and targets

- Targets are registered by the server.
- Capabilities select one target with `furn:target`.
- Capabilities never carry executable paths, environment variables, helper
  selection, leases, or output directories.
- Exactly one active session may own a physical target.
- Commands are serialized per session and input operations share a global
  mutex.
- A target records whether the application was launched or attached.
- Deleting an attached session preserves the application.
- Cleanup uses exact process identity, never process-name matching.
- Renderer is optional for non-React-Native targets.
- A registered target may restrict `launchModes`; clients cannot override that policy.
- On a protected service, a session belongs to the grant that created it and
  every other grant sees it as nonexistent; see
  [the security model](security.md#protected-service).

Supported extension capabilities a request can set:

- `furn:target`: a non-empty string;
- `furn:endpoint`: a non-empty string;
- `furn:renderer`: a non-empty string;
- `furn:launchMode`: `launch` or `attach`;
- `furn:clickMode`: `physical`, `accessibility`, or `auto`;
- `furn:inputMode`: `accessible`, `physical`, or `compatibility` (the default).

The session returns `furn:clickMode`, `furn:endpoint`, `furn:features`, `furn:inputMode`,
`furn:launchMode`, `furn:renderer` (when the target has one), `furn:storybook`, and `furn:target`.

Capability matching implements W3C `alwaysMatch` and ordered `firstMatch`,
rejects duplicate merge keys, rejects an unknown or mistyped `furn:` capability with
`invalid argument` (a misspelled name never selects a default), and returns
`session not created` when no registered target can satisfy a candidate.
New Session accepts the `timeouts` capability name but does not apply its
value; set timeouts after creating the session.

`furn:inputMode` is fixed for the session and returned in its capabilities.
`accessible` permits accessibility clicks, named accessibility actions, and
semantic clears, and rejects keyboard, pointer, and wheel input before
dispatch. `physical` permits physical and accessibility input, but clears only
with keyboard input. `compatibility` preserves the previous behavior and leaves
mechanism choice to the host. A strict mode pins `furn:clickMode`; a conflicting
explicit click mode prevents session creation.

An authorized session may also return `furn:announcements` with the selected
reader, profile, maturity and supported capture modes. Only a negotiated
`ordered` mode adds `orderedAnnouncements` to `furn:features`. These are
response-only. The target's trusted configuration selects the provider; callers
use the [announcements operation](operations.md#announcements) rather than
requesting capture as a WebDriver capability.

## W3C routes

Implemented standard behavior:

- status and new/delete session;
- get/set timeouts;
- current window, handles, switching, closing, and rectangles;
- element lookup from a window or element;
- active element;
- element name, text, attribute, property, rectangle, enabled, selected, and
  displayed queries;
- click, clear, and send keys;
- perform and release actions;
- window and element screenshots;
- accessibility source.

Implemented `furn` extensions:

- `GET /session/{id}/furn/input`, returning the fixed input mode and counts of
  input deliveries by mechanism;
- `POST /session/{id}/element/{element-id}/furn/accessibility-action`, invoking
  one uniquely named action published by that element;
- `GET /session/{id}/furn/manifest`;
- `GET|POST /session/{id}/furn/story`;
- `POST /session/{id}/furn/story/reset`;
- `POST /session/{id}/furn/story/args`;
- `GET /session/{id}/furn/tree`;
- `GET /session/{id}/furn/window/{window-id}/tree`, reading a currently listed
  session window without selecting or activating it (`DesktopSessionClient.getWindowTree`);
- `GET /session/{id}/furn/window-events`, when the `windowEvents` feature is
  advertised in `furn:features`;
- `GET /session/{id}/furn/ops` and `POST /session/{id}/furn/ops/{name}`, the
  versioned agent operations described in [Agent operations](operations.md);
  they need the `boundedObservation` feature to observe.

`furn/window-events` returns the helper's bounded diagnostic timeline for the
session's application: recent window notifications (created, destroyed, focus,
main-window, minimize, activation) and recent helper commands on the same
monotonic clock, each with an `ageMs`. Live window events carry a descriptor
with role, subrole, title, frame, and the matching WindowServer window so
transient popups and sheets remain identifiable after they close. The log is
evidence for diagnosis only; window and element queries remain authoritative.

The explicit-window tree query refreshes the session's window list and refuses
an unlisted or closed ID with `no such window` before asking for its tree. It
does not change the selected window, native focus, input state, or preview
generation. Like `furn/tree`, it returns a full compact tree rather than a
budgeted agent observation; use agent operations for bounded observations.

Navigation, history, cookies, frames, prompts, printing, arbitrary JavaScript
execution, and new-window creation return `unsupported operation`. An element
shadow-root lookup does too; routes that address a shadow root by its own ID
and element CSS-value routes are not implemented and return `unknown command`.

## Timeouts

The Set Timeouts command accepts standard implicit, page-load, and script
values. A request is validated as a whole before any value is
applied: each value must be a safe integer of at least zero, and `script` may
also be `null`. A request with any invalid value changes nothing. An implicit-wait element search stops when the session is
deleted rather than running to its deadline. Native and Storybook operations
use driver-owned bounded deadlines rather than repurposing page-load semantics.

`DesktopTarget.launchTimeoutMs` is a positive bounded integer. The server's
deadline defaults to 120 seconds; an explicitly configured value is also
forwarded to the native launch request. Otherwise both native providers retain
their 90-second launch default within that server deadline.
Clients cannot override it through capabilities. A timed-out launch must
cancel and dispose causally owned processes before the target can be reused.

Every host operation receives an `AbortSignal`. On timeout, the server aborts
and waits for the host operation promise to settle before input release,
teardown, or a later command. This is only a Node-side guarantee: a provider
must not report settlement while its native side effects remain live. The
Windows UIA bounded mutation worker currently has an unqualified late-effect
case; do not treat its timeout response as proof that the operation settled.

## Elements and selectors

Public references use only the standard
`element-6066-11e4-a52e-4f735466cecf` key with session UUIDs. Native handles,
UIA runtime IDs, AX references, React tags, and HWNDs remain private.

Every element command validates native liveness. Story reset increments the
preview generation and invalidates preview elements while preserving live app
and Storybook chrome references.

Pointer and wheel actions may use WebDriver element origins. The server resolves
the public UUID, validates generation and liveness, and passes only the native
element ID to the host. Action coordinates (`x`, `y`) and wheel deltas (`deltaX`,
`deltaY`) must be finite numbers from `-2147483648` through `2147483647`, inclusive.
Fractions within the range are accepted. Invalid values return `invalid argument`
before the action sequence is dispatched.
If the native provider cannot resolve a pointer move or scroll against live
element or viewport geometry with positive area, the driver returns
`move target out of bounds` rather than guessing a destination.
On macOS, raw button presses, drags, scrolls and key presses also require a
verified live application lease for the destination or keyboard foreground.
An unowned or unproven target returns `element not interactable`; cleanup can
still release input the session already holds.

Portable lookup strategies:

| WebDriver strategy  | Native meaning                                     |
| ------------------- | -------------------------------------------------- |
| `accessibility id`  | Stable React Native `testID`/automation identifier |
| `tag name`          | Normalized accessibility role                      |
| `link text`         | Exact accessible name                              |
| `partial link text` | Partial accessible name                            |
| `-furn:text`        | Exact visible text, value, or accessible name      |

CSS and XPath are not redefined for non-DOM trees.

The `required` property and expectation report required-form state. Windows
and Win32 read UI Automation's `IsRequiredForForm` Boolean without provider
defaults. A provider that does not expose this state, including the current
macOS provider, returns `unsupported operation`, not `false`. Tree output
includes `states.required` only when the provider supplies a value.

The `helpText` property returns authoritative accessibility help text. Windows
and Win32 read UI Automation's `HelpText` without provider defaults, preserving
an explicitly empty string. Missing or unsupported help text, including on the
current macOS provider, returns `unsupported operation` instead of an empty value.

The `accessibilityActions` property (also readable as an attribute) lists the
action names the native accessibility tree publishes for an element, in provider
order, when `furn:features` advertises `accessibilityActions`. The macOS provider
reads `AXUIElementCopyActionNames` and lists an authored custom action, such as
`Toggle` or `Select`, by name without any provider handle, alongside any standard
actions the element publishes. An element that publishes none returns `[]`; hosts
without the feature, including Windows and Win32, return `unsupported operation`
rather than `[]`. The property only lists actions; it does not invoke them. The named-action
extension invokes one action by its unique published name; its request is
serialized with input and obeys the session's `furn:inputMode`.
What an element publishes depends on the renderer: React Native macOS Fabric
publishes every declared `accessibilityActions` entry by `name`, while Paper
publishes only entries that declare a `label` and lists them by that label
(`C-A11Y-007` in `accessibility.action-transport-evidence`).

## Errors

| Condition                                         | WebDriver error             |
| ------------------------------------------------- | --------------------------- |
| No valid grant on a protected service             | `unauthorized`              |
| Target cannot launch or attach                    | `session not created`       |
| Missing or closed session                         | `invalid session id`        |
| Missing or closed window                          | `no such window`            |
| Lookup does not resolve                           | `no such element`           |
| Retained native node is detached or replaced      | `stale element reference`   |
| Malformed locator                                 | `invalid selector`          |
| Disabled, unfocusable, or empty-bounds target     | `element not interactable`  |
| Another node owns the hit-tested point            | `element click intercepted` |
| Capture backend fails                             | `unable to capture screen`  |
| Deadline expires                                  | `timeout`                   |
| Capability, property, or operation is unavailable | `unsupported operation`     |
| Malformed percent-encoding in a path              | `invalid argument`          |
| Unknown `/furn/*` route                           | `unknown command`           |

New-window creation (`POST /window/new`) is `unsupported operation`. A request
the service refuses as a browser request, because of its `Origin`, Fetch
Metadata or `Host`, is HTTP 500 `unknown error` with a fixed message that does
not echo the header.

An intercepted click names the occluding element's role, name, and ID; an
external occluder names its owning application and process ID.

`unauthorized` is HTTP 401, with an empty stack trace, `WWW-Authenticate: Bearer`,
and `Connection: close`. Authentication failures use one fixed message that
does not distinguish a missing, malformed, revoked, or wrong grant. A caller
with a valid grant that lacks authority for a particular operation may get
a different message naming the requirement. A `session not created` for a target that already has a session carries
`data.reason: 'target-busy'`, and a protected service adds
`data.holder: { label, since }`. A quarantined target carries
`data.reason: 'target-quarantined'` and `data.quarantine` with its `id`,
`origin` (`command`, `provider`, `interrupted`, or `journal`), and the
recorded `application` incarnation, without the session id or the application
on a protected service. A mutation that a service with a
[settlement journal](service.md#persist-quarantines) cannot record before
dispatch fails with `data.reason: 'journal-unavailable'` and a settled `none`
effect; nothing was sent.

Error data may include bounded operation names, native diagnostic codes, and
artifact IDs. It must not expose unrestricted environment values, native
handles, or arbitrary physical paths.

On Windows, a lookup or tree read whose root remains live retries briefly when
a descendant disappears mid-read, such as a closing owned popup; only a
detached root reports `stale element reference`.

## Storybook readiness

Part of #4435. Successful selection/reset responses may include `diagnostics`
with fixed numeric preparation, HTTP completion, correlated-ready,
native-verification and marker-poll observations, authenticated hello/connection
counts, and the native-verified application PID/start time. Providers fill an
optional local `StoryProviderContext.diagnostics`; it is never sent to the
runtime. The service allowlists finite nonnegative numbers before returning
them. These observations are not authenticated marker fields, are not part of
context identity, and never authorize readiness or recovery. In particular,
hello counts are not JavaScript initialization counts.

When a target provides a `StoryOrchestrator`, the consumer validates:

- instance, target, endpoint, and catalog identity;
- a private bridge nonce;
- request and run IDs;
- portable-plan digest;
- preview generation;
- the native story-root marker.

Only the authenticated runtime bridge can complete or fail selection. Every
test receives a new run ID and keyed preview remount.

## Results and capabilities

Run status is `passed`, `failed`, or `incomplete`. Individual tests distinguish:

- `passed`;
- `failed`;
- `skipped`;
- `timed-out`;
- `cancelled`;
- `infrastructure-error`.

Steps record status, duration, error, and artifact references. Unsupported
required capabilities skip explicitly. An unavailable native property never
becomes a false-shaped passing assertion.

See [Test integration](test-integration.md) for plan and result usage,
[Service integration](service.md) for target registration, and
[native/PROTOCOL.md](../native/PROTOCOL.md) for the private Node/helper
transport.
