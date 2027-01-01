---
name: surface
platform: react-native (Windows, macOS)
status: implemented
source: ./spec/source.json
tokens: ./spec/tokens.json
accessibility: ./spec/accessibility.md
interaction: ./spec/interaction.md
usage: ./spec/usage.md
---

# Surface

## Scope

Surface paints an application region and supplies the default fill for Cards inside it. A region is a
visual choice, not a layout direction, an accessibility landmark, or a new theme. This contract covers
color-backed regions only. Native materials and named palette variants are outside this contract.

## Public contract

- **SRF-001:** Render one React Native View (`root`) with ordinary children. Forward its React 19 ref,
  events, accessibility props, desktop tooltip and layout props to that View. Add no padding, clipping,
  border, role, focus target or input handling.
- **SRF-002:** `value` accepts a region name, a neutral Flex surface key in `{ flex }`, or a native
  color or light/dark pair in `{ color }`. Omission selects the theme's `defaultSurface`. Use the
  selected color's rest value. Caller style comes last, including `backgroundColor`, without changing
  which region descendants see.
- **SRF-003:** Use the nearest Surface's `card` override, otherwise its region's Card definition,
  otherwise the theme's `defaultCard`. Direct colors have no region. A Card does not start another region.
  Selection, disabled state, component patches and caller styles keep their existing precedence (CRD-003).
- **SRF-004:** Changing paint or Card defaults must not fork the theme. Sibling regions share tokens,
  the style registry and compiled component definitions for the same source, revision, appearance and adapter.
- **SRF-005:** The outer Flex `ThemedRoot` applies the same defaults to its existing View. `surface={false}`
  suppresses automatic painting. Nested roots inherit without repainting unless explicitly requested.
  New theme boundaries use their own policy. Legacy roots do not implicitly request Flex conversion.

## Platform behavior

Delegate native color values, geometry and child layout to View on macOS, Windows and Office Win32.
Changing appearance must not replace the root or remount its children.

## Divergences

`surface-local-foundation` (accepted): the locked catalog has no Surface. React Native View governs
native behavior. The FURN token map supplies colors; the local design policy assigns them to regions.

## Conformance

Use type and runtime tests for forwarding, nested regions, precedence and identity. Inspect the Overview
on macOS Paper and Fabric, Windows Fabric and Office Win32 for native color, border and child rendering.
Native appearance and accessibility qualification are separate from the JavaScript contract.
