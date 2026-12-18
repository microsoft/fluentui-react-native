# React Native Desktop Storybook

`@fluentui-react-native/storybook-desktop` integrates React Native Storybook
with the neutral `@fluentui-react-native/desktop-test` lifecycle and
`@fluentui-react-native/desktop-driver`. It provides configuration, static
story discovery, isolated CSF test callbacks, CLI commands, and an optional
smoke lifecycle.

## Quick start

Use the `storybook` and `desktop-test` integration in the app workspace. Keep
app identity and story package discovery in the app's `desktop.config.mts`;
keep native stages in declared workspace scripts.

```sh
yarn storybook manifest --macos
yarn storybook bundle --macos
yarn storybook smoke --macos --mode stories-and-tests --reporter ndjson
```

Read [integration](references/integration.md) for app wiring and
[commands](references/commands.md) for stage selection. Use
[story-tests](references/story-tests.md) to author inline `wdio` callbacks.
Use `--reporter json` for bounded machine-readable summaries or NDJSON for
live progress.
Executable story artifacts include bounded phase/lifecycle observations;
see [story-test diagnostics](references/story-tests.md#timing-and-lifecycle-observations).
Part of #4435.
Driver-owned navigation selects directly on the authenticated runtime socket,
then verifies correlated readiness and the native marker without a competing
HTTP mutation; see [readiness](references/readiness.md). Test extraction is
cached by source content within its owning run, without reusing previews,
workers, or sessions.
Agent-served channels reject alternate HTTP mutations and never relay client
WebSocket frames; selection/reset go through the session-owning driver grant,
and args remain unsupported. Non-agent channels are explicitly legacy
unprotected mode; see [integration](references/integration.md).
Generated driver manifests contain no credentials. Owner-private bridge and
attachment records have separate nonces, and child processes require the
parent's independent manifest/helper handoff before starting native services.
The [reference index](references/README.md) routes platform, readiness, and
troubleshooting tasks.
Package agents should start from [AGENTS.md](AGENTS.md).

## Responsibilities

Use [selective native capture](references/commands.md) to collect individual named story elements without running
the full catalog or authored behavior tests.

- This package owns Storybook-specific configuration, story extraction,
  authenticated channel orchestration, isolated callback execution, and
  platform-specific Storybook lifecycles.
- `@fluentui-react-native/desktop-test` owns general app/suite configuration,
  native lifecycle composition, WDIO suites, and aggregate reporting.
- `@fluentui-react-native/storybook-desktop-runtime` owns the on-device bridge,
  Metro integration, theme host, and chrome.

For the app, native build and Metro workflows, use the consuming Storybook
workspace's own README and `AGENTS.md`.
