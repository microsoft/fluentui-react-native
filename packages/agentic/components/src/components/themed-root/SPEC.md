---
name: themed-root
platform: react-native (Windows, macOS)
status: implemented
source: ./spec/source.json
tokens: ./spec/tokens.json
accessibility: ./spec/accessibility.md
interaction: ./spec/interaction.md
usage: ./spec/usage.md
---

# ThemedRoot

## Scope

ThemedRoot connects a scene's theme, surface and input modality to a single React Native View.
It is not a navigation container or a focus scope.

## Public contract

- **THR-001:** Forward children, the React 19 `ref`, native and desktop View props to `root`.
  Keep the same View and children mounted across appearance, theme and paint changes.
  Do not forward provider options or `surface` to View.
- **THR-002:** Inherit the nearest theme source (including raw legacy boundaries), requested appearance,
  appearance source and fallback, overriding only supplied fields. Without a source use the cool Flex
  theme. Explicit `theme` starts a new configuration. Preserve the provider's plugin inheritance,
  explicit clearing and lazy conversion rules.
- **THR-003:** Share one live input controller per scene, including nested roots with explicit themes
  and popup input boundaries. Track only at the outer root and popup boundaries. Preserve caller
  handlers, responder ownership and independent scenes.
- **THR-004:** Follow [Surface SRF-005](../surface/SPEC.md). Resolve `surface` beneath the new provider.
  Only an outer Flex root paints the theme default implicitly. `false` disables paint. Preserve
  inherited Card policy when not painting unless `theme` is explicit. Caller style wins over paint
  without changing the region. Legacy roots require no adapter for unpainted or direct colors.

## Platform behavior

Use View layout, accessibility and events on macOS, Windows and Office Win32. Do not add role,
focusability, padding or motion. Mobile hosts omit desktop keyboard tracking.

## Divergences

`themed-root-local-foundation` (accepted): the locked Flex catalog has no scene root. Adopt the
native View contract and existing FURN scene semantics, adapting ref delivery to React 19.

## Conformance

Exercise outer roots without a test wrapper. Verify ref and child identity, source changes, input
isolation and nested Card policy. Check appearance, descendant accessibility and physical input
on macOS Paper and Fabric, Windows Fabric and Office Win32 separately from JavaScript tests.
