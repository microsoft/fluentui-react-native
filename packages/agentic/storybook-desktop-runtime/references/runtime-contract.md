---
id: storybook-desktop-runtime.contract
kind: instruction-reference
owner_paths:
  - packages/agentic/storybook-desktop-runtime
---

# Runtime contract

## Bridge and readiness

The app and story root expose native test-ID markers and app-manifest-derived
identity. Runtime hello challenges authenticate with a private nonce; story
ready/error events correlate instance, target, request/run IDs, and preview
generation. Each named test gets a keyed preview remount. Preserve these
contracts and fail closed on stale or uncorrelated messages.

The version-2 challenge/hello binds a fresh connection epoch. Prepare messages
carry that epoch and a strictly increasing selection sequence. A synchronous
selection ref fences callbacks from superseded React trees before effects can
commit. Version-1 ready events and native marker JSON share the data-only
`storyMarker.ts` producer: `connectionEpoch`, `markerVersion`,
`previewGeneration`, `requestId`, `runId`, and `storyId`. The driver tests
the actual producer against its verifier without Node globals.

On a tagged Windows or Win32 fixture, `useDesktopFixtureAnnouncement()`
returns a callback for synthetic speech only. The bridge separates the tag
from selection data before creating a marker. The callback is absent without
a tag and stops working on cancellation, reselection or disconnect. Never put
the tagged string in an accessible label, story args, ready event or diagnostic.

Cancellation retains a canceled selection, hides its story content, and
suppresses ready/error callbacks; old prepares cannot revive it. Channel
disconnect cancels the current selection. A replacement epoch rejects
previous-epoch messages, but this runtime does not add transport reconnect.
Different-story late trees are hidden; upstream same-story navigation has no
request identity and cannot be proven fenced. The driver therefore retains
unknown-effect quarantine after interrupted navigation, even after a new
hello. Keep this boundary explicit rather than claiming transparent recovery.

Win32 remounts the entire preview subtree for each test generation, including
the story viewport, so retained scroll position cannot put the next test's
controls behind the chrome. Sidebar and addon preferences remain outside that
remount.

The macOS and Win32 story decorators use a scrollable viewport with
naturally sized content. Small stories remain centered; oversized stories
start within the viewport and can scroll instead of overflowing behind the
chrome. The content container grows to fill short previews, rather than
fixing tall stories to the viewport height. Native keyboard focus can scroll
later controls into view without changing their size.
Windows retains its non-scrolling, fixed-height centered story container;
the macOS viewport does not wrap Windows stories or nest their scrollers.

## Theme and chrome

One Flex `ThemedRoot` covers the app, toolbar, and chrome, so the Storybook
chrome and story canvas always use the Flex theme. The root registers `fluentToFlex`
and `flexToFluent` from `@fluentui-react-native/design/interop` so stories can
use either model under Flex or Fluent. Story content receives the
selected theme through a nested `ThemeProvider` that adds no view and shares the
root's input modality. Theme changes update the preview and chrome without
replacing the Storybook instance. macOS and Windows keep upstream LiteUI; Win32
uses the package's desktop chrome with persistent resizable sidebar, story
preview, bottom addon panel, and optional Callout-backed pop-outs. Do not add
mobile drawer portals or window-dimension assumptions to the Win32 host.

For `smoke --capture-plan` only, the parent marks the digest-bound runtime module with `capturePreview`.
The initial UI retains its chrome for startup verification. During a capture selection the themed story
occupies the available canvas without the sidebar or addon panel, so small hosted desktops can fit the
Overview. Keep the explicit story background, keyed remount and native root marker. This flag is not a
story argument, driver capability or editable manifest field.

`ThemePicker` and `useThemePicker` from `@fluentui-react-native/components/test` supply the toolbar and its
selection state. The runtime maps the source to a theme reference, registers the adapters, and maps Flex tokens
to Storybook chrome colors. The toolbar shows the applicable axes for each source:

