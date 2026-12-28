# Fluent React Native Storybook

This workspace runs the Fluent React Native component catalog on macOS,
Windows, and Win32. The app owns component-package discovery, app identity,
platform exclusions, and native project configuration. Shared desktop test and
Storybook behavior lives in the package references linked below.

## Start and run

Install dependencies and build from the repository root:

```sh
yarn
yarn build
```

Run the workspace's declared Storybook commands:

```sh
yarn storybook manifest --macos
yarn storybook bundle --macos
yarn storybook smoke --macos --mode stories-and-tests
```

Replace `macos` with `windows` or `win32`. Use `yarn storybook test
--<platform> --list` to discover executable story-test names. Add
`--input accessible` to `test` or `smoke --mode stories-and-tests` to exclude
cases that need physical input, or `--input physical` on an unattended
machine. Accessible runs avoid pointer and keyboard injection, but may still
activate windows or change focus; keep desktop workloads exclusive. Runtime IDs and
listener ports are available through the app's `desktop-driver` command.
See `agent-map.yaml` for the current command contract and paths.

## Protected announcement fixture

`desktop-announcements--tagged` adds a test button that asks React Native
to send a message. The test checks that a new, matching line appears in
NVDA Speech Viewer. It does not test how NVDA describes the button itself.
This story is off by default.

Use an isolated, unlocked console desktop with one reader, one supervisor
and no other workloads. Follow the [Windows reader setup](../../packages/agentic/desktop-driver/native/windows/README.md)
for NVDA Speech Viewer. Use `en-US`. Do not set a fixture token:
the protected channel creates a fresh one. Do not record the reader window,
enable verbose transport logs or preserve its history.

After the repository build and native helper setup, run from `apps/storybook`
in PowerShell. Use `--win32` throughout instead of `--windows` for REX Paper.
Windows Fabric requires a prepared RN Test App and the matching Visual Studio
packaging tools. The supervisor retains the app and binds its runtime to this
driver. Wait for readiness before attaching.

```powershell
$env:FURN_STORYBOOK_READER = 'nvda'
Remove-Item Env:\FURN_STORYBOOK_ALLOW_READER_AGENT -ErrorAction SilentlyContinue
yarn storybook test --windows --list --input accessible --story desktop-announcements--tagged
yarn storybook driver --windows --agent --input accessible
```

In a second terminal with the same reader setting, run one consumer at a time.
Keep Storybook in the foreground during capture. The first MCP run must
report denied access without probing the reader. The protected WDIO runner
has a separate grant.

```powershell
$env:FURN_STORYBOOK_READER = 'nvda'
$env:FURN_STORYBOOK_MCP_TEST = 'denied'
yarn workspace @fluentui-react-native/desktop-mcp test server.test --runInBand -t 'protected native Storybook'
yarn storybook test --windows --attach-agent --input accessible --story desktop-announcements--tagged
```

Stop the driver with Ctrl+C and wait for cleanup. In the first terminal set
`$env:FURN_STORYBOOK_ALLOW_READER_AGENT = '1'` and rerun the driver command.
This grants access to reader text, not just the test result. In the second
terminal repeat the MCP command with `FURN_STORYBOOK_MCP_TEST` set first to
`allowed` (cancel a pending read), then to `focus` (switch away and back
within four seconds of the prompt). Each run must reject the interrupted
mark, relinquish the session, reopen, activate the fixture and receive one
fresh sample. The test uses verified supervisor discovery, not a URL or a
supplied grant. Wait for confirmed relinquishment before running WDIO again.
Stop the driver, close the disposable reader session and clear the three
opt-in variables when finished.

**Narrator is not yet verified for this story.** To reproduce the gap, use
`'narrator'` instead of `'nvda'` in both terminals and follow the Speech
Recap setup in the Windows reader guide. The permission and interruption
checks passed, but the expected message did not appear in the captured sample.

