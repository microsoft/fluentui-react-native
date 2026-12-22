# Agentic Components Storybook

These instructions apply to the `apps/storybook` consumer. Shared CLI, app
configuration, driver, and runtime behavior belongs to package-owned guidance:

- `packages/agentic/storybook-desktop/references/README.md`
- `packages/agentic/desktop-test/references/README.md`
- `packages/agentic/desktop-driver/references/README.md`
- `packages/agentic/storybook-desktop-runtime/references/README.md`

## App-owned configuration

- Read `agent-map.yaml` for stable paths, declared scripts, and runtime
  discovery commands. Keep it compact; the runtime story catalog is
  authoritative. Give a generated source a nested `path` and
  `policy: generated-…`: `check-agent-instructions` validates other sources
  against Git, so ignored local build output cannot satisfy it.
- `desktop.config.mts` owns app name, package discovery, platform story
  exclusions, and native command exceptions. Do not duplicate this
  configuration in runtime source. Match excluded component directory names
  exactly; a negated Storybook glob can also drop bundled prefix neighbors
  that manifest extraction still advertises.
- `app.json` owns native identity and `storybook.testIDPrefix`.
- Keep `src/storybook.requires.ts` generated. Change app config and regenerate.
- Use `yarn storybook <command> --<platform>` or the app's `desktop-driver`
  script. Run package scripts rather than guessed Metro, CocoaPods, Xcode,
  Jest, or TypeScript commands.

## Native app workflows

- macOS defaults to Fabric. Use `--paper` only when qualifying Paper and rerun
  `prep` when switching renderer. Bundle before prep if Pods must embed the
  JavaScript bundle. `macos/Podfile` adds the hand-authored `macos/StorybookLaunchSettings.m`
  to the app target. Pods, lockfiles, workspaces, build products, and DerivedData are generated.
- If `prep` fails in React Native Test App with `JSON.fast_generate` missing,
  check the JSON gem loaded by CocoaPods. JSON 3 removed that API. Use a
  compatible toolchain for `prep` (or activate an already-installed JSON 2
  with a command-local Ruby preload); do not patch generated dependencies.
- macOS native smoke uses the instance-specific bundle embedded in the app.
  Driver launches suppress the dev loading sheet before React starts. The
  interactive development commands still use Metro and its loading UI.
- Windows project files and registrations are generated. Preserve the app's
  declared helper and identity setup.
- Win32 uses the prebuilt REX Paper host. Bundle before run; native build is
  unsupported. Keep app-owned story exclusions in `desktop.config.mts`.
- Windows and Win32 exclude Dialog, Select and SpinButton; only Windows includes the Fabric Rating and Slider
  previews. Both exclude Accordion; Win32 also excludes List/ListItem pending the native child-host check.
  Remove exclusions only after the owning component is verified on that endpoint.

## Diagnostics and validation

Use `yarn storybook manifest --<platform>` to validate static extraction,
`yarn storybook instance --<platform>` for actual ports and target identity,
and `yarn storybook --verbose smoke --<platform>` for owned runtime
diagnostics. Use the platform agent map for additional commands. Prefer
target-scoped capture through `desktop-driver`; screenshots do not replace
accessibility lookup.

For the separate visual workflow use `yarn visuals plan <platform>` after manifest discovery and review the selected
IDs before `smoke --capture-plan`. Follow the [Overview inventory and approval rules](../../packages/agentic/components/references/tests-and-stories.md#visual-review-of-native-stories).
Keep desktop capture out of the existing full-catalog PR smoke lanes.

If owned macOS smoke launches an app but cannot establish its exact lease,
follow the desktop-test lifecycle recovery guidance before retrying. Once
settled, use `storybook driver`, `storybook run`, and `storybook test` for a
verified attach-only qualification; report authored cases separately from full
smoke traversal. Clean up the separately launched app by its exact identity.

Use the package references for the native helper, authenticated readiness,
reporting, and smoke contracts. Respect the
[repository permission rules](../../references/agents/repository/permissions.md),
including separate authorization for privacy changes and unrestricted capture.
After dependency or workaround changes, regenerate native dependency sources
and clean-build. Finish code/configuration changes with
`yarn clean-lage-cache` then `yarn lage buildci` (R-VALID-003).