| Axis     | Test-ID segment | Values                                                                                                      |
| -------- | --------------- | ----------------------------------------------------------------------------------------------------------- |
| Theme    | `source`        | `flex`, `fluent` or the optional `office` source                                                            |
| Scheme   | `scheme`        | Flex/Fluent: `light`, `dark`, `system`. Office: `Colorful`, `Black`, `DarkGray` and `system` when available |
| Contrast | `contrast`      | `standard` or `highContrast` on Flex and Fluent only                                                        |
| Tone     | `tone`          | `cool` or `warm` on Flex only                                                                               |

The chrome and story themes receive the selection as one structured appearance
request. Office story content uses the injected pane and card sources and their plugins, not the chrome's
Flex tokens. System follows the Office host; losing either region switches to a visibly simulated Colorful
preview. Named previews never change the host. Flex tone and the non-Office scheme and contrast are remembered.
The default,
Flex, light, standard, and cool, does not depend on the host appearance. The
toolbar is `<prefix>-theme-toolbar`; each axis trigger is a combobox with test
ID `<prefix>-theme-<segment>` that reports its value and expanded state; its
open menu is `<prefix>-theme-<segment>-menu`; and each option is
`<prefix>-theme-<segment>-<value>`. One menu is open at a time, and selecting
an option closes it. Native story tests can select a theme configuration
through these IDs before asserting.

Opaque platform colors may be unusable by Storybook JavaScript color
utilities. Preserve native tokens; use the documented contrasting theme color
fallback for the chrome and warn when substituting. Keep story background
overrides higher priority than defaults.

## Metro and source ownership

`config/metro.cjs` composes resolver behavior and generates the runtime
data module when evaluated without a driver manifest. Treat loading it as a
write-capable operation; config tests must use controlled fixture roots.
Diagnostics should use the package's owning app scripts and inspect only the
generated files they need.

The resolver block list excludes `storybook-desktop.generated/wdio`, where
story-test runners create and delete per-run workspaces, because a retained
Metro outlives many runs. On Windows, without Watchman, Metro uses
metro-file-map's `FallbackWatcher`. The repository patches
`metro-file-map@0.83.8` (`.yarn/patches`) with upstream's guard, so a directory
deleted before `fs.watch` attaches reports an ignorable error instead of
crashing Metro. Remove the patch when the pinned Metro includes that guard.

Driver-backed Metro does not generate a credential-bearing public file.
The parent supplies `STORYBOOK_DRIVER_HANDOFF` and the canonical schema locator
`STORYBOOK_GENERATED_CONTRACT`; the integration package owns these strict,
versioned contracts without adding runtime/UI peers to the CLI. Metro rejects
unknown generated fields and mismatched manifest/module hashes before using
the owner's private bridge-only module. It never uses the generated helper
path or receives the independent application-attachment nonce. The parent
publishes credentials through OS private storage, not default-mode files.
On Windows the projection still contains the bridge nonce and remains in the
helper-selected protected per-user namespace. That location can be on `C:`
while the workspace is on `D:`; Metro's file map cannot represent this
cross-volume source. Only the package's constant workspace stub enters that
file map. A custom `transformerPath` delegates to the existing Metro worker,
substituting the independently pinned private data buffer for that stub.
The worker rechecks its digest before compilation, and its cache key includes
the projection digest so a new bridge nonce cannot reuse a stale transform.
Existing transforms, minification, and workspace watch roots are preserved.
No Windows private-source watch folder or public generated credential copy is
created. As before, the bridge nonce becomes application-bundle data, but the
attach credential is never supplied to Metro. macOS retains its existing
private-path resolution and watching behavior.
The generated module's only statement is `export default <JSON>`; the constant
runtime loader imports it through Metro's resolver instead of embedding values
in executable polyfill source. The old global instance remains a compatibility
fallback for existing app-owned polyfills.

React Native platform variations belong in platform-specific files. Build and
test through the consuming Storybook workspace for the affected endpoint.
