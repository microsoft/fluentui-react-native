---
id: desktop-driver.remaining-work
kind: instruction-reference
owner_paths:
  - packages/agentic/desktop-driver
---

# Agent efficiency and ergonomics: implementation plan

**Status:** Implementation in progress. Reporter modes (section 5) have been
implemented in the three JavaScript packages, and the Node timeout boundary
now waits for an aborted host operation to settle. Failed and cancelled
mutations are settled: providers report an `effect`, and the service
quarantines a target whose mutation may have landed. Both helpers report it
through an effect ledger, and the Windows helper also fails closed on unsettled
UI Automation mutations. Bounded observation is implemented in the Node host, the
fake host, and both native helpers, and the driver service serves the read
operations `observe`, `find`, and `journal` ([Agent operations](operations.md)).
A service given a
`DesktopAuthority` now requires a grant on every route and scopes sessions and
targets per grant ([security](security.md#protected-service)). Controller
lifecycle work has started: grant revocation drains opening and active sessions,
cancels active host work, rejects queued requests after re-authentication, and
waits for native settlement before teardown. Lease expiry/reconnect,
ownership ledgers, status/stop/recovery, cross-service claims, and supervisor
wiring remain. The `act`, `check`, `sequence`, `capture`, and `artifact`
operations exist and are exercised against macOS Calculator and the plain
Win32 fixture (M4). The `stories` and `story` operations list and render
Storybook stories. The MCP adapter exposes the
operations as six tools, exercised over stdio through `desktop-test serve
--agent` on both OSes (M5); `desktop_story` is qualified live against the macOS
Fabric Storybook app through `storybook driver --agent`, and on Windows Fabric
and Win32 Paper, which also passed the M3 real-app observation checks. Windows
fixture
operation and capture checks cover 100% and 150% scale; the React Native
renderer lanes remain. MR
has Windows/PowerShell pipe qualification; GitHub Actions rendering and
console-interrupt coverage remain. M3 is complete; the other milestones
remain open unless marked below.
Real-application qualification covers only the recorded M3 observation checks
and Storybook agent paths.
Planning baseline: `c84acb741`, 2026-11-02.

**Delivery status:** This branch is explicitly work in progress. A draft PR and
portable safety fixes may land before complete native qualification. Full
submission still requires the shared architecture and separate macOS, Windows
Fabric, and Win32 Paper evidence for the changed surfaces. Do not describe a
macOS-only or capability-skipped result as cross-platform parity.
The [current status](current-status.md) owns the capability summary and the
latest result per endpoint; the sections below retain outstanding delivery work
and prior evidence.

This is the canonical open-work plan under R-PKGDOC-009. Each milestone states
its outcome and completion condition. As implementation lands, move durable
contracts into the owning references and remove completed work here.

## Screen-reader announcement capture

[Infrastructure #4549](https://github.com/microsoft/fluentui-react-native/issues/4549)
tracks the remaining work for [announcement capture](operations.md#announcements):
run the foreground-loss regression live with NVDA
([#4550](https://github.com/microsoft/fluentui-react-native/issues/4550)), requalify the signed
VoiceOver fixture, qualify the beta [Narrator Speech Recap](../native/windows/README.md#narrator-speech-recap)
profile end to end at Narrator's integrity and beyond a local console session
([#4548](https://github.com/microsoft/fluentui-react-native/issues/4548)),
and qualify protected
WDIO and MCP consumers on real desktop endpoints. The current tagged fixtures
do not establish renderer parity or general application capture.

## 1. Architecture decision

### macOS activation and popup polling

Part of #4435. The 2026-11-12 refresh-reduction work deliberately leaves
activation semantics unchanged. Its bounded timing observations are in the
"Story selection and refresh reduction" and "Visual flash claims" sections of
`@fluentui-react-native/storybook-desktop/references/current-status.md`.

Source trace: the W3C click path activates before its server-side hit test.
The operation click path conditionally raises an externally obscured target and
rechecks; in-window obstruction remains a no-effect refusal. The native
physical-click provider independently activates under its physical-input scope,
rereads the target, and verifies ownership of the click point. These are
separate postconditions, not interchangeable duplicate calls: removing the
server activation can move hit-testing before foreground establishment, and
removing the provider activation assumes ownership cannot change between
commands and weakens callers that use the provider independently. macOS
activation sets main/raise attributes even when already frontmost, and the menu
test helper `inWindowWith` calls activating `switchToWindow` while polling each
candidate window and restoring its owner. Both are plausible flashing
contributors, not established visual causes.

Measure activating menu/popup polling before changing it. Trial explicitly
non-activating, window-scoped reads rather than silently changing
`switchToWindow`. Separately, skipping a raise requires fresh foreground,
main-window, and visibility evidence within the provider's physical-input
scope. Neither recent server activation nor an acknowledged AX request alone
proves that postcondition. Preserve independent provider callers, real
occlusion refusal, hit-testing, focus, cancellation, and input serialization.

Completion requires paired target-window recordings and matching physical,
accessibility, popup, and multiwindow qualification on both macOS renderers,
compatible with the concurrent physical-input corrections. No implementation
or flashing reduction is claimed by this measurement-only decision.

### Shared operation architecture

**Build an MCP-first agent interface over a transport-neutral operation layer
inside the existing driver service. Keep the CLI as a thin secondary client.
Do not create another permanent daemon.**

The long-term investment is the common operation, observation, identity, and
lifecycle contracts, not a larger collection of commands. MCP supplies tool
discovery, structured input, cancellation, progress, and optional images;
programmatic and shell clients reuse the same implementation. MCP does not
inherently save tokens: measure its tool-definition overhead as well as its
results.

The optional **desktop-mcp** package uses the official TypeScript MCP SDK.
This keeps MCP dependencies and protocol releases outside the driver/native/WDIO
dependency path. **desktop-driver-mcp** is a deprecated driver-only compatibility
shim. Use strict Zod schemas, inferred types, and JSON Schema conversion; declare
direct dependencies in the owning package.

```text
MCP stdio adapter       CLI adapter       typed agent client       WDIO
         \                  |                   /                   |
          shared, versioned operation contract                     |
                         |                                          |
               client-neutral driver service <--- W3C compatibility |
                         |
           SessionManager: authority, queues, refs, outcomes
                         |
                     DesktopHost
                   /             \
          macOS AX helper      Windows UIA helper

desktop-test: trusted configuration, process lifecycle, connection grants
storybook-desktop: optional story context and authenticated orchestration
```

The MCP adapter connects to an already provisioned service. It does not select
executables, build helpers, launch a supervisor, become the native helper's
responsible parent, or own application cleanup. Embedders can supply the
service directly; desktop-test is the supported supervisor, not a dependency
of the driver.

**Rejected alternatives:**

- A CLI-first command engine followed by a separate MCP implementation:
  duplicates contracts and preserves the script-writing interaction loop.
- Driver tools hosted exclusively inside Storybook's upstream MCP server:
  couples generic automation to a React Native consumer.
- A new per-user broker owning another helper/session pool: duplicates
  authority and changes process, permission, and recovery boundaries.
- A generic shell/evaluate tool or one unconstrained command dispatcher:
  bypasses bounded schemas, target policy, and discoverability.

Storybook's existing documentation MCP may coexist, but it is not the driver
control plane. Its programmatic mutations must participate in driver ownership
and serialization when an agent controls the target.

## 2. Evidence that changes the research recommendations

The earlier capability research provides useful recorded macOS measurements,
not a Windows benchmark or a live comparison with agent-device. Approximately
14k tokens for stored trees versus 700 for a compact projection is a formatting
opportunity, not a delivered performance result. Stored failure trees also
overrepresent failure-time UI.

Source review corrects or qualifies several assumptions:

| Finding                                                                                                                                                                                                                                                                    | Consequence                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| The [agent API](../src/agent/DesktopAgent.ts) already forwards `launchMode`; the CLI omits it.                                                                                                                                                                             | Fix CLI policy/connection handling without inventing a missing programmatic option.               |
| Agent description fetches a full tree before projection; programmatic scope defaults to the current-window tree, while CLI scope defaults to story.                                                                                                                        | Add a distinct bounded observation contract with explicit window/application/context scope.       |
| Agent lookup uses first-match selection and eagerly requests `selected`, which native controls may not support.                                                                                                                                                            | Strict ambiguity and supported-state results must be tested with realistic fake-host states.      |
| Generic installed targets and optional renderer metadata already exist. Windows can attach using exact executable/AUMID and title identity.                                                                                                                                | Extend existing application-neutral seams; do not require a Storybook lease file for every app.   |
| The [timeout wrapper](../src/protocol/timeouts.ts) waits for the host promise to settle after aborting it. Windows [bounded UIA calls](../native/windows/src/automation.cpp) can leave a provider worker running after a timeout; the helper fences an unsettled mutation. | Qualify native settlement and uncertain side effects before expanding persistent agent mutations. |
| Both providers collect before agent-side projection; retained element records are unsuitable for unlimited repeated observations.                                                                                                                                          | Budget native work and retained identities, not just output bytes.                                |
| Existing semantic activation already uses several AX actions/UIA patterns.                                                                                                                                                                                                 | Add explicit discovery and selection, not a duplicate implementation of all activation.           |
| The desktop-test `--json` option prints the complete run result and still writes human progress to stderr; storybook-desktop has no structured mode.                                                                                                                       | Add bounded reporter modes shared by all three CLIs (section 5).                                  |

These are source-inspected concerns, not newly reproduced native failures.
Milestones below require matching-OS experiments, including late application
effects after timeout. Fake-host agreement is insufficient.

## 3. Authority, session lifetime, and recovery

### One controller and one execution path

Keep the existing SessionManager as the sole reservation, native-session,
element, and command authority. An agent controller adds bounded caches,
operation outcomes, and a lease to an ordinary service session; it does not
create a second native session beside WDIO.

Use one catalog of operation schemas, effect classes, capabilities, defaults,
limits, and results. Put execution beside service/session state. The MCP
adapter, CLI, typed client, and any W3C extensions call those same executors.
Expose the proposed named-operation route family
`POST /session/<id>/furn/ops/<operation>` with a versioned, strictly validated
envelope; do not turn it into arbitrary script execution. The new internal
operation layer owns schemas and executors, while the existing public
`/agent` entry point remains the client/compatibility facade.
Keep existing W3C and public agent contracts available through explicit
compatibility adapters; do not silently change result shapes or reinterpret
unsupported values as false.

Extend exclusive claims across independently started services targeting the
same verified application. Claims bind canonical application/process
incarnation, not merely a user-chosen target alias. WDIO and agent conflicts
return a bounded `busy` result; neither silently steals the other's target.
Physical input retains its existing cross-process serialization.

### Authentication and trusted discovery

The new agent-enabled service must authorize session creation and **all routes
addressing protected sessions, including ordinary W3C routes**. Protecting only
new operation endpoints would leave a bypass. An agent capability flag or MCP
tool annotation is not authorization.

The trusted supervisor supplies a versioned connection descriptor and scoped
grants through owner-only state. The usual stdio adapter is the MCP client's
child, not the supervisor's, so it cannot assume inherited credentials.
Embedders that actually co-launch clients may use inherited channels instead.
Validate service nonce, process incarnation, ownership, and actual permissions:
a 0700 directory and 0600 file on macOS; an explicitly validated user-scoped
Windows DACL. Implement Windows creation/validation through a native ownership
adapter rather than assuming Node can set DACLs. Reject unsafe links or
permissions. Bind grants to the intended interactive session; do not claim
logon-session file isolation without implementing it.

The trust boundary excludes other OS users and accidental cross-client access;
it does not isolate mutually hostile processes running as the same user or
protect against administrators. Pass grants to trusted WDIO workers through
supervisor-controlled transport configuration, never capabilities or logs.

Keep credentials, helper paths, executables, arbitrary hosts, artifact roots,
environment values, and lease-file paths out of model-visible tool schemas.
Tools select only registered, approved target IDs. Keep loopback binding and
browser-origin rejection. Existing non-agent deployments may retain their
documented mode, but a protected target cannot downgrade through a legacy
client or an alternate route.

### Lifecycle policy

- Prefer attach for externally owned targets. Launch requires a registered
  launch-enabled policy and an explicit request; never fall back to launch
  after attachment fails.
- Move lease creation to the trusted application launch/attachment path, not
  to a test command. Preserve descriptor-based native attachment where valid.
- Separate application ownership, workload claims, controller leases, and
  transport connections. A CLI invocation can end without deleting its
  explicitly retained controller session.
- Idle expiry is implemented for grant sessions: ten minutes by default, set
  by the operator's `idleSessionTimeoutMs`. The owner chose that every request
  of the owning grant renews it, so a client polling a session keeps it; a
  transport heartbeat (M5) must not. The proposed thirty-second reconnect
  grace waits for the M5 transport. Final defaults require measurement.
- Disconnect, expiry, and shutdown drain or quarantine work before releasing
  authority. Reconnection requires the same grant and service incarnation;
  service restart never resurrects old references.
- Add supervisor-owned status, stop, and recovery operations. Record PID,
  process start, executable identity, and causal ownership. Reclaim only a
  provably dead workload claim under exclusive locking and identity comparison.
- Preserve attached applications. On macOS, track child groups and
  LaunchServices-launched applications separately. On Windows, use native
  helper-managed Job Objects for assignable unpackaged trees that the helper
  actually launches, with verified explicit cleanup or launch rejection
  otherwise. Other supervisor-owned services require their own recorded
  process-instance cleanup; Node cannot create Job Objects by assumption.
  Never absorb attached apps, assume packaged activation belongs to a job, or
  bypass nested-job restrictions.
- Do not promise immediate cleanup after an uncatchable supervisor death.
  Report incomplete ownership and perform exact-ledger recovery on the next
  trusted start. A new detached watchdog is outside this branch.

### Cancellation and uncertain mutations

Distinguish a caller's response deadline from native settlement. After
dispatch, report whether the operation completed, was rejected before effects,
or has an **indeterminate** outcome. Dispatch completion is not proof that an
application assertion passed.

If settlement cannot be established, quarantine the **target/session**, not
just the affected element. Keep its reservation, block further mutations on
every route, and preserve affected input exclusion until safe recovery.
Record a minimal redacted in-flight disposition before dispatch so a process
restart cannot erase uncertainty. Pin unresolved records until settled; journal
quotas must fail closed rather than evict the only recovery evidence.

Request IDs allow retrieval of known outcomes; they do not make UI actions
idempotent. Never automatically replay an ambiguous click, key sequence, or
UIA call. Killing the helper does not retract input already delivered to an
application. An attached application must not be terminated just to clear
quarantine. An explicit trusted `recover` operation, keyed to application
incarnation and request ID, requires established native settlement/input
recovery plus authoritative re-observation, or verified exit of that exact
application incarnation. Helper exit and key release alone do not prove a
delivered UIA/AX mutation cannot complete later. If safety cannot be established,
keep the target quarantined and explain the required operator intervention.

## 4. Bounded observations and safe actions

### Model-facing operation families

Keep five core tool families and one optional story tool; do not generate a
tool per story, control, or native pattern. `@fluentui-react-native/desktop-mcp`
implements all six over the [agent operations](operations.md); the deprecated
`desktop-driver-mcp` shim forwards them in driver-only mode. `desktop_story`
is always listed; a target without a story orchestrator reports its operations
unavailable with `stories-unsupported`. Story args and story-scoped
observation remain.

| Family            | Purpose                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------- |
| `desktop_session` | List approved targets; open, inspect, reconnect, or close a controller.                                        |
| `desktop_observe` | Compact observation, scoped search, element details, pagination/deltas, and bounded diagnostic-resource reads. |
| `desktop_act`     | Bounded actions with optional checks/waits and a closing observation.                                          |
| `desktop_check`   | Authoritative predicates, optionally waiting with a deadline.                                                  |
| `desktop_capture` | Confined window/element evidence; capped image preview only when requested.                                    |
| `desktop_story`   | Optional catalog/context operations only when an orchestrator is registered.                                   |

Expose schemas and results consistently through all adapters. Reject unknown
fields and oversized requests. MCP cancellation/progress must reach the common
operation lifecycle; stdout carries protocol only. Use resources for optional
detail with a bounded text fallback for clients without resource support.
Event tails, capabilities, catalogs, and journal detail are paged resources;
the observation tool's explicitly typed resource-read variant supplies that
fallback. Avoid returning the full tree twice in text and structured content.

Every result carries schema version, request ID, session/application
incarnation, and bounded provenance/diagnostics. Keep mutation disposition
(`applied`, `rejected`, `indeterminate`) separate from predicate status
(`passed`, `failed`, `unsupported`, `inconclusive`, `timed-out`, `cancelled`).
For example, an incomplete search produces an inconclusive absence check, and
a delivered click does not by itself produce a passed application assertion.

### Observation contract

Window and subtree observation, the compact outline, budgets enforced inside
native traversal and again at projection, per-node supported and unsupported
states, sample IDs, completeness and truncation reasons, `find` outcomes that
never prove absence or uniqueness from an incomplete search, and the refusal to
substitute the unbounded `tree` are implemented
([Agent operations](operations.md)). Open:

- Application scope that explicitly groups a bounded set of windows, and story
  scope from a registered context root without hard-coded test-ID suffixes.
  Unsupported context scope must be an error, not an empty successful
  observation.
- Visited-node and time budgets tuned independently on AX and UIA from real
  applications. The defaults (100 nodes, 12 KiB, 3 s, 1,500 visited) are
  placeholders until then, and a deadline prevents more work but cannot
  guarantee that an OS provider call is interruptible.
- Selector-based mutation that requires proven uniqueness within the declared
  scope and otherwise returns bounded candidates and asks for narrowing (M4).
  Artifact links are not an escape hatch for unlimited collection.

### References, paging, and deltas

References that bind native element identity, application incarnation, window,
and the preview-region epoch; that survive new reads of unchanged elements; that
expire with a replaced preview region but not application chrome or other
windows; and that release agent-only provider records while preserving live W3C
ones are implemented ([Agent operations](operations.md)). A stale reference is
never rebuilt from a label, path, or first match, and a reference is never
reissued. Open:

- Revalidating liveness, ownership, capability, and action preconditions
  immediately before dispatch, with role/name fingerprints as preconditions
  rather than identity proofs (M4).
- Qualifying provider identity recycling, including indistinguishable
  replacement controls, on both OSes. Where lifetime identity cannot be
  established, report that stable reference use is unsupported rather than
  substituting a replacement.
- Paging only within bounded immutable observation caches: expanding an
  unvisited frontier produces another sample, not a falsely consistent
  continuation. Deltas require retained, matching scope and projection bases;
  lost bases return an explicit fresh snapshot, and omitted or truncated nodes
  are never reported as deleted. Epoch-scoped cursors for event tails report
  overflow.
- Bounding the helper's record cache together with Node's (10,000 records on
  macOS; the Windows capacity is in section 7) and proving a retained-memory
  plateau.

### Actions, waits, and fidelity

Separate physical, hit-tested `click` from semantic `activate`/`perform`.
Report the mechanism actually used. Preserve existing W3C `auto` behavior
without counting semantic fallback as physical-input qualification.

Offer portable desired-state actions only where their native mapping is
verified. AX custom actions use opaque tickets bound to the exact element and
native action identity; display labels are not unique action IDs. UIA patterns
are not assumed to be equivalent to similarly named AX actions. Unsupported
actions remain explicit.

Allow a short, server-capped action/check/wait sequence under one session queue
turn, stopping on failure or uncertainty and returning per-step outcomes plus
one bounded final observation. This is not rollback or an atomic transaction
against human input. Release physical-input locks after input settles, not
while waiting for application state.

Wait by authoritative query, waking on native notifications with bounded
polling fallback. Subscribe before checking to avoid missed notifications.
Events are advisory: they neither satisfy assertions nor prove freshness.

Capture defaults to an artifact ID, with window/ref scope, capture interval,
coordinate-space, scale, and renderer/runtime provenance where applicable.
Optional downscaled previews have pixel/byte caps. Never infer input
coordinates from a stale screenshot.

## 5. Reporter modes and machine-readable CLI output

**Add explicit reporter modes to desktop-test, storybook-desktop, and the
driver CLI.** For agents, most of the savings come from bounded summaries and
quiet structured streams, not from JSON syntax. Lifecycle, build, and suite
execution remain shell commands in this branch, outside the MCP tool families,
so their output is the agent interface for those workflows. The same renderer
seam allows later human CLI improvements without changing collection,
journals, or results.

### Baseline before MR

- desktop-test `--json` moves the human presenter to stderr and, at exit,
  prints the complete `run.json` result to stdout. `serve --json` prints one
  readiness document. `test --list` always prints indented JSON.
- storybook-desktop has no structured mode. Some commands always print
  indented JSON (`instance`, `build-driver`, `test --list`); others print
  prose. Its `test --reporter spec|tap|dot` option already selects the Node
  test reporter for worker processes.
- The driver CLI always prints indented JSON.
- `reporting.console` (`auto`, `plain`, `github-actions`) can be set only in
  configuration.
- Every collector run already writes the authoritative `events.jsonl`,
  `run.json`, `junit.xml`, and command logs.

### Measured opportunity

These figures are an offline projection of 80 recorded Storybook run
directories under `apps/storybook/artifacts/desktop`, tokenized with o200k.
The human row approximates the current non-verbose presenter, including
worker-log replay. Stream and summary rows are prototype projections, not
implemented output.

| Output shape                                      | Lifecycle (38 runs), median/max | 1–8 tests (36 runs), median/max | 110–243 tests (6 runs), median/max |
| ------------------------------------------------- | ------------------------------- | ------------------------------- | ---------------------------------- |
| Human console                                     | 352 / 37,020                    | 1,776 / 6,006                   | 39,234 / 61,549                    |
| Current `--json` stdout (complete compact result) | 215 / 915                       | 1,313 / 9,257                   | 35,335 / 38,260                    |
| Complete journal as NDJSON                        | 1,681 / 64,588                  | 10,077 / 32,860                 | 340,688 / 442,676                  |
| Every test result as NDJSON                       | 126 / 236                       | 1,282 / 9,625                   | 41,562 / 47,288                    |
| Milestones plus at most 25 problems               | 57 / 138                        | 285 / 402                       | 297 / 1,391                        |
| Bounded terminal summary                          | 214 / 301                       | 279 / 382                       | 302 / 395                          |

- The current `--json` mode still writes the human stream to stderr. An agent
  shell that captures both streams receives more text than in plain mode:
  about 78k tokens for the recorded 243-test run. Structured modes must
  suppress human presentation.
- For large runs, a bounded summary with artifact paths is about 100 times
  smaller than either current output and remains nearly constant as suites
  grow. Agents read `run.json`, `events.jsonl`, or logs only for failures they
  are investigating.
- NDJSON that streams every test costs as much as prose. Its value is
  liveness, early failure detection, cancellation, and machine consumers, so
  the default stream contains only milestones and capped problems.
- On these results, compact JSON used 25% fewer tokens than two-space
  indentation; on the earlier stored trees it used 45% fewer.

### Mode contract

Use one `--reporter <mode>` option in all three CLIs and keep `--json` as an
alias for `--reporter json`. Resolve the mode from the flag, then
`DESKTOP_REPORTER`, then configuration, then `auto`. Do not try to detect
whether the caller is an agent.

| Mode                      | stdout                                                                                                                                                                                            | stderr                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `auto` (default)          | `github-actions` when `GITHUB_ACTIONS=true`; otherwise `plain`. A future interactive renderer may be selected only for a TTY.                                                                     | Current diagnostics                                                 |
| `plain`, `github-actions` | Existing human renderers. `reporting.console` remains a compatible configuration source.                                                                                                          | Current diagnostics                                                 |
| `json`                    | Exactly one compact document at exit. Long-lived commands (`serve`, Storybook `driver` and `server`) print one readiness document instead and nothing afterward.                                  | Empty, except for failures before mode resolution or loss of stdout |
| `ndjson`                  | Compact LF-terminated records. A run ends with exactly one `terminal` record, identical to the `json` document. A failure before a run starts emits only its `error` record, identical to `json`. | Same as `json`                                                      |

`--events <milestones|progress|all>` applies to `ndjson`; the default is
`milestones`:

- `milestones`: run start (run ID and artifact root), service and phase scope
  boundaries, readiness and service failures, warning and error diagnostics,
  and non-passing test results up to a server-side cap, followed by a
  suppressed-count record.
- `progress`: adds every test start and result, worker scopes, and artifacts.
- `all`: a bounded projection of every canonical event, including command
  output.

Records project the canonical events; they are not a second event model. Each
record carries the schema version, record type, run ID, arrival sequence, and
the source `eventId` or `failureId` that locates the complete record in
`events.jsonl` or `run.json`. Truncate text with explicit omission markers.
Stacks and command output stay in artifacts except at `all`.

The run summary contains status, counts, duration, endpoint and renderer
context, and bounded problem lists: test ID, title, status, failure ID, and a
short message or reason; infrastructure, cleanup, and reporting failures;
unfinished selected work; and deduplicated skip or unsupported reasons. It also
includes omission counts and absolute paths to `run.json`, `events.jsonl`,
`junit.xml`, and the command-log directory. It never inlines the complete
result. Proposed initial limits are 10 problems, 500 characters per message,
and 4 KiB per document; ratify them in M0 and enforce them in tests.

Usage, configuration, unknown-target, busy, attach-only, unsupported, and
internal failures produce a structured `error` record with a stable code,
message, and optional hint. Resolve the reporter mode before command parsing
and override Commander's exit and output handling so parse errors cannot
corrupt stdout. Preserve current exit codes: 0 for passed or optional skipped
runs and 1 otherwise. Structured status is authoritative; change exit codes
only after a separate compatibility review.

Write UTF-8 without a BOM and use LF line endings on every OS, including
Windows consoles and PowerShell pipelines. Apply existing redaction before
rendering. If the consumer closes stdout, stop presenting and record a
reporting diagnostic instead of a test or infrastructure failure. The journal
and result files remain complete. Flush before exit. SIGINT and SIGTERM produce
a terminal record with `cancelled` or `incomplete` status.

### Ownership and delegation

| Owner             | Responsibility                                                                                                                                                                                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| desktop-driver    | Lowest shared CLI primitives: mode resolution, compact framing, error records and codes, and compact projection of driver operation results, exported through an explicit subpath rather than a barrel.                                                                                                                                                                 |
| desktop-test      | Separate `DesktopRunReporter` state reduction from presentation behind a renderer interface. Implement `plain`, `github-actions`, `json`, and `ndjson` renderers plus run-summary and record projections, using Zod schemas and generated JSON Schema.                                                                                                                  |
| storybook-desktop | Adopt the global option and renderers. Have commands (`manifest`, `instance`, `test`, `smoke`, `build-driver`) return typed results for the renderer instead of writing ad hoc prose or indented JSON. Rename the Node runner option to `--test-reporter`. For one deprecation cycle, accept `--reporter spec\|tap\|dot` with a warning; the value sets do not overlap. |
| desktop-mcp       | Return structured tool results directly and never parse CLI output. When an operation reports progress, reuse the milestone record shape.                                                                                                                                                                                                                               |

Only the owning collector renders. Delegated producers keep emitting events and
ignore the reporter mode for presentation, so nested CLIs never render twice.
Their compatibility record (`{ runId, delegated, exitCode }`) remains a
captured output event.

Renderers only present output. They cannot change status, drop journal
records, or block producers. Keep the existing bounded presentation queue. A
later interactive renderer belongs behind this seam: live progress, collapsed
passing tests, and color only on a TTY when `NO_COLOR` is unset. It requires no
collector or result changes.

### Compatibility and agent guidance

`desktop-test --json` will print the bounded summary, with a link to
`run.json`, instead of the complete result. In this repository, only the
delegated desktop-test contract and the `serve --json` documentation consume
the current output. The package is published, so describe the change in its
changeset and update `desktop-test.commands` and `desktop-test.reporting`.

Under `auto`, the driver CLI keeps indented JSON until a documented breaking
change introduces a human renderer. `--json` provides compact output
immediately. `--list` output follows the selected mode and remains indented
JSON under `auto`.

Update the desktop-testing and Storybook development skills, plus package
AGENTS and README entry points. Direct agents to use `--json` or
`DESKTOP_REPORTER=json` and to read artifacts from the returned paths only when
needed.

## 6. Generic applications and package ownership

Do not rename the package or replace its existing endpoint contract merely to
generalize it. Separate OS/provider identity from optional runtime metadata;
keep current endpoint/renderer capabilities as compatibility aliases. Additive
metadata must not silently change FDR1 hello names.

Use native automation ID, role, name, text, and ancestor/window scope;
`testId` remains a compatible alias. Expose native roles when normalization
would lose useful distinctions. Generic readiness is an exact live window
and an optional native predicate, not React or Storybook readiness.

Acquire only a registered application with an explicit, unambiguous primary
window policy. After acquisition, follow verified process/window identity
through title changes. Cross-process popups require a declared, verified
ownership relationship; generic support does not authorize system dialogs or
arbitrary desktop discovery.

Prove the architecture before PR with a small AppKit fixture and a plain native
Win32 fixture without React Native. This establishes a bounded supported
surface, not universal Electron, WebView, WinUI, WPF, or custom-canvas coverage.

| Owner                     | Planned responsibility                                                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| desktop-driver            | Shared contracts/executors, sessions, observation/ref caches, clients, native capabilities, artifacts, foundational journal, CLI output primitives.                 |
| desktop-mcp               | Official-SDK stdio adapter, discovery, progress/cancellation, and bounded resources/images; delegates workloads to the supervisor.                                  |
| desktop-test              | Trusted descriptors/grants, installed targets, ownership ledger, claims, lease production, stop/recovery, aggregate outcomes, reporter renderers and run summaries. |
| storybook-desktop         | Optional context/catalog adapter, readiness, serialized programmatic navigation, consumer CLI integration and reporter-mode adoption.                               |
| storybook-desktop-runtime | Change only if authenticated context freshness requires it; do not move native authority into the app.                                                              |

Source ownership follows [contributing](contributing.md),
`@fluentui-react-native/desktop-test/references/contributing.md`, and
`@fluentui-react-native/storybook-desktop/references/contributing.md`.

## 7. Windows is a required implementation, not an adapter-only port

The [Windows provider](../native/windows/README.md) is shared, but Windows
Fabric and Win32 Paper retain distinct app/runtime behavior and qualification.

| Work area                | Source owner                                                            | Remaining evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Incremental UIA reads    | `native/windows/src/automation.cpp` and `native/windows/src/driver.cpp` | `observe` is implemented ([contract](../native/windows/README.md#bounded-observation)): it pages siblings one call at a time, so every budget applies mid-level, and a 10,000-item fixture tree returns a 5,000-node partial sample. Remaining: `tree` and `find` still cache the whole subtree and fail `tree-too-large`, incomplete searches must never authorize unique mutation. `observe` has paged real React Native trees ([M3](#m3-implement-bounded-native-observations-and-identities-on-both-oses)).                                                                                                                                                                                                                                                                                                                                                                      |
| Identity and reclamation | UIA records, window/process records, SessionManager                     | Windows implemented ([contract](../native/windows/README.md#element-identity-and-retention)), including pinned `observe` records and `releaseElements`. Remaining: macOS token-recycling evidence (ids are never reused and actions check the pid and role; fingerprints wait on it), and PID reuse against a real application. Real React Native sessions on Windows Fabric and Win32 Paper reached a retention plateau ([M3](#m3-implement-bounded-native-observations-and-identities-on-both-oses)). The React Native Test App's React, Debug, and System menu-bar items on Windows Fabric get a new reference on every read; each idle `delta` reports them as removed and added (about 200 tokens). Reference reuse requires a matching UIA runtime identity, but the cause of this churn is unconfirmed. Confirm their runtime identity before choosing a stable fallback key. |
| Actions and settlement   | UIA mutation worker and FDR1 dispatch                                   | Windows implemented ([contract](../native/windows/README.md#unsettled-mutations), [effects](../native/windows/README.md#mutation-effects)) and qualified against the stuck and hung Win32 fixture, directly and behind a protected service. Remaining: quarantine persistence and the trusted `recover` operation (M2), re-observing application effects after a late completion, a genuinely hung React Native app, and real UIA failures to confirm which provider errors are safe to classify as `none`.                                                                                                                                                                                                                                                                                                                                                                          |
| Input authority          | `native/windows/src/input.cpp` and application activation               | Windows implemented ([contract](../native/windows/README.md#input-authority)), and the Win32 Paper smoke passed physical pointer and keyboard actions. Activation re-attaches to a changed foreground holder, and a refusal names the holder and its cause ([#4441](https://github.com/microsoft/fluentui-react-native/issues/4441)); the cause classification is self-tested, but a live Windows Fabric physical click has not been rerun. Remaining: that rerun, live lock, RDP disconnect, and elevation transitions (the self-test injects them), a `uiAccess` decision, delivery evidence for `SendInput` beyond its return value, and foreground matching that is finer than the owning process.                                                                                                                                                                               |
| Events                   | UIA MTA worker and bounded event dispatch                               | Windows implemented with `WinEvent` hooks ([contract](../native/windows/README.md#window-events-and-identity)): callbacks enqueue on a dedicated thread without provider calls, overflow is bounded, and `IsWindow` polling is the fallback. Remaining: event delivery across integrity levels, same-class handle recycling whose destroy event is lost, and UIA structure-change events (not used).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Application ownership    | `native/windows/src/application.cpp` and trusted supervisor             | Implemented ([F10-W](https://github.com/microsoft/fluentui-react-native/issues/4447), [contract](../native/windows/README.md#application-identity)): an unpackaged launch runs inside a helper-owned kill-on-close Job Object (`job-object`), a packaged activation is `uncontained`, attach is `external` and fails closed on unreadable or cross-session identity, and the lease reports `containment`. Qualified with the fixture contracts and REX and packaged Storybook launch probes. Remaining: naming a launched application in the workload claim so a fenced claim identifies an uncontained survivor (F11), breakaway-requiring apps, and graceful descendant close.                                                                                                                                                                                                     |
| Popups and islands       | UIA traversal and window ownership                                      | Owned dialogs verified: the fixture rejects owner clicks and publishes destroy events, and a real native Callout test passed on Win32 Paper. Remaining: menu popups, which need activation to open and so are unqualified, and Fabric islands.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Geometry and capture     | Windows geometry/capture modules                                        | Window/element PNG capture, physical hit-tested click, and crop alignment are verified on the fixture at 100% and 150%. Remaining: 200% and mixed-DPI monitor moves, negative origins, minimized windows, cancellation during capture, and React Native application qualification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

Keep UIA operations on correctly initialized/marshaled COM workers. Document
the bounded-call settlement strategy explicitly; abandoning a thread and
returning a timeout is not an acceptable guarantee.

**Windows progress:** the helper now implements the settlement, identity,
input-authority, and event work areas above. Each has a contract in the
[Windows provider](../native/windows/README.md) and checks in its native
self-test. A test-only plain Win32 fixture (`fixtures/win32`, repository only)
exercises the helper against a real application through the opt-in
`win32Fixture` native contract: observation, native and accessibility actions,
hit testing, PNG capture, a title change, an owned dialog, a hung application,
a stuck provider call, trees near and beyond the node cap, and 500 repeated
cycles. The opt-in `protectedService` native contract serves the same fixture
through a grant-protected service, so grants, session ownership, revocation, and
quarantine are shown with the real helper behind them: a stuck call quarantines
the target for every grant until closing the launched application ends the
helper's lease-scoped quarantine, as Node ends its own. A focused Win32 Paper smoke (176 stories and 5 authored tests,
including the native Callout popup) passed against the same helper source.
The helper reports an `effect` on every failed or cancelled mutating command
([contract](../native/windows/README.md#mutation-effects)), and Node mirrors its
quarantine at the service. Section 11 records what did not run.

**Windows bounded observation progress:** `observe` and `releaseElements` are
implemented ([contract](../native/windows/README.md#bounded-observation)). The
sampler pages each family of children with the cached tree walker, so every
budget takes effect between two siblings, and no `TreeScope_Subtree` cache is
built. Records `observe` emits are pinned until `releaseElements` or their
window ends, capacity ends a sample with `references`, and release drops only
the named records. `tree` and `find` still cache the whole subtree and share
the 5,000-node cap: about 0.4 ms per node, so a 4,900-node tree reads in about 2
seconds and a 10,000-node tree fails after about 4. Section 11 records the
evidence and what did not run.

**Windows cancellation progress (not yet run on Windows):** the helper's waits
for bounded UI Automation calls and the whole-subtree cache check cancellation
every 50 ms, window response probes send 200 ms messages and check between
them, and the waits for posted restores and moves, activation retries, and
`closeApplication` termination check between polls. These are implementation
bounds on the wrapped waits, not measured end-to-end cancellation times. A
cancelled mutation reports `unknown`. The physical input lock stays held across
commands only while keys or buttons stay down, so the cancel path does not wait
for it. Remaining: direct UI Automation calls outside the bounded worker
(pattern queries, `ElementFromHandle`, `observe` paging, the tree walker) are
bounded only by the client's connection and transaction timeouts;
`SetForegroundWindow`, `SetActiveWindow`, and `BringWindowToTop` can still block
on a target that hangs after its probe; packaged `ActivateApplication` is
synchronous; an abandoned physical input lock is reported to one acquirer only,
not until `--release-input` clears it; `performActions` names no window, so its
pointer hit check accepts any leased application; and Caps Lock state and the
keyboard layout for injected keys come from the helper thread, not the
foreground thread.

The Node crash-recovery mirror also omits keyboard clear's synthetic shortcut
keys and cannot always reconstruct the exact Windows stroke. Durable,
cross-process recovery of those inputs remains unproven.

Operation-time permission and capability changes must be surfaced truthfully
even if session-start feature negotiation previously succeeded. The Windows
input authority rechecks session, foreground, and integrity for every physical
operation; the macOS provider must show the same for its permissions.

## 8. Dependency-ordered work on this branch

All milestones remain open. Follow-up lifecycle, orchestration, and
qualification work is tracked in
[desktop driver improvements (#4435)](https://github.com/microsoft/fluentui-react-native/issues/4435)
and its sub-issues. Existing release/qualification work under #4345 remains
applicable; this plan does not imply that broader release gates are closed.

### M0. Freeze contracts and approve the changed trust boundary

**Depends on:** nothing.

Specify operation/result schemas, compatibility, ownership/grants on all
routes, ref/sample/region lifetimes, native budgets, privacy, and quarantined
mutation recovery. Specify the reporter-mode schemas, limits, error codes, and
CLI compatibility in section 5. Investigate the source-inspected timeout and
identity risks with targeted native reproductions before claiming they are
fixed.

**Complete when:** the contract and security design are reviewed, adversarial
failure cases are defined, and both provider implementations have an explicit
settlement/unsupported strategy. Approval gates new authority and persistence;
it is not a request to reopen the architectural choice of MCP.

### M1. Build the portable operation core and correctness contracts

**Depends on:** M0.

Implement one validated catalog, service executors, typed client, supported-state
results, strict selection, queues/deadlines, and a bounded canonical journal.
Add realistic fake-host states and model timeout, truncation, stale refs,
duplicate selectors, request correlation, and indeterminate effects. The fake
host already resolves selectors as the native helpers do, reports `checked`,
`expanded`, and `selected` as unsupported unless an element declares them, and
enforces the input masks; the remaining models are still open.

**Settlement is the first implementation dependency, not late hardening:**
correct the existing Node timeout boundary and both providers' ambiguous
mutation handling before enabling new controllers or action operations.
Exercise late native effects and target-wide exclusion in matching-OS tests.
If a provider cannot establish settlement, implement an explicit fail-closed
outcome rather than advancing its queue.

**Progress:** the Node timeout wrapper aborts at the deadline and does not
return until the host operation promise settles, so a Node-level timeout cannot
advance its queues early. Settlement is implemented across Node, the fake host,
and both providers' contracts. Providers report an additive FDR1 `effect` on
failed and cancelled mutating commands (`none`, `partial`, `unknown`; absent
means `unknown`). The service settles it into an `applied`, `indeterminate`, or
`rejected` disposition under `data.mutation`, quarantines a target whose
mutation may have landed, and blocks every mutating route, story operation, and
new session for it ([contract](../native/PROTOCOL.md#mutation-settlement)). A
late success after a Node timeout is reported as applied. Both helpers track
primary mutations in an effect ledger and report `effect`; the Windows helper
also reports `mutation-indeterminate` and `target-quarantined`, including for
a mutation whose provider call times out, and its Win32 fixture contract shows a
stuck call landing exactly once with later mutations staying refused. Node reads
both as the same effects, so the providers settle identically. A launched
target's quarantine lifts when its application's exit is verified, and the
Windows helper's lease-scoped records end the same way; an attached
target stays quarantined until the M2 `recover` operation. Still open:
persisting in-flight records across a service
restart, `recover`, and qualification against real hung applications on either
OS. Portable story-plan reads and actions now reject selectors that match
multiple elements; explicit `count` and `exists` expectations remain
multi-match-safe.

**Operation layer progress:** the read half is built: one validated catalog, an
executor with request correlation and a bounded in-memory journal, reference and
provider-record bookkeeping, a typed client, and the `observe`, `find`, and
`journal` operations served at `furn/ops` on the session queue
([Agent operations](operations.md)). A server-level corpus runs them without
WDIO or Storybook against the fake host, covering every reference failure,
truncation, cancellation on disconnect, content denial, and reads while
quarantined. Still open for M1: persisting the journal and in-flight records
(today the journal is per session, in memory, and holds no typed text),
delegating `DesktopAgent` and the CLI to the operations, and idempotent request
IDs, which arrive with the first mutating operation (M4).

The journal records versioned operations, explicit checks, outcomes, and
provenance, redacted **before persistence**. Do not record passwords or default
to plaintext typed input. A model-supplied flag cannot relax operator privacy
policy. UI text, screenshots, and logs remain sensitive artifacts with
collection/retention limits.

**Complete when:** the shared operation corpus passes without WDIO or
Storybook in execution, and existing API behavior is preserved or has an
explicit versioned migration. The existing native mutation paths satisfy the
settlement/exclusion contract or remain disabled with explicit limitations.
Serialization supports future reuse without introducing a second test DSL.

### MR. Deliver reporter modes and structured CLI output

**Depends on:** M0. This track is independent of native work and can land
before M1 completes. It provides immediate agent benefit for lifecycle and
suite runs.

Implement section 5 in desktop-driver, desktop-test, and storybook-desktop.
Update the delegated desktop-test contract that asserts the current JSON
record, plus the commands and reporting references.

**Progress:** shared mode/framing helpers, bounded JSON/NDJSON reports,
delegated setting propagation, structured CLI errors, and Storybook service
readiness records are implemented. Mac-host package checks pass, including
synthetic 10,000-test, 1,000-failure, and 1 MiB-message coverage. Windows
pipe qualification found and fixed two defects: an empty `DESKTOP_REPORTER`
or `DESKTOP_EVENTS` (common in CI templates) was rejected instead of treated
as unset, and a consumer that closed stdout crashed the one-shot CLI entry
points with an unhandled `EPIPE`. Long-lived `serve`, `driver`, and `server`
commands that fail before readiness, for example on a held workload lock, now
write the bounded summary rather than leaving stdout empty. MR remains open
for GitHub Actions rendering, interruption on Windows (signals cannot be
delivered to a child there; it needs console Ctrl+C), and any remaining
exit-path gaps.

**Complete when:** every reporter mode is tested on every exit path: pass,
test failure, infrastructure failure, usage or configuration error,
interruption, and closed stdout. Structured stdout must parse as exactly one
document or as valid NDJSON ending in one terminal or error record, and structured
stderr must be empty on normal paths. Documents and default streams stay within
limits for synthetic runs with at least 10,000 tests, 1,000 failures, and
1 MiB messages. Secrets remain redacted, and delegated runs render once.
Verify the same behavior on macOS and Windows, including PowerShell parsing
and GitHub Actions rendering.

### M2. Establish trusted sessions and ownership-safe recovery

**Depends on:** M0, M1.

Implement descriptors/grants, cross-service target claims, controller leases,
idle/disconnect behavior, exact ownership ledgers, status/stop/recovery, and
launch-path lease creation. Coordinate optional Storybook programmatic
mutations with the controller queue; detect human/out-of-band context changes
through authoritative revalidation.

Cover every story-mutating entry point, including upstream MCP selection and
runtime prepare messages, not only the new driver tool. If upstream selection
cannot honor controller authority, expose documentation-only behavior while
driver control is active rather than retaining a bypass.

**Progress:** the service boundary is implemented. A `DesktopAuthority` issues
grants, and a service given one authenticates every route before reading the
request, binds each session to its grant, scopes targets per grant, redacts
other grants' identifiers from contention and quarantine data, and closes a
revoked grant's sessions. Opening sessions are cancelled on revocation;
session commands re-authenticate when dequeued, and active host operations
settle before teardown runs. A grant's session that receives no request for
ten minutes (configurable, 0 disables) closes through the same path as
`DELETE`; the clock pauses while a request is queued or running. Its contract is in
[the security model](security.md#protected-service). Still open: controller
leases beyond idle expiry and reconnect grace (which needs the M5 transport), exact ownership ledgers, status/stop,
cross-service claims, Storybook mutation coordination, and supervisor wiring
beyond desktop-test's `serve --agent` (M5). The `stories` operation revalidates
the story root's marker and expires preview references when another client
rendered a story since this session's; `observe` and `find` do not revalidate yet, and
Storybook's own MCP selection is disabled while the channel serves an agent
connection, but the channel's `/select-story-sync` route remains
unauthenticated whenever WebSockets are on (smoke traversal uses it), so the
channel relay still needs grant protection.

Quarantine persistence and operator recovery are implemented: an optional
`recovery` server option writes each mutation ahead of dispatch and each
quarantine to private storage, restores them before the service listens, and
lifts a quarantine only when a probe proves the recorded application
incarnation exited (also right after its launched application closes) or the
operator calls `recoverTarget`. The macOS and Windows `--application-incarnation` helper modes
and `createMacOSApplicationProbe` and `createWindowsApplicationProbe` are
implemented. See
[settlement journal and recovery](security.md#settlement-journal-and-recovery).

The shared Slice 2 descriptor contract, macOS owner-validated storage and
service verifier, the Windows storage adapter and service verifier, and WDIO
grant transport are implemented. Descriptor reads require a trusted live identity verifier and check
the authenticated service incarnation; there is no permissive default verifier.
The macOS adapter rejects Windows, and the Windows adapters reject every other
platform. See [private discovery](security.md#private-discovery), the
[Windows storage and verifier](security.md#windows-private-storage-and-service-verifier),
the [macOS verifier](security.md#macos-service-verifier), and
[service integration](service.md#private-connection-descriptors).

Supervisor crashes are not contained yet. When the Storybook `driver` CLI is
killed outright, Metro and the server runner, with its helper, keep running and
the interactive lock stays held, because the runner does not watch its parent.
SIGINT stops all of them and releases the lock.

**Complete when:** agent/WDIO contention, all-route authorization, stale-owner
recovery, reconnect, supervisor/helper/app crashes, quarantine persistence, and
attached-app preservation pass. No cleanup broadens authority or silently
replays work.

### M3. Implement bounded native observations and identities on both OSes

**Depends on:** M1, M2.

Update [FDR1 schema and protocol](../native/PROTOCOL.md), Node host types, fake
host, and both providers together. Add budgeted traversal, reference release,
window/context scope, action descriptors, completeness, and bounded event
tails. Negotiate additive features and reject incompatible helpers.

**Progress:** the `boundedObservation` contract is frozen in
[FDR1](../native/PROTOCOL.md#bounded-observation): `observe` reads one bounded
breadth-first sample under explicit visited, depth, string, byte, and deadline
budgets (rejected, never clamped), names the reason it stopped, and states per
node whether children are none, complete, truncated, or unread;
`releaseElements` drops records Node created for agents. Node validates every
request before it reaches a helper and every response against the request that
produced it, so a provider cannot pass unrequested or inconsistent data to an
agent, and it never substitutes the unbounded `tree` or `find`. The fake host
is the reference provider, with one identity registry shared across `find`,
`snapshot`, `observe`, and release, and a conformance grid covers each
truncation reason. The macOS provider is implemented and live-checked, and the
Windows provider is implemented and checked against its synthetic provider and
the Win32 fixture (section 11). Action descriptors are implemented on both OSes:
with `performAccessibilityAction`, the `accessibilityActions` response pairs
each action with an opaque per-process key bound to the exact native action
([FDR1](../native/PROTOCOL.md)). Windows maps the supported standard UIA
patterns to named operations without publishing platform identities.
The macOS helper now records event-ring overflow in `eventsTruncated` and
self-tests both the bounded event tail and a deterministic 10,000-node sample
under its 5,000-node cap. The Windows fixture also covers a large-tree
observation.

**Live macOS qualification:** On the arm64 Fabric Storybook target, the
marker-verified `components-button--appearance` story was switched to
`components-button--default`. Fifty observations within
`agentic-storybook-story-root` returned 50 distinct sample ids, the same root
reference, and complete results. Switching stories advanced the preview region,
rejected the old root reference, and issued a different root reference. After
100 full-window warmups, 500 additional complete full-window observations kept
helper RSS between 18,128 and 18,160 KiB (+32 KiB), stable at every 100-call
checkpoint.

The shared Node operation layer now pages only immutable cached samples with
session-bound cursors; expanding an unvisited frontier still requires a fresh
sample. The bounded cache pins native ids and is capped at two samples, 8 MiB,
and 8,000 ids. `observeDelta` requires matching scope and projection bases,
returns an explicit fresh snapshot when a base is unavailable, and suppresses
removals if either sample is incomplete. Focused operation and MCP tests cover
continuations, cache eviction, basis mismatch, complete removals, and
incomplete-sample suppression. Windows real-app qualification is recorded
below.

**Post-paging live qualification (macOS):** The run used the agent-served arm64
Fabric Storybook, attached through its connection descriptor and the
application lease that `driver --agent` maintains.

- **Paging:** one 134-element full-window sample was read in 11 pages of at
  most 20 nodes. Every page carried the same sample id and capture time, and
  the union of their references matched one 500-node read. Pages repeat
  context ancestors, so 205 references were emitted.
- **Eviction:** after two later samples, the first sample's cursor failed with
  `observation-cursor-expired`, and a delta against it returned a fresh
  snapshot with `base-expired`.
- **Deltas:** an unchanged content delta reported no changes. A pointer click
  on the `components-checkbox--default` checkbox reported exactly one
  `changed` checkbox carrying `checked`.
- **Basis resets:** a story switch advances the preview region, which is part
  of the basis, so a delta across it resets with `basis-mismatch`. Changing the
  view resets the same way.
- **Removal suppression:** bases capped at `maxVisited` 40 were incomplete, and
  their delta reported `removalsSuppressed` with no removals.
- **MCP:** over stdio, the adapter's `desktop_observe` `read` and `delta`
  reproduced paging (16 pages of 15 nodes from one sample), the checkbox
  change, and the expired cursor.
- **Memory:** after 100 warmups, 500 complete 142-element full-window
  observations kept helper RSS between 24,496 and 24,624 KiB, ending 128 KiB
  below the first checkpoint.

**Windows identity progress:** the Windows provider already bounds identity and
retention without a protocol change. Element ids are never reused, every action
revalidates a fingerprint, and a 20,000-record LRU caps memory
([contract](../native/windows/README.md#element-identity-and-retention)). On the
Win32 fixture, 500 observation, action, and popup cycles keep about 20 retained
elements and grow the working set by under 8 MB after the first 100 cycles; no
longer run was recorded. Records that `observe` emits are pinned outside the
LRU until released or their window ends; the real-app plateau is below.

**Windows real-app qualification:** the Storybook agent-served RN Windows
Fabric (Debug, RN Test App) and Win32 Paper (REX) apps were driven over the MCP
adapter's stdio `desktop_observe` and `desktop_act` with the same checks as
macOS. Both passed:

| Check                                | Windows Fabric                                                                                                                    | Win32 Paper                                                                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Identity replacement                 | region 3 to 4; old root `ref-region-changed`; new root                                                                            | same                                                                             |
| Repeated context                     | 50 samples, 50 distinct ids, 1 root, all complete                                                                                 | same                                                                             |
| Paging (20-node pages)               | 10 pages, 192 emitted, union 113 = single read                                                                                    | 12 pages, 230 emitted, union 116 = single read                                   |
| Cursor eviction                      | `observation-cursor-expired`; delta `base-expired`                                                                                | same                                                                             |
| Deltas                               | unchanged 0; click 1 `changed` checkbox; view and story switch `basis-mismatch`; `maxVisited` 40 `removalsSuppressed`, 0 removals | same, with `activate` (physical click refused by the foreground lock, no effect) |
| Retention (budget 500 nodes, 64 KiB) | 100 warmups, 500 complete 113-element observations; working set range 168 KiB, private 36 KiB                                     | 116 elements; working set range 316 KiB, private 80 KiB                          |

**Complete when:** native large-tree, duplicate, replacement, pagination/delta,
and repeated-context tests pass on the target providers; no new bounded request
uses a full-tree fallback. Retained memory reaches a documented plateau rather
than growing with every observation.

**Met:** both helpers' native self-tests cover large trees and duplicate
elements. Replacement, paging and deltas, repeated context, and the retention
plateau passed live on macOS Fabric, Windows Fabric, and Win32 Paper. Node never
substitutes `tree` or `find` for a bounded request. M3 is complete; 200% and
mixed-DPI scale stay with the [M4](#m4-complete-action-fidelity-settlement-waits-and-capture)
geometry work.

### M4. Complete action fidelity, settlement, waits, and capture

**Depends on:** M1, M2, M3.

Implement explicit semantic/physical actions, AX action tickets, UIA pattern
mappings, authoritative check/wait batching, per-operation input checks, and
capture provenance/previews. Extend M1's settlement guarantees to every new
action; no new path may bypass target-wide exclusion or outcome recording.

The read operations fix three requirements that actions inherit:

- An action names its element by a reference from a `find` whose outcome was
  `unique`, and cites the sample that showed it, so no request can act on an
  element nothing proved unique.
- A mutating request ID is idempotent through the settlement ledger: a repeated
  ID returns the recorded outcome and never replays the action.
- Quarantine data is sanitized before it enters an operation error, as provider
  data already is. A mutating operation is refused while the target is
  quarantined; reads continue to run.

**Progress:** the [`act` operation](operations.md#act) meets all three. It
clicks (physical pointer after a hit test), activates (default accessibility
action), types, or clears an element a search proved unique, revalidates the
element's liveness and fingerprint inside the target's input turn, reports the
mechanism it used, and records caller-chosen request ids in a bounded outcome
ledger so a retry returns the first outcome. Every primary step runs through
the settlement path, so an unconfirmed action quarantines the target, and
quarantine refusals use fixed wording. `act` also takes a selector, which a
search run inside the request must prove unique. The
[`check` operation](operations.md#check) reads states, name, value, or text,
or counts a selector's matches, optionally waiting on provider change events
with a bounded poll backoff; an incomplete search is `inconclusive`, never an
absence. On macOS both were exercised against Calculator: physical `click`,
selector and cited `activate`, `selector-not-unique` and `no-match` refusals,
`check` passing, failing with the actual value, `unsupported` for an
unreported state, and a timed-out wait. The
[`sequence` operation](operations.md#sequence) runs up to eight act and check
steps in one call, stopping at the first that fails or does not pass, with a
closing observation; on macOS it entered 6 × 7 on Calculator and checked the
display read 42. The [`capture` and `artifact` operations](operations.md#capture-and-artifact)
keep window and element PNGs as bounded session artifacts with their
incarnation, preview generation, and SHA-256, returning pixels only on request
and paging larger images; on macOS they captured Calculator's 460 × 816 window
and its display element, and the paged bytes matched the reported hash. `act`'s
`perform` action runs an accessibility action an element publishes by name: it
refuses a name the element does not publish exactly once, then performs the
one action whose provider key matches, so display labels are never action ids.
On macOS, `perform` with `AXPress`, by reference and by selector, entered 76 on
Calculator, an unpublished name was rejected with effect `none`, and the
journal held no action name. The Windows UIA mapping and the gated Win32
operation-route contract are implemented
([Windows behavior and qualification](../native/windows/README.md#named-accessibility-actions)).
Remaining Windows geometry work is 200% and mixed-DPI monitor moves, negative
origins, minimized windows, capture cancellation, and real React Native
renderer qualification; the fixture's 100%/150% physical click and crop
alignment checks pass.

**Complete when:** per-target quarantine survives transport loss, no later
operation overtakes unsettled work, unsupported controls remain honest, and
physical versus semantic evidence is distinguishable on both OSes.

### M5. Deliver MCP and thin compatibility clients

**Depends on:** M1, M2, M3, M4, MR. Transport prototypes may start after
M1/M2, but native feature enablement and milestone completion require M3/M4.

Add the optional MCP package, root TypeScript project reference, packaging and
age-policy-compliant dependencies. Implement the small tool set, authenticated
discovery, progress/cancellation, bounded resources, and explicit image
requests. Route CLI and programmatic operations through the same contract,
and render CLI results through the MR reporter modes.
Fix CLI attach handling without adding a separate CLI daemon.

**Progress:** `@fluentui-react-native/desktop-mcp` owns the driver tools and
reuses the registered operation schemas. The `desktop-driver-mcp` shim
forwards driver-only use. The adapter connects through a verified private
descriptor and asks the harness to run workloads rather than launching or
building applications itself. It drains its session on connection close
and does not automatically rebind after supervisor replacement; restart the
adapter to connect to the new supervisor. Captures link a session-scoped resource that the adapter
reassembles from pages and checks against the SHA-256, with the `artifact`
observe variant as the fallback for clients without resources. Progress ticks
come from the adapter only, and cancellation aborts the HTTP call, which the
service journals as `cancelled`. Fake-host tests cover discovery, the tool-list
bound, every tool, malformed input, image and paged resource reads, progress,
cancellation, reconnect, and cleanup. On macOS, the SDK client drove the CLI
over stdio against a supervisor that served Calculator with a grant and a
published descriptor: verified connect, attach, 6 × 7 through `desktop_act`,
`desktop_check` passing on 42, progress during a wait, a cancelled wait
journaled as `cancelled`, an inline capture and its resource read with a
matching hash, and a closed session's link refused. desktop-test is the shipped
supervisor: `desktop-test serve --agent` protects its registered target with
an authority, issues one target-scoped grant, publishes the descriptor at the
platform default, and withdraws it before revoking the grant on stop. On
macOS, the adapter with no arguments connected to a served external Calculator
target, was refused a launch session, attached, entered 6 × 7 with `perform`
steps, and passed `check` on 42; after stop it reported the descriptor absent.
Windows also passes the SDK stdio qualification against a served external
Win32 fixture at 100% and 150% scale: default descriptor publication and live
identity verification, resolved target instance id, launch refusal, attach,
named action/check, hash-verified window and element resources, descriptor
removal on the CLI stop handler, and preservation of the attached app.
`desktop_story` lists stories and renders one through the `stories` and
`story` operations; rendering replaces the preview region first, so earlier
references expire. A render whose effects are unknown or partial now quarantines
the target; protected args updates are refused pending governed settlement.
Fake-host tests cover listing, filtering, paging,
marker verification, out-of-band story changes, unknown stories, failed
renders, and request-id replay. At that stage an imported integration served
`--agent` by declaring `supportsAgent` (the transitional API has since been
replaced): Storybook's `driver --agent` protects the embedded
driver, publishes the descriptor from the channel service, disables the
channel's own MCP endpoint, and on macOS keeps the application lease current
so agents attach without `storybook test`. On macOS Fabric, `desktop-test
--target macos serve --agent` reported readiness with the descriptor; the
adapter attached, listed 18 button stories of 209, rendered two with marker
verification, replayed a request id to the same region, reset a story,
observed, found, and captured with a matching hash, refused an unknown story,
and closed; the driver refused unauthenticated `/status` and `newSession`, the
channel's `/mcp` returned 404, and stopping removed the descriptor and ready
file. The runtime bridge does not reconnect: an app left running across a
driver restart reports `story-not-ready` until relaunched. On Windows Fabric
and Win32 Paper, `driver --agent` attaches by the app's verified AUMID or REX
executable instead of a lease, and serves Metro on the Windows Debug host's
fixed port 8081; each passed unauthenticated `/status` refusal (401), attach,
filtered listing (18 of 202 and 18 of 176), marker-verified renders with
request-id replay and reset, observe and find, capture with a matching hash,
unknown-story refusal, and the journal. Remaining: runtime-bridge reconnect, the
CLI and attach work below, physical console interruption on Windows, and
clients other than the SDK's.

**Complete when:** the same requests produce equivalent outcomes through MCP,
CLI, and typed clients; actual MCP clients exercise initialize/discover/call,
progress, cancellation, reconnect, and resource/image fallback. A generic
registered app works with Storybook absent.

### M6. Finish Windows and qualify the final branch revision

**Depends on:** M2, M3, M4, M5, MR.

Complete the Windows work in section 7 on this branch, add the two generic
native fixtures, and qualify each row of the platform matrix below. Rerun
affected macOS lanes after Windows-driven changes to shared contracts.

Update the driver architecture/service/protocol/security/provider references,
downstream lifecycle references, short agent instructions, and consumer maps.
Document exact supported scope and recovery, not just happy-path commands.

**Progress:** the plain Win32 fixture and its opt-in contract exist, and the
Windows provider contract, protocol notes, and fixture documentation are
current. Section 11 lists the Windows evidence. The AppKit fixture and the
Windows Fabric, DPI, live-transition, and menu-popup lanes remain open.

**Complete when:** all mandatory native/consumer lanes and efficiency gates
have evidence at the final revision, implementation changesets are present,
and the final clean-cache repository aggregate passes. Only then prepare/push
the PR; a hosted capability skip is not completion.

### Windows connected-session follow-up — 2026-11-12 UTC

The legacy-only activation refusal and lease-local content-popup registration
corrections and close-during-listing guard have reviewed test-first evidence.
At clean revision `6c626602c`, with the new helper and an eligible remote
session, Fabric main/secondary semantic refusal and both endpoints'
secondary physical delivery passed. The complete native selector passed
34 tests with two macOS-only skips, including failed/hung-probe retention,
the shared discovery deadline and deferred retry, truthful publication,
and the deterministic close-after-enumeration self-test. The
default-environment clean-cache aggregate passed all 178 tasks on its first
attempt. See the Windows Fabric and Win32 Paper entries in
[native qualification](current-status.md#native-qualification).

Keep #4441 open for the unrun 200% DPI, mixed-DPI, and negative-origin cases
and other issue-owned gaps. Native delivery receipts do not prove the
legacy Callout's unreported RN focus-command outcome. Current-head hosted
Windows/Win32 coverage, including the legacy menu assertion guard and its
closing-window correction, is tracked in draft PR #4498; earlier-head CI
does not qualify later code.

The W3 campaign ended, owned aggregate descendants drained before lock
release, and post-campaign/post-aggregate process audits were clean.
Further native/GUI/physical work still requires an
Active, unlocked session, an explicit W3 desktop grant, and the serialized
campaign; physical work additionally requires `-RequirePhysical`. No
reconnect, session move, or skip-to-pass substitution is authorized.
Earlier eligible physical results remain evidence for their tested
revisions, not new-helper reruns. Authorized draft publication leaves
these qualification gaps and the unrun display-topology cases open.

## 9. Qualification and efficiency gates

| Lane                                       | Required scope                                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| macOS arm64 helper and AppKit fixture      | Native contracts; generic attach/read/action/capture; privacy loss, exact ownership, duplicate actions, refs and large trees.  |
| RN macOS Fabric                            | Affected Storybook and legacy native lanes; popup/state/input/evidence and MCP loop.                                           |
| RN macOS Paper                             | Attach/observe/act plus provider action-label/ticket differences; do not infer coverage from Fabric.                           |
| Windows x64 helper and plain Win32 fixture | Native contracts; generic app semantics; hung providers, ownership/ACLs/Job restrictions, lock/RDP/integrity, DPI and capture. |
| RN Windows Fabric                          | Packaged application identity and real action/state/popup/capture flows.                                                       |
| RN Win32 Paper                             | Unpackaged REX identity and the same required behaviors, independently qualified.                                              |

Use adversarial tests for incomplete uniqueness, indistinguishable
replacement, expired delta bases, event gaps, unknown outcomes, crashed
supervisors, and long-session memory. Test multiple MCP clients and adapters
contending for one target. Full desktop observer sessions are not part of this
branch.

Build the test-only AppKit/Win32 fixtures only through opt-in native contracts
into the external native cache; do not publish them or add automatic
install-time builds. Include standard controls, menus, a modal/owned popup,
title changes, and a tree of at least 10,000 nodes. Run at least 500 repeated
observation/action/context-change cycles for retention evidence. Uncatchable
supervisor-death tests must verify explicit incomplete status and subsequent
ownership-safe recovery, not claim an unimplemented immediate watchdog.

The Windows fixture (`fixtures/win32`, repository only) covers an owned popup,
title changes, 4,900- and 10,000-node trees, and 500 cycles. Its menu bar
exists, but opening a menu popup needs activation and is not exercised. The
AppKit fixture does not exist yet.

**Implementation validation, not commands executed for this plan:**

- Run focused tests while iterating, then each changed package's declared
  `yarn format`, `yarn lint`, `yarn build`, and `yarn test`.
- On macOS, run the driver native contract with
  `FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand`; include the configured
  stable signing identity for repeatable permission qualification.
- On Windows, set `$env:FURN_NATIVE_DRIVER_TEST = '1'` before
  `yarn test --runInBand`, then restore the prior environment setting.
- Run affected owning-app suites and Storybook smoke on each endpoint using
  its documented configuration. Preserve bundle/prep/build ordering; do not
  invent successful Windows coverage from JavaScript or fake-host tests.
- Add the required implementation changesets and publishing/package inventory
  checks for changed/new packages. Finish the final code/configuration revision
  with one `yarn clean-lage-cache` followed by `yarn lage buildci`.

Empty, all-skipped, incomplete, timed-out, or unsupported mandatory lanes block
the PR. Performance must not improve by suppressing evidence or reducing the
assertions being proved.

### Benchmark design

Use reproducible tasks with identical start state and an independently
verified outcome: toggle/check, text entry/clear, occlusion diagnosis,
popup/window navigation, stale-reference recovery, and non-RN interaction.
Include a large/virtualized tree and repeated preview changes.

Compare current warm programmatic sessions as well as cold CLI/callback
workflows with new MCP and CLI clients. A permitted screenshot/System Events
baseline and a pinned agent-device macOS run are optional comparators, not
prerequisites and not Windows evidence.

Measure tool discovery/schema/instruction tokens, text/image tokens, model
turns, tool calls, retries/errors, end-to-end p50/p95, native calls/visited
nodes/time, and retained Node/helper memory. Report cold and warm separately,
by OS/runtime and success/failure path. Keep model, prompt, UI fixture, and
outcome constant within comparisons; use enough repetitions to report
uncertainty rather than claiming tail reliability from a handful of runs.

**Proposed acceptance targets:** at least 70% fewer observation tokens than
equivalent complete current observations; one tool call for an ordinary
action/check/observe loop; lower whole-task context after tool-schema cost;
bounded steady-state memory; no regression in correctness or comparable warm
latency. Start with an 8 KiB serialized tool-definition budget, then ratify it
against actual SDK/client output in M0/M5 and enforce the agreed ceiling in CI.
Establish measured baselines before fixing latency ceilings; an arbitrary
300 ms target or a small-sample p95 is not a platform qualification gate.

Do not compare a truncated new view with a complete old view, count caches as
fresh state, or promote the research's synthetic compact outline into a
measured product result.

**Reporter modes:** compare the whole task of running a suite and diagnosing
one failure under `plain`, `json`, and `ndjson`, counting both output streams
and any artifact reads. Proposed targets: `json` documents stay within the
ratified limit regardless of suite size; the default `ndjson` record count does
not grow with passing tests; structured modes write nothing to stderr on normal
paths; and every reported problem resolves to its complete journal or result
record. Measure live output; the figures in section 5 are offline projections.

## 10. Bounded follow-on work

These features are deliberately outside this branch, not excuses to defer its
core contracts:

- **Recording/replay and WDIO export:** build on the canonical journal/schema.
  Re-resolve approved selectors, preserve explicit assertions, reject
  ambiguous/indeterminate records, and use a fixed runner plus serialized data.
  No source interpolation, selector healing, or invented assertions. Story
  callback export belongs to Storybook integration. Complete when portable
  recordings reproduce verified outcomes without broadening authority.
- **Authorized observers and remote transports:** require a separate authority
  design. Do not create competing native sessions or expose the local listener
  through a tunnel. Complete when their independent trust and lifecycle
  contracts are qualified.
- **Additional app frameworks/process families:** extend the proven generic
  contract with toolkit-specific evidence. Electron/WebViews, custom-drawn
  controls, system dialogs, and arbitrary cross-app automation are not implied
  by the AppKit/Win32 fixtures.
- **Distribution and visual testing:** notarized/prebuilt helpers, Intel macOS,
  visual baselines, and richer RN profiling/log integrations remain separate
  product/release work. Add them only with their own qualification and privacy
  rules.

## 11. Review and validation record

Independent architecture proposals were produced by **GPT Astra 6** and
**Claude Opus 5.5**, both requested with **max reasoning** and **long context**.
Each reviewed the other's proposal before this consolidation. Both rounds
completed. This is the synthesized plan, not a claim that both models executed
or qualified it.

| Review topic              | Resolution incorporated                                                                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| MCP packaging and schemas | Both converged on a separate optional adapter, the official SDK, and strict Zod schemas; rejected an in-house schema/MCP implementation.                                             |
| Bounded observations      | Removed the proposed silent full-tree fallback; incomplete resolution cannot prove uniqueness or authorize mutation.                                                                 |
| Identity                  | Removed fingerprints/indices as identity proofs; separated sample IDs from lifetime epochs and required provider replacement evidence.                                               |
| Uncertain mutations       | Replaced element-only quarantine with target-wide exclusion and moved settlement corrections to the first implementation milestone.                                                  |
| Authority                 | Required route-wide protection, a trusted WDIO grant path, and Storybook mutation coordination; deferred observer sessions.                                                          |
| Scope                     | Kept a canonical journal now, deferred recording/export, but retained non-RN AppKit/Win32 proof before PR.                                                                           |
| Lifecycle mechanics       | Distinguished adapter credentials from supervisor inheritance, required actual Windows ACL machinery, limited jobs to helper-created launches, and rejected an unqualified watchdog. |

Where the reviews differed, this plan selects the stricter boundary: helper
termination alone cannot clear mutation uncertainty; a user-directory location
does not substitute for Windows ACL validation. It does not adopt fixed
historical smoke counts as forever-valid gates; preserve the actual selected
suite and its assertions at the tested revision.

Remaining uncertainty is empirical, not an undecided architecture: native
replacement identity, late provider effects, Windows job/session restrictions,
bounded UIA traversal cost, and MCP-client resource behavior. M0 and the native
qualification lanes must resolve or explicitly constrain those cases.

The user asked for section 5 and track MR after the reciprocal review. They
derive from source inspection of the three CLIs and the desktop-test collector,
plus an offline token projection of 80 recorded runs. Neither model reviewed
them. M0 must review their contracts and limits with the rest of the design.

Reporter implementation checks on macOS:

- The three owning package format, lint, build, and full test suites **passed**:
  `yarn workspace @fluentui-react-native/desktop-driver format`, `lint`,
  `build`, and `test`; the same four scripts for `desktop-test` and
  `storybook-desktop`.
- After the selector and timeout fixes, the desktop-driver full suite passed
  (84 passed, 3 skipped); the Storybook diagnostics suite passed (10 tests),
  and desktop-test's full suite passed (32 tests).
- `FURN_NATIVE_DRIVER_TEST=1 yarn workspace @fluentui-react-native/desktop-driver test --runInBand`
  **passed** (84 passed, 2 skipped); Jest printed an open-handle warning after
  completing.
- `yarn oxfmt --check`, `yarn check-agent-instructions`, `git diff --check`,
  `yarn clean-lage-cache`, and `yarn lage buildci` **passed**. The clean-cache
  aggregate completed 176 tasks with 0 failed, skipped, pending, or aborted.

The synthetic reporter tests cover 10,000 selected tests, 1,000 failures, and
1 MiB event text. On macOS, Windows/PowerShell, Windows native contracts, and
both Windows Storybook renderers were **not run**; the Windows block below
records what ran afterward. Real-app smoke on macOS, MCP clients, and
efficiency benchmarks are **not run**. Native macOS application smoke and the
full plan's security/ownership qualification are also **not run**. M1's Node
timeout boundary and selector uniqueness are partial implementations only;
provider late-effect behavior is unresolved. M0-M6 and the final branch
qualification remain open.

Windows implementation checks (Windows 11, PowerShell 7, Node 26):

- The three owning package format, lint, build, and full test suites **passed**.
  The checks found and fixed one test defect: the `desktop-test` reporting
  results test hardcoded a POSIX temporary path.
- A throwaway harness drove all three CLIs over real operating-system pipes
  (14 of 15 expectations **passed**). It found and the branch now fixes two
  defects: an empty `DESKTOP_REPORTER` or `DESKTOP_EVENTS` was rejected instead
  of treated as unset, and a consumer closing stdout crashed the one-shot CLIs
  with an unhandled `EPIPE`. Both have regression tests, and the closed-stdout
  test was verified to fail without the guard. The one remaining harness
  mismatch is `--reporter bogus`, which Commander rejects before mode
  resolution, as the contract allows; it is not a defect.
- Helper checks on Windows 11 x64 in an RDP session (MSBuild toolset v145,
  Windows SDK 10.0.26100). The helper built from source with
  `node config/cli.cjs build-driver --platform windows` and no compiler
  warnings, and `furn-desktop-driver-host.exe --self-test` **passed** 453 of 453
  checks. They cover settlement, element identity, retention, input authority
  through injected state, and event bookkeeping.
- `FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand` in the driver package
  **passed** (17 suites; 97 passed, 2 skipped macOS-only tests). That includes
  the seven-scenario `win32Fixture` contract, which takes about 66 seconds:
  observation, actions, hit testing, and PNG capture; a title change; an owned
  popup; a hung application; a stuck provider call and its quarantine; trees of
  4,900 and 10,000 nodes; and 500 repeated cycles. Across those cycles retained
  elements stayed at 20, working set moved from 22.5 to 23.6 MB, and private
  bytes from 5.0 to 6.2 MB. Without the variable the same suites **passed** or
  skipped (89 passed, 10 skipped).
- The lease-scoped helper quarantine and the `protectedService` contract, on the
  tree that merges macOS's private-discovery slice: the rebuilt helper's
  self-test **passed** 464 of 464 checks, and
  `FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand protectedService` **passed**
  3 of 3. Before the helper change the third test failed: the process-wide
  quarantine outlived the launched application that raised it, so the next
  grant's first click was refused. `win32Fixture` still **passed** 7 of 7, and
  `nativeDriver` **passed** 6 with 2 skipped, including the shared
  `expectProtectedNativeService` check against the real helper. Without the
  variable the driver suite **passed** (40 suites; 558 passed, 25 skipped). Run
  `yarn build` first: the WDIO contract children load `lib/`, and a stale build
  fails them with "A valid Desktop Driver grant is required."
- The focused Win32 Paper smoke **passed**: with `STORYBOOK_SMOKE_STORY`
  `{components-button--default,components-checkbox--default,components-input--default,native-callout--default}`
  selecting the authored tests,
  `yarn storybook smoke --win32 --mode stories-and-tests` selected 181 items and
  passed all 181. That is the full 176-story catalog render plus 5 authored tests (native
  pointer activation, enabled-button semantics, checkbox toggle, keyboard input
  and clear, and native-callout open, light-dismiss, and recreate). It ran
  against the helper built from the final C++ sources. The run records no helper
  statistics, so the UI Automation tree size of a real application is not
  measured.
- The Windows private-storage and service-identity helper modes and their Node
  adapters (`createWindowsPrivateStorage`, `describeWindowsService`,
  `createWindowsServiceVerifier`). The helper built from source with no compiler
  warnings, and `furn-desktop-driver-host.exe --self-test` **passed** 548 of 548
  checks; 84 are new and cover the record-name, base64, UTF-8, root, ancestor-ACL,
  URL, and listener rules, an owner-only store with tamper and race cases, and
  `describe`/`verify` against this process, a child process, and a loopback
  listener. The adapters' 112 new unit tests run against a scripted helper on any
  host and **passed**. Weakening the verifier's reading of the helper's answer
  (accepting extra fields, accepting any failure reason) failed exactly the two
  rows that guard it. The opt-in contracts drive the real helper with no
  application: `FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand
privateStorage.contract` **passed** 9 of 9 and `serviceIdentity.contract`
  **passed** 13 of 13 (the IPv6 row ran), each five times in a row, leaving no
  scratch directory or child process behind. They cover exclusive and concurrent
  publication, a replaced, removed, or junction root, a second hard link, an ACL
  that grants another principal access, and claims that differ in start time,
  image, session, listener owner, or address, or whose process has exited.
- The `desktop-test` owned-service contract's temporary-directory cleanup hit a
  transient Windows `EPERM` under `lage buildci` parallel load; it now retries
  the removal. One `storybook-desktop` `sourceConfig` test also timed out its
  10 s child process once under the same load (244 ms standalone, no diff in
  that area); a re-run passed without changes.
- `yarn oxfmt --check`, `yarn check-agent-instructions`, and `git diff --check`
  **passed**. `yarn clean-lage-cache` then `yarn lage buildci` first failed one
  storybook-desktop test (the known timing-sensitive flake recorded above, not
  reproduced) and passed on the immediate rerun: 176 tasks, 8 run and 168
  replayed from cache, 0 failed. The final `closeWindow` reorder was validated
  by the rebuilt helper's self-test and native contract, not a repeat smoke.
- The direct `yarn markdown-link-check -c .github/markdown-link-check-config.json`
  over this revision's changed Markdown files **passed**. `yarn lage test-links`
  itself **failed** on this Windows machine for 71 packages, including
  untouched files, while the direct invocation of the same checker passes for
  those files. Treat the Windows lage worker as unsupported until it is fixed;
  its result says nothing about the links.

Windows items **not run**:

- GitHub Actions rendering, and signal or console Ctrl+C interruption (a signal
  cannot be delivered to a child process on Windows).
- The Windows Fabric renderer, which needs a native MSBuild and NuGet build and
  a registered packaged application, and the Win32 Paper authored tests for
  stories outside the four above.
- Qualification against a genuinely hung React Native application, and the
  retention plateau of a real session.
- Live session lock, RDP disconnect, and elevation transitions (the self-test
  injects them), and delivery of events across integrity levels.
- DPI scaling other than the machine's current setting, mixed-DPI moves, and
  negative monitor origins.
- Menu popups, which need activation to open.
- The protected service against an elevated service, another account, or a real
  React Native application: the `protectedService` contract uses the plain Win32
  fixture, one account, and no physical input.
- The Windows private-storage adapter and service verifier on another account, an
  elevated token, a domain or folder-redirected profile, a Dev Drive or ReFS
  volume, or a helper run as SYSTEM, and a verification that spans a live lock or
  RDP disconnect. Creating the per-user default root through the adapter is not
  run either: the self-test checks only its path shape, and creation shares the
  code path the scratch-root contracts exercise. The wildcard-listener
  competitor is covered by the native self-test, not the Node contract.

Deferred Windows work, listed in section 7: incremental `tree` and `find`, Job
Object and ACL application ownership, and
quarantine persistence with the trusted `recover` operation. Also open: the
`window-closed` publication writes to stdout from the hook thread, so a Node
side that stops draining stdout can stall event processing; move the write to a
queue drained off the hook thread.

Settlement implementation checks on macOS (after merging the Windows settlement
commit):

- The Swift helper self-test built outside the repository tree **passed** 148
  of 148 checks, including `testEffectLedger` and `testMutationEffects`. With
  `effects.reset()` removed from `Driver.init`, four residue checks failed;
  they pass again with it restored.
- `FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand` in the driver package
  **passed** (138 passed, 2 skipped). The coordinator built, signed, and
  handshook with the real macOS helper, and the gated test asserted the
  reported effect over FDR1: `click` on a missing element is `stale-element`
  with effect `none`; `sendKeys` without text is `invalid-params` with effect
  `none`; an untracked command reports no effect; cancelling an unknown id
  reports `none`. A deliberately wrong expectation made it fail.
- The driver suite without the gate **passed** (137 passed, 3 skipped), and the
  `desktop-test` (32) and `storybook-desktop` (182 passed, 2 skipped) suites
  **passed**, as did format, lint, and build for all three packages. These
  re-ran after the merge because the shared reporter, the three CLI entry
  points, and `NativeDesktopHost` changed.
- The unified provider contract is covered by unit tests: both Windows codes
  translate to their effects and mirror the provider's quarantine at the service,
  and the fake host's `providerQuarantined` fault proves a refused mutation
  still stops the target. Removing the mirroring branch makes that test fail.

Settlement items **not run**: the merged Node mapping against the real Windows
helper (macOS cannot build it, so the Windows lane must re-run its gated
native contract and self-test after pulling this branch), a genuinely hung
application on either OS, and the macOS ledger against real AX failures. The
ledger counts primary mutations only, so a failed AX call it cannot classify
reports `unknown` and quarantines the target; expect some false quarantines
until real applications show which AX errors are safe to classify as `none`.

Settlement effect checks on Windows (after merging the macOS settlement
commit; these re-run the Windows items listed as not run above):

- The Windows helper self-test **passed** 727 of 727 checks (689 before this
  work), stable across three runs. `TestEffectLedger` covers the ledger's
  `none`/`partial`/`unknown` resolution, the UI Automation rejection results
  that prove no effect, and scope reset. `TestDriverMutationEffects` drives
  the mutating commands through the paths the fixture can produce. Each
  command rejected before dispatch (an unknown element or window, missing
  parameters, a disabled button, a quarantined target, an abandoned
  physical-input mutex for `releaseActions`, or input Windows refuses
  entirely) reports `none`, and each one cancelled before it starts reports
  `none`. An action sequence that fails or is cancelled after delivering a
  key-down reports `partial`, `clear` on an edit control whose value write
  never returns reports `mutation-indeterminate` with `unknown`, and failed or
  cancelled reads carry no effect.
- `FURN_NATIVE_DRIVER_TEST=1 yarn test --runInBand` in the driver package
  **passed** (723 passed, 30 skipped), including the Win32 fixture and
  protected-service contracts against the real helper. The FDR1 effect check
  (`expectEffectReporting`) now runs against the Windows helper too. A
  deliberately wrong cancel expectation made it fail. Matching macOS, the
  Windows helper now answers a cancel for an id it does not hold with `none`.
- After the macOS review, `TestHostQueuedCancellation` drives the real `Host`
  over in-process pipes. While a gated request holds the worker, it queues a
  `click` and a `windows` read, then cancels both and an id it never sent. The
  `cancelled` frames carry `effect: none` for the `click` and the unknown id,
  and no `effect` for the read. Neither cancelled request reaches the driver
  or produces a response, and the request queued after them still runs. The
  self-test **passed** 735 of 735, stable across three runs. With
  `HandleCancel` changed to report `none` for every queued request and keep it
  queued, three of the new checks failed.
- The gated driver suite for this follow-up ran in a disconnected Remote
  Desktop session: 731 passed, 30 skipped, and 2 Win32 fixture tests
  **failed**. Windows Graphics Capture delivered no frame, and retained
  elements grew from 316 to 1,516 over 400 cycles. The unchanged base commit
  failed the same two tests with the same counts, so they need a connected
  desktop and are not a regression. Re-run the Win32 fixture contract on an
  active console session.

Settlement effect items **not run** on Windows: the delivered effect of
`closeWindow` and `setWindowRect` after a later
failure, a `click` abandoned on a genuinely hung provider (a Win32 button's UI
Automation `Invoke` is posted and never blocks), and real-application UI
Automation failures, so the rejection list is unqualified. `setWindowRect` now
probes the window and posts its restore and move, but only an in-process stalled
window thread is self-tested; a hung window of another process is not run.

Queued cancellation check on macOS (matching the Windows Host follow-up): the
macOS helper used to report `none` when a queued read or lifecycle command was
cancelled. It now omits `effect` for those commands, and still reports `none`
for a queued mutation and for an unknown id. `testHostQueuedCancellation`
drives the real `Host` over in-process pipes with the same scenario as the
Windows test. The self-test **passed** 362 of 362, stable across three runs,
under `-warnings-as-errors`. With the read classification removed, the
queued-read check failed.

Bounded observation implementation checks on macOS:

- The Swift helper self-test built outside the repository tree **passed** 314
  of 314 checks (148 before this work). The new checks cover request validation
  and every budget bound, each truncation reason alone, a randomized
  differential check of 500 generated trees against a reference model, element
  release and id reuse, secure fields, the cancellation and deadline paths with
  a controllable clock, and the `observe` and `releaseElements` commands.
- `FURN_NATIVE_DRIVER_TEST=1 yarn test nativeDriver --runInBand` **passed** (6
  passed, 2 skipped). The real helper negotiated `boundedObservation`, rejected
  a missing budget as `invalid-params` without an `effect`, and reported
  `no-such-window` and the `releaseElements` results. Node's protocol oracle
  **accepted** all 110 samples the self-test dumped (30 fixed, 80 random, 53
  complete).
- A live run against real applications (release build, helper launching and
  closing each app) found one provider defect that no synthetic tree had:
  `AXUIElementCopyActionNames` answers a general failure for AppKit split
  dividers, so the `actions` fact dropped those elements and reported
  `unreadable`. The `actions` fact and `accessibilityActions` now publish an
  empty list for that answer, and `click` keeps its strict handling.
- Calculator (37 nodes, depth 6) and Font Book (272 nodes, depth 11) matched the
  legacy `tree` on every element id, role, name, automation id, scope, parent,
  rectangle, and enabled, focused, selected, visible, checked, and expanded
  state, with no extra elements, and `observe` reported `helpText` and
  `required` that snapshots never emit. The only element `observe` lacked is the
  lazily created group described next. Every budget run (visited, depth, bytes,
  string length), a rooted sample, release followed by `stale-element`, and
  `no-such-window` after `closeApplication` conformed.
- Both applications gained one depth-3 group on the second read, through
  `observe` and through `tree` alike, so the first read of a just-launched app
  can see one element fewer. Treat it as application behavior, and expect an
  agent's first observation to differ from its second.
- Warm medians of seven runs on the release build:

  | App        | Request             | Bytes   | Wall    |
  | ---------- | ------------------- | ------- | ------- |
  | Calculator | `tree`              | 22,463  | 12.9 ms |
  | Calculator | `observe`, 12 facts | 30,286  | 9.1 ms  |
  | Calculator | `observe`, no facts | ~6,500  | ~4 ms   |
  | Font Book  | `tree`              | 169,695 | 84.5 ms |
  | Font Book  | `observe`, 12 facts | 226,583 | 55.9 ms |
  | Font Book  | `observe`, no facts | 42,395  | 26.8 ms |

  Requesting every fact is about 1.3 times the legacy tree's bytes, because a
  fact a node cannot report repeats its `{ "supported": false, "reason" }` value
  on every node. The helper pipe is not the agent's cost, and the Node
  projection must drop those values from what a model sees. If the local
  pipe ever matters, a compact unsupported form is a candidate contract change.
  Without facts, `observe` is 3.5 to 4 times smaller and about 3 times faster.

Observation items **not run** on macOS: trees
near the 5,000-node limit and the 10,000-record table capacity; a real secure
text field (the rule is covered by self-tests only); and the FluentUI macOS
Storybook application. A hung application and retained memory across repeated
observations are covered in the operation-layer checks below. The snapshot path has no secure-field rule and reports whatever
`AXValue` returns, which is a pre-existing gap that `observe` does not share. The
helper release build also prints one pre-existing warning (`main.swift`, "weak
reference will always be nil").

Bounded observation implementation checks on Windows (Windows 11 x64, Visual
Studio 18, helper built from source with no compiler warnings):

- `furn-desktop-driver-host.exe --self-test` **passed** 690 of 690 checks (548
  before this work). A synthetic provider covers request validation and every
  budget bound, each truncation reason alone (a 10,001-node tree, depth, bytes,
  a fake-clock deadline, a stalled read, a root read past the deadline, and
  `references` capacity of 3 and 0), duplicates, a cycle, stale and unreadable
  elements, cancellation inside a read, secure fields, clipping, fact key order,
  and 300 randomized trees checked against a structural model. Registry cases
  cover pinning, eviction that skips pinned records and their ancestors,
  non-cascading release, and records ending with their window. `observe` and
  `releaseElements` also ran against two real windows in the test process,
  including a password edit, a foreign or unknown `rootId`, and release
  followed by `stale-element`.
- `FURN_NATIVE_DRIVER_TEST=1 yarn test nativeDriver --runInBand` **passed** (6
  passed, 2 skipped as macOS-only). The real helper negotiated
  `boundedObservation` and gave the same `invalid-params`, `no-such-window`, and
  `releaseElements` answers as macOS (the shared helper is now
  `expectBoundedObservation`), and Node's protocol oracle **accepted** all 332
  samples the self-test dumped (32 fixed, 300 random, 30 complete).
- `win32Fixture.contract` "bounds a large tree" **passed**: on the 10,000-item
  fixture tree, `observe` with `maxVisited` 5,000 returned 5,000 nodes with the
  `visited` truncation in 4,624 ms (4,613 ms repeated, identical ids), a 50 ms
  deadline answered in 50 ms with 41 nodes, `tree` and `find` still fail
  `tree-too-large`, and the 5,000 ids released in five chunks of 1,000.

Windows observation items **not run**: a React Native tree (Paper or Fabric),
retained memory across repeated observations of a real session, a hung
application during `observe` (the stalled read is synthetic), DPI scaling other
than the machine's, and the operation layer and MCP adapter against the Windows
helper. Known deviations, documented in the
[Windows README](../native/windows/README.md#bounded-observation): `maxVisited`
equal to the tree size reports `visited` with `unvisited` 0, and a root read
past the deadline reports `unvisited` 0.

Operation layer implementation checks on macOS (the Windows provider and the MCP
adapter are open). The release helper ran through the real server against
Calculator (37 elements) and Font Book (272), each launched and closed by the
helper. Token counts use the `gpt-tokenizer` package's default encoding, a proxy
for any model's own:

- The default outline costs 390 tokens for Calculator against 1,843 for the
  legacy `getTree` (4.7 times fewer), and 1,504 for Font Book against 13,094 (8.7
  times fewer). Warm wall time was 9 ms against 16 ms, and 50 ms against 126 ms. A
  `find` took about 5 ms and 26 ms and answered in 117 to 460 tokens. The
  inputs-only catalog is 1,010 tokens.
- Font Book's whole tree needs `maxNodes: 500` (2,659 tokens); the default 100
  returns 1,051 tokens and says `complete: false` with 172 elements omitted. The
  `nodes` format costs 1.8 times the outline. `deadlineMs`, `maxDepth`,
  `maxBytes`, and `maxVisited` each produced their own truncation reason, and a
  `find` cut off by `maxVisited` was `inconclusive`, never `none`.
- References stayed stable across calls, and `ref-malformed` and `ref-foreign`
  failed as documented. A caller aborting 0 to 11 ms into a call left either no
  journal entry or a journaled `error` of 2 to 13 ms, never quarantined the
  session, and the next observation was complete. 200 pairs of a full `observe`
  and a `find` on Font Book took a median of 66.5 ms (p95 70.1 ms), with
  references held at the element count (272 to 274).
- **The helper leaked memory on every request.** Its resident size grew without a
  plateau: about 25 KB per `probe`, 83 KB per legacy `tree`, and 248 KB per
  500-element `observe`, while Node's heap stayed flat. Neither its stdin reader
  nor its worker thread runs a run loop, so nothing drained their autorelease
  pools. Running each frame and each request in its own pool fixed it: a raw helper
  grew 0.02 to 0.03 KB per `probe` over 4,000 requests, and 3,000 calls each of
  `observe` and `tree` against Calculator through the full server stayed between
  18 and 20 MB after warm-up, with the journal and reference table bounded. A
  gated test now fails a helper that grows more than 8 MiB over 1,000 probes; it
  grew 25 MiB without the fix.
- **A stopped application.** With Calculator under `SIGSTOP`, `observe` and
  `find` each failed after about 1.5 seconds whatever the deadline (500 ms or the
  default), because the system, not the helper, bounds an Accessibility call.
  The error carried no reason, so `automation-failed` now carries
  `target-non-response`, and the response and the journal report it. The next
  `observe` and `find` succeeded 38 ms and 9 ms after `SIGCONT`, the session was
  never quarantined, and the helper needed no restart.

Operation-layer items **not run**: the Windows provider; the MCP adapter and any
client test; generic AppKit and Win32 fixtures (only two system applications were
read); the FluentUI Storybook macOS application; trees near the 5,000-element
limit and the 10,000-record table; a real secure text field; an application that
hangs partway through a walk, and a helper blocked longer than
`cancellationTimeoutMs`; `server.close()` against a host that never settles; and
ownership and security qualification, which belong to M2. Other native codes,
such as `input-unavailable` for a missing permission and `attach-failed`, still
reach a caller as a generic `unknown error` without their `data.reason`; M2 and
M3 decide how each is surfaced.

The Windows identity, input-authority, and event commit asked macOS to adopt
three things. The settlement rule is met by the effect ledgers above: both
helpers report `effect`, and Node settles them identically. The other three
were checked against the macOS helper:

- **Hit-test ownership already held.** `hitTest` returns an unregistered
  synthetic `external-window` snapshot when the element under the point belongs
  to another process or to another window, and never registers a foreign tree. A
  live hit test at the top-left corner of the screen, which another process owns,
  returned that snapshot.
- **Reclamation and fingerprints.** Read from the code, not measured. Element
  ids are never reused, one record exists per `AXUIElementRef`, and each action
  checks that the process is alive and that the element still answers a role
  read. Records end only on `releaseElements`, `closeWindow`, `closeApplication`,
  or disposal, and the 10,000-record cap fails closed without evicting. No
  fingerprint compares the role or identifier before an action. Whether the
  Accessibility server can hand the same token to a different element has not
  been measured, so a fingerprint waits on that evidence.
- **`closeWindow` published an event it should not have.** The protocol says a
  window closed through `closeWindow` publishes no event, but the observer
  thread published `window-closed` whenever the destroyed notification arrived
  before the command forgot the window. Against Calculator, 4 of 4 closes
  published it. The helper now marks the window before it presses the close
  button, still records the destruction in the event log, and publishes nothing;
  a failed press removes the mark. The same 4 closes then published no event.
  Two self-test checks cover both paths and fail when the mark is disabled, and
  the fake host no longer publishes for `closeWindow` while keeping its log
  entry.

M2 slice 1 (the service boundary) is checked against the fake host only, with
no native provider, real client, or Windows run. Its tests cover every route
(including unknown ones) with no grant, indistinguishable rejection of a
missing, malformed, wrong-secret, revoked, and foreign grant, rejection before
the body is read, ownership from another grant (including a reused label and a
caller that would queue behind the owner), target scoping, startup failure on an
unregistered grant target, contention without identifiers, quarantine without a
session id, revocation draining, and an unchanged service without an authority.
Disabling the pre-queue ownership check fails exactly the queueing test. The
review found that revoking a grant while its session was still launching left
the session, and its target, held with nothing able to address it; revocation
now waits for creates in flight, and a test covers it. Not run: a review by a person on the boundary (required before this milestone
completes, per [the security model](security.md#review-triggers)), a native
provider behind a protected service, and timing measurements of the
authentication path. An automated security review and code review of the slice
found a create that authenticated before a revoke and then reached the session
manager, which left a session owned by a dead grant; revocation now refuses that
create, and a test fails without the check. They also found a differing
stack trace between a missing and a foreign session, a client that printed its
token when serialized, a `null` authority that disabled authentication, and a
flaky test credential; all are fixed. Left open: revocation does not abort a
command already queued or running (a long `implicit` wait keeps the target until
it ends), which the lifecycle slice's cancellation must cover.

Slice 2 adds focused tests for immutable private records, root identity and
permissions, traversal, symlinks, hardlinks, oversized records, macOS ACLs,
descriptor validation, verifier-before-credential ordering, stale service
incarnations, and redirect rejection. The real WDIO contract now exercises
connected, attached, and managed browsers with a grant, including a typed
custom command and checks that options, capabilities, and ordinary output do
not expose the token.

The opt-in macOS native contract passed after adding a protected service
around the real helper: unauthorized and out-of-scope callers did not reach
native probe, an authorized caller completed native probe, and a revoked grant
was rejected. `FURN_NATIVE_DRIVER_TEST=1 yarn test nativeDriver` passed 6 tests;
2 were skipped (Windows and stable-signing paths). This does not qualify
real-application session ownership, physical input, or revocation of in-flight
native mutations. The Windows storage and verifier evidence is in the Windows
implementation checks above; the new discovery boundary's human security review
remains open.

The macOS service verifier's helper built with `-warnings-as-errors`, and
`--self-test` passed, including 33 new URL, start-time, claim, listener-policy,
and live describe/verify checks. `FURN_NATIVE_DRIVER_TEST=1 yarn test
--runInBand serviceIdentity.contract` passed 15 macOS cases against real
processes and listeners: describe, exited and foreign processes, listener
ownership, start, executable (including a case-changed path), and session
mismatches, an unused port, address refusals, IPv6 and IPv4 separation, a
same-user 0.0.0.0 or `[::]` wildcard sharing the port, and a Python listener with
`SO_REUSEPORT`. The kernel rule for other users' binds rests on a manual test on
macOS 27.2 recorded in [the macOS verifier](security.md#macos-service-verifier);
the contract does not run as a second user, an administrator, or root.

Read [architecture](architecture.md), [service integration](service.md),
[security](security.md), [contributing](contributing.md),
[macOS provider](../native/macos/README.md),
[Windows provider](../native/windows/README.md), and the
[native protocol](../native/PROTOCOL.md) when implementing this plan.