Both profiles expect exactly `Storybook signal` after the private prefix,
with `mode: latest`, `complete: false` and `truncation: sampled`. NVDA
(`furn-fixture-speech-viewer-v1`) needs a complete line. Narrator
(`furn-fixture-speech-recap-v1`) needs a settled utterance. Neither proves
ordering, silence or completeness. Treat deadline, overflow, permission,
profile, context and availability failures as distinct non-passing results.
Check the run's ordinary command logs and report for absence of the phrase,
fixture prefix, credentials and cursors; record only status, not matched data.

Local Windows console results (2026-12-23, elevated runner, `en-US`):

| Endpoint       | Reader        | Protected WDIO       | Protected MCP                                       |
| -------------- | ------------- | -------------------- | --------------------------------------------------- |
| Windows Fabric | NVDA          | Passed: fresh sample | Passed: denial, cancellation, focus loss, recovery  |
| Win32 Paper    | NVDA          | Passed: fresh sample | Passed: denial, cancellation, focus loss, recovery  |
| Windows Fabric | Narrator beta | Failed: no match     | Failed: fresh read reached the four-second deadline |
| Win32 Paper    | Narrator beta | Failed: no match     | Failed: fresh read reached the four-second deadline |
| macOS Fabric   | VoiceOver     | Not run              | Not run: requires a Mac and qualified fixture       |
| macOS Paper    | VoiceOver     | Not run              | Not run: requires a Mac and qualified fixture       |

On both Windows hosts, the denied MCP session could not mark, while WDIO
retained its independent grant. With the MCP grant, cancellation and a
foreground switch invalidated the old mark for both readers. A new session
could mark and activate the button. Only NVDA returned the expected sample;
the Narrator runs remain failures, not skips. The RN notification did not
yield a matching Speech Recap sample. This does not establish whether it
was spoken aloud. Ordinary run reports and command logs contained no
fixture speech, tags, native cursors or grant credentials.

Use a dedicated, unlocked interactive Windows console with the matching
reader profile and runner integrity. These results do not qualify Remote
Desktop, a locked or headless runner, or hosted CI. The portable worker
and adapter tests use fake hosts and do not qualify native endpoints.

## Platform notes

- macOS defaults to Fabric; `--paper` selects Paper. Run bundle before prep
  when CocoaPods must embed the bundle. Regenerate Pods/project with prep when
  switching renderer. Driver launches pass `--storybook-disable-dev-loading-view`
  to suppress the Metro sheet before the embedded bundle loads. Interactive
  launches without this argument keep the usual development UI.
- Windows uses the generated RN Test App project.
- Win32 uses the prebuilt REX Paper host. Bundle before run; building a native
  host is unsupported.
- Windows Accordion and Win32 Accordion/ListItem are currently excluded from
  the catalog because of native host failures. Use generated manifests rather
  than relying on story counts from older runs.

Generated projects, Pods, manifests, reports, and build products are disposable.
Change the owning config or source instead of generated output.

## Visual capture

`yarn visuals pack <run-id>` compares normalized static captures with the
matching endpoint, renderer, architecture and scale. If the PNG hash differs,
it tolerates one extra uniform padding row at the top or bottom and sparse
antialiasing differences along opaque neutral edges. The latter must fit both
0.2% of the crop and 32 pixels, with a total intensity difference of at most
six black-to-white pixels. Color and alpha changes still require review.

An equivalent capture keeps the existing baseline. The receipt records
`unchanged` with the actual capture and previous hashes; raw evidence is not
resized or rewritten. Motion samples do not use this comparison.

## Package guidance

- Storybook integration, CLI, discovery, and callbacks:
  `packages/agentic/storybook-desktop/references/README.md`
- App/suite configuration, lifecycle, WDIO, and reports:
  `packages/agentic/desktop-test/references/README.md`
- Native helper, service, and WebDriver:
  `packages/agentic/desktop-driver/references/README.md`
- On-device bridge, Metro, theme, and chrome:
  `packages/agentic/storybook-desktop-runtime/references/README.md`
