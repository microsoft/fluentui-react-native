---
id: storybook-desktop.contributing
kind: instruction-reference
owner_paths:
  - packages/agentic/storybook-desktop
---

# Contributing

Configuration and platform adapters live under `src/config/`; manifest
extraction and target identity live under `src/driver/`; command lifecycle
and service ownership live under `src/cli/`; CSF callback extraction and worker
execution live under `src/testing/`.

The channel child in `config/server.cjs` constructs its native driver through
`@fluentui-react-native/desktop-test/driver-service`. Keep recovery storage,
helper policy, authority, descriptor publication and settled driver shutdown
in that shared harness implementation, not a parallel Storybook copy.

Agent manifests use `config/controlled-channel.cjs`, not upstream
`createChannelServer`: only public index generation is reused. Do not add a
WebSocket relay or an HTTP mutation route to this adapter. Runtime events must
remain socket/epoch authenticated, navigation uses driver-owned settlement,
and protected args stay refused. Manifest-backed smoke traversal must acquire
and release its driver session before authored test sessions start.

## Generated manifest trust

`config/generated-contract.cjs` is the dependency-free source of the strict
driver-manifest version 5 (with version 3 and 4 read compatibility), private-credential
version 1, and parent-handoff version 1 schemas. Unknown generated fields fail, and authored plans and case
options remain validated by their owning desktop-driver validators. Extracted
case options retain their separately validated `inputSource` metadata.
Only a protected v5 `agent` record can carry the target's `screenReader` profile.
The verified channel service generates a separate temporary Windows fixture
tag in memory, not in the manifest, runtime bundle, test arguments or worker
environment. It passes the tag to the native helper and sends it over the
authenticated socket only when preparing a `desktop-announcement-fixture` story.

The public generated JSON contains credential references, never either nonce.
`src/driver/generatedManifest.ts` publishes a credential record and bridge-only
runtime data module through desktop-driver's owner-private storage adapter:
POSIX directory/file modes `0700`/`0600` with ownership/ACL checks on macOS,
and the native owner/DACL/reparse/root-identity boundary on Windows.
Windows uses a deterministic, project-specific child of the helper-selected
per-user known-folder root, not the generated workspace directory: a hosted
workspace's ancestors can grant other principals child replacement rights.
Both the parent and child are opened by the existing native adapter; neither
ACL requirements nor reparse/root-identity checks are relaxed. The adapter's
validated root, not `LOCALAPPDATA` or editable manifest fields, chooses the
location. Its closed refusal reason is included in Storybook diagnostics.
Application attachment leases stay in that private namespace. Their random nonce
is independent of the runtime bridge nonce; the lease nonce never reaches Metro.
Publication resolves the existing generated directory once, so symlinked project
paths and macOS `/var` aliases work without weakening subsequent ancestor checks.
Native smoke and supervisor-owned macOS Storybook drivers use desktop-test's
retained application wrapper inside the supervised channel. Install the bridge
observer before retained launch so its initial render cannot be missed.
On Windows and Win32, `src/driver/retainedApplication.ts` publishes the
native PID/start/AUMID or executable through `applicationLease.ts`, which
verifies the parent handoff before opening protected DACL storage. The owner
retains only a digest receipt; replacement and cleanup cannot overwrite or
remove another lease. A changed record fails cleanup explicitly. Native
application cleanup must settle before lease withdrawal. The leaf
`config/application-lease.cjs` remains an adapter, not a lifecycle coordinator.
`config/register-windows.ps1` only installs framework dependencies and registers
the built package. It refuses before registering when the package identity is
registered from another install location; never add service, application, or
smoke supervision to it.

The parent resolves the native helper independently and passes its artifact
plus manifest, credential, and runtime-module hashes through inherited
`STORYBOOK_DRIVER_HANDOFF`. The actual channel child rejects a mismatched
manifest before verifying or spawning that helper, including before opening
Windows private storage. A hash inside the editable manifest is not authority.
Metro receives the canonical schema locator through the parent's
`STORYBOOK_GENERATED_CONTRACT`, verifies the manifest and private data module
against the handoff, and never reconstructs credentials from public JSON.
The locator is trusted process configuration, not a manifest-controlled path.
This keeps the integration CLI peer-free; the runtime remains app-owned.
Windows Metro indexes the constant workspace stub and reads the pinned private
projection through a digest-keyed transformer, rather than a cross-volume
watch folder. The bridge nonce is still private source data; it is not copied
into public generated output. macOS keeps its existing private-module path.
Windows namespace identities and path comparisons normalize drive letters,
separators, and casing; manifest and credential byte digests remain the
independent trust binding.
macOS driver and manifest-backed smoke contribute desktop-test's read-only
lease maintainer using the verified helper, pinned manifest and private nonce.
The resource settles after the channel and never adopts an existing lease.
Attached tests wait for its publication without writing or owning the record.
The command factory must forward `createPrivateStorage` as well as native
helper adapters. Portable CLI tests inject storage instead of accidentally
depending on their host; production credential publication remains unsupported
on hosts other than macOS and Windows.

Metro and channel commands request correlated owned-listener receipts from
desktop-test's process lifeline. The receipt requires the bound listener to
receive the actual HTTP readiness probe, and the channel and driver-ready
receipts must identify the same process.
Do not replace this with a port precheck or allow a listener observed by PID
alone to authorize adoption or cleanup.
The hosted-driver acquisition returns this receipt without presenting
readiness or waiting for shutdown. Both CLI entry points let the neutral
supervisor publish management first and emit canonical identity fields with
Storybook-specific details nested under `integration`.

Do not launch a native channel by copying only a generated manifest or by
inventing a handoff from its fields. Use the owning CLI lifecycle. The explicit
fake-driver fixture mode has no native helper or credentials and is not a
production trust path. Exercise Metro evaluation only under controlled fixture
roots because its legacy, non-driver path still generates a runtime data module.
Generated modules contain only `export default <JSON>`; executable loader
source stays constant and obtains the data through Metro's resolver.

Input lanes cross these areas. The descriptor schema, merge, and per-case
decision belong to `@fluentui-react-native/desktop-driver/authoring`; do not
copy them here. `src/cli/inputLane.ts` resolves the requested lane,
`src/testing/selection.ts` decides every case before launch and renders
`test --list`, `src/testing/laneVerdict.ts` judges a lane run's accounting, and
`config/server.cjs` masks the accessible lane's physical input on the driver.
`config/transform-story-tests.cjs` is both the Metro Babel plugin and the shared
AST library: its `rejectDirectInput` check runs from `src/testing/extractWdioTests.ts`
only, because the Metro transform has no validated descriptor to judge by.
Run-owned extraction entries retain digests for every helper module that
check reads, including transitive helpers and unreadable files. Recheck those
dependencies on a cache hit; a source-file digest alone cannot preserve the
direct-input policy when helpers change.

Keep story callbacks statically extractable and authentication checks
fail-closed. Update references when commands, supported config, outputs, or
readiness contracts change.

Shared lifecycle timeout values live in [`config/timeouts.cjs`](../config/timeouts.cjs),
with TypeScript declarations in `config/timeouts.d.cts`. The CLI, channel and
tests import those production values rather than duplicating numeric defaults.
Keep overrides local to a test, or name fixture constants when several tests
share them.

Authenticated bridge epochs are recorded by `BridgeEpochJournal` in the
service factory's private endpoint/target namespace, separately from settlement
and quarantine. The record binds renderer and epoch to a native-verified PID
and process start time. On every native endpoint, `createApplicationIdentityResolver` uses the
session helper's read-only `inspectApplication` operation: descriptor/lease
verification and exact-window discovery never acquire another controlling
lease or alter window/element records. The existing per-incarnation application
lock still excludes foreign controlling services. Windows/Win32 retain their
full native executable/session/AUMID evidence at the driver boundary; the epoch
journal intentionally keeps its existing PID/start schema. Identity resolution
never falls back to a temporary controlling attachment, including on an older
helper that does not implement inspection.
Readiness remains disabled until the record is published; a missing startup
lease can be retried on the next story command, never assumed verified.
After a service restart, only a matching record, a `running` exact-incarnation
probe, and a matching current native identity justify `relaunch-required`.
Initial absence, an unknown/failed probe, or a replaced process stays
`bridge-unavailable`, with no navigation dispatched. Proven exited/replaced
records are removed; reauthentication replaces the old epoch. Neither record
nor relaunch guidance clears settlement quarantine or promises transparent
upstream reconnection.

Run `yarn format`, `yarn lint`, `yarn build`, and `yarn test` from this
package. Validate static manifests and the affected app's bundle/native smoke
when changing runtime behavior.

Keep inline WDIO contract modes focused on distinct behaviors (named cases,
settlement, smoke, protection, and input lanes). Retain real workers for
process-boundary assertions. Give contract children and their workers an
owned cancellation/drain path; leave time for cleanup before Jest's outer
deadline. Scale fixture-only startup and watchdog budgets with
the shared repository `testBudget(ms)` helper,
not the intentional worker timeout used to prove cancellation.
