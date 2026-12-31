---
id: design.theming
kind: instruction-reference
owner_paths:
  - packages/agentic/design/src/theming
  - packages/agentic/design/src/interop
  - packages/agentic/design/src/types
  - packages/agentic/design/src/flex/flexThemeReference.ts
  - packages/agentic/design/src/flex/themeState.types.ts
  - packages/agentic/design/src/flex/useThemeState.ts
  - packages/agentic/design/src/fluent
  - packages/agentic/design/src/themes
---

# Theming

One `ThemeProvider` supports both legacy Fluent `Theme` authoring and Flex-first authoring without eagerly constructing
both models. Modern consumers read Flex tokens through `useThemeState`; legacy consumers use `useTheme` or the raw
`ThemeContext`. Cross-model hook reads require an explicit [interop plugin](#interop-plugins). Raw context never
performs a conversion.

## Authoring models

| Source                       | Kind     | Resolves                                        | Import from                                                                                      |
| ---------------------------- | -------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `FlexThemeReference`         | `flex`   | One `FlexTokens` object per resolved appearance | `@fluentui-react-native/design`                                                                  |
| `ThemeReference`             | `legacy` | One legacy `Theme` per resolved appearance      | `@fluentui-react-native/design/theming` or `@fluentui-react-native/design/theming/legacy-source` |
| `tryCreateOfficeThemeSource` | `office` | A live regional palette, converted on demand    | `@fluentui-react-native/design/interop`                                                          |

`FlexThemeReference` accepts `base`, `appearance`, `fallbackAppearance`, `appearanceSource`, `legacyFallback`, and `componentTokens`
options followed by recipes. It merges the design package's x3 default Flex token description for the resolved
`colorTone`, then the base input, then recipes in declaration order, and resolves the result once per appearance. A base
may be a function of the resolved appearance, which always has a concrete `colorTone`. A recipe receives the accumulated
authored description and the resolved appearance. `PartialFlexTokens` is shape-aware so opaque React Native colors stay
leaves. `tokens.md` describes the defaults.

A base may instead be a `FlexThemeDescription`: a complete `FlexTokenDescription` in `tokens`, or a function of the
resolved appearance returning one, and an optional `colorTone`. Its tokens replace the package defaults for every
appearance, and its tone becomes the reference's default
`appearance.colorTone` when the `appearance` option sets none. A provider's `appearance` request still wins, and it
changes only the interaction algorithm, not the description's palette. The Flex themes below are descriptions.

Each color is authored as a value, a `[light, dark]` tuple, or `flexColor` options with explicit states and an
interaction type, and replaces the previous color atomically. Each resolved color is an `InteractiveColor` with `rest`,
`hover`, and `pressed`. Omitted states of interactive tokens are derived from rest with the `color-lib` interaction
algorithm on first read; no import, provider setting, or registration is required. `flex-colors.md` owns the authoring,
resolution, and merge rules and the migration from flat colors.

```ts
import { FlexThemeReference } from '@fluentui-react-native/design';

const theme = new FlexThemeReference({
  appearance: { colorScheme: 'system' },
  base: { color: { surfaceNeutralNear: ['#ffffff', '#1f1f1f'] } },
});
```

`ThemeReference` keeps its constructor, one-argument recipes, `theme` accessor, `update`, `invalidate`, and listeners.

For components using JSON token companions, modern themes can set `componentTokens` on the reference or base description.
Use qualified component IDs as keys; component packages augment `ComponentTokenRegistry` with their slot and selector
types. Each layer accepts patches or patch factories receiving the final Flex tokens and appearance.

```ts
const theme = new FlexThemeReference({
  componentTokens: {
    'furn.button': { root: { borderWidth: 2, 'when.visualState.pressed': { borderWidth: 3 } } },
  },
});
```

Defaults, base description, ancestor references, and current reference layer(s) apply in that order. Resolve selector
specificity within each layer; a higher-precedence layer can override all states with a base field. Caller visuals apply
after all theme layers. `updateComponentTokens` replaces just the current reference's layers and invalidates themed
component caches; it does not change Flex recipes or legacy `Theme.components`.
Recipes also receive the resolved appearance as an optional second argument, and `resolveTheme(appearance)` caches
each appearance independently.

Both references expose a monotonic `revision`. `update` and `invalidate` increment it, clear every cached appearance,
and notify listeners. A reference built on a parent reference subscribes to that parent only while it has listeners, and
otherwise compares the parent's revision when it resolves.

## Providers and boundaries

`ThemeProvider` takes `theme` (either source) and optional `plugins`, `appearance`, `appearanceSource`, and `fallbackAppearance`.
It subscribes to the source revision and the selected appearance source and publishes metadata, not converted models:

- for a legacy source, it resolves the authored `Theme` and publishes it to the raw `ThemeContext`;
- for Flex and raw Office sources, it publishes `undefined` to the raw context and resolves neither model.

A `ThemeProvider` does not inherit a parent's source or appearance requests. It does inherit plugins. Each axis
resolves from the provider prop, then the source option, then the selected appearance source, then the fallback
(`light`, `standard`, and `base` unless a source or provider supplies another fallback).

`ThemedRoot` is a `View` wrapped in a `ThemeProvider`. With no `theme`, it inherits the nearest boundary's source,
requested appearance, appearance source, and fallback, overriding only the fields it sets; with no boundary it uses a
`FlexThemeReference` based on `flexCoolTheme`. An explicit `theme` starts a new configuration. The outermost root also provides
`RootContext` and input-modality tracking; `RootInputBoundary` attaches popup or window content to the same scene.
User-facing examples are in the repository's
[theming basics](https://github.com/microsoft/fluentui-react-native/blob/main/docs/pages/Theming/Basics.md).

`useThemeState`, `useThemeAppearance`, and `useTheme` select the same effective boundary. A nearer raw
`ThemeContext.Provider` whose `Theme` differs from the one published by the nearest `ThemeProvider` becomes an implicit
legacy boundary for all of them, which keeps deprecated `ThemeLayer` and direct context providers working.

## Interop plugins

**Breaking change:** neither hook imports its converter anymore. Register only the directions the application
needs on `ThemedRoot` or `ThemeProvider` in each React tree. The first unsupported cross-model read throws an
error naming the missing plugin; mounting a provider, reading appearance, or reading the authored model does not.

```tsx
import { ThemedRoot } from '@fluentui-react-native/design';
import { flexToFluent, fluentToFlex } from '@fluentui-react-native/design/interop';
import { fluentTheme } from '@fluentui-react-native/design/themes';

const plugins = [fluentToFlex, flexToFluent];

<ThemedRoot plugins={plugins}>
  <LegacyContent />
  <ThemedRoot theme={fluentTheme}>
    <FlexContent />
  </ThemedRoot>
</ThemedRoot>;
```

- `fluentToFlex` lets `useThemeState` read a Fluent `Theme`, including one supplied through a raw `ThemeContext`.
  Its direct helper is `flexTokensFromFluentTheme` (formerly `flexTokensFromTheme`).
- `flexToFluent` lets `useTheme` read a Flex source and honors its `legacyFallback`. A bare `ThemedRoot` uses Flex,
  so legacy components there need this plugin or an explicit Fluent source. Its direct helper is `fluentThemeFromFlexTokens`.
- Plugins are local to a React tree and inherit across nested roots, explicit source changes, and raw context
  boundaries. An inner list overrides matching routes and preserves the others. `plugins={[]}` clears all inherited
  registrations. Duplicate routes in one list throw. There is no conversion chaining.

Import direct helpers from `@fluentui-react-native/design/interop`. The old `flexTokensFromTheme` export on
`interop` and `themeFromFlexTokens` on `theming/compat` are deprecated aliases. Neither is available from the root.

For Office callers, the same `interop` entry point provides three pure conversions. They do not load a native
module or subscribe to host changes:

- `fluentPaletteFromOfficePalette(palette)` maps regional colors to the legacy Fluent `Palette`.
- `fluentAliasesFromOfficePalette(palette, isHighContrast)` maps regional overrides to Fluent 2 aliases.
  It returns no overrides in high contrast, preserving the system colors.
- `partialFluentThemeFromOfficePalette(palette, constants, themeName?)` accepts the `OfficeThemeConstants`
  snapshot (`fluentTypography`, `ramps`, `rampNames`) and retains the original palette and named ramps in `host`.
  Pass `undefined` for a missing palette to keep typography and ramps without overriding colors. This step
  does not apply the regional aliases. `win32-theme` applies those last only when `paletteName` was explicit.

`ThemeSourceFamily` identifies origin (`flex`, `fluent`, or `office`), not the `kind` discriminator
(`flex`, `legacy`, or `office`). `ThemeReference` inherits `family` from its base reference and defaults to `fluent`.
Win32's `createOfficeTheme` sets `family: 'office'` but remains `kind: 'legacy'` and resolves a Fluent `Theme`.
An unmarked custom Office-to-Flex plugin takes precedence over a registered `fluentToFlex` for that legacy source.
Passing just `.theme` through raw context loses the reference's family and defaults to Fluent.

Custom `ThemePlugin` objects implement `ToFlexAdapter` or `ToFluentAdapter` from the package root. Supply `from`,
`to`, and a pure synchronous `convert` function. Its inputs are the authored model, normalized appearance, and
(for Flex to Fluent) optional legacy fallback. Reuse the same plugin object for the same conversion and replace
it rather than mutating it when behavior changes.

### Office sources

```tsx
import { ThemeProvider } from '@fluentui-react-native/design';
import { officeToFlex, officeToFluent, tryCreateOfficeThemeSource } from '@fluentui-react-native/design/interop';

const plugins = [officeToFlex, officeToFluent];
// Create once in the host, not on every render.
const pane = tryCreateOfficeThemeSource({ surface: 'pane' });
const content = pane ? (
  <ThemeProvider theme={pane} plugins={plugins}>
    <Inspector />
  </ThemeProvider>
) : (
  <Unavailable />
);
```

`tryCreateOfficeThemeSource(request, { surfaceOverrides })` reads a region from the Win32 `Theming` module.
An invalid request is a caller error. Unsupported platforms, an absent module, unsupported theme names or
unreadable host data return `undefined`. Creating a source does not subscribe. Mounted regions share the host
listener. Changes invalidate the snapshot and style registry even when the color scheme is unchanged.
`snapshot` becomes `undefined` on loss of the region. Observe the source revision to switch away before reading
an unavailable palette; an unguarded conversion throws rather than serving stale data.

A raw `OfficeThemeSource` requires a dedicated route for each requested output. `OfficeToFluentAdapter` and
`OfficeToFlexAdapter` specify `input: 'office'` as well as `from: 'office'`. They receive a snapshot, not a
legacy `Theme`. Either route works alone. `officeToFlex.defaultSurfaces` is the shared mapping below.
The default Flex conversion calls the Fluent projection internally, then `flexTokensFromFluentTheme`. It does
not look up or invoke a separately registered Fluent plugin. The direct helpers `fluentThemeFromOfficeTheme`
and `flexTokensFromOfficeTheme` accept only native snapshots and a resolved appearance.

Host scheme and contrast fields take precedence when available. Otherwise `Colorful` is light, `Black`
and `DarkGray` are dark with distinct alias sets, and `HighContrast` uses system colors. As in the Win32
recipe, generated aliases and app branding precede the regional overlay. High contrast skips the branding and
regional alias overrides. `fluentBrandAliasesFromOffice` and `fluentTypographyFromOffice` are shared with Win32.

### Office surfaces

An Office region provides a coordinated palette of background, foreground, control and interaction colors.
Use `officePaletteNameFromSurface` from `@fluentui-react-native/design/interop` to select a concrete host
request. `officeSurfaceDefaults` is an immutable `SurfaceDefaults<OfficeFluentSVPaletteName>`. The optional
`defaultSurfaces` property on `ToFlexAdapter` lets surface-aware adapters expose their own bindings; registration
alone does not read a palette or change a component's surface.

| Surface                      | Base                         | With `card: true`              |
| ---------------------------- | ---------------------------- | ------------------------------ |
| `window`                     | `ApplicationWindow_FluentSV` | Same as base                   |
| `content`                    | `BackstageCanvas_FluentSV`   | `BackstageCanvasCard_FluentSV` |
| `pane`                       | `TaskPane_FluentSV`          | `TaskPaneCard_FluentSV`        |
| `sidebar`                    | `BackstageNavbar_FluentSV`   | Same as base                   |
| `menu`, `popover`, `tooltip` | `Menus_FluentSV`             | Same as base                   |

`content` means the main work area, not document paper. `pane` is a docked work area on either side, not
navigation. A card is a treatment of its parent, never another depth or an automatic change to Card components.
The tooltip mapping is a fallback, not a native tooltip color guarantee.

```ts
import { applyOfficePaletteOverrides, resolveOfficePaletteRequest } from '@fluentui-react-native/design/interop';

const selection = resolveOfficePaletteRequest(
  { surface: 'content' },
  { content: { base: { paletteName: 'BackstageCanvas_FluentSV', colors: { Bkg: pageFill, Text: pageText } } } },
);
const palette = applyOfficePaletteOverrides(readValidatedPalette(selection.paletteName), selection.colors, isHighContrast);
```

Pass a theme-local `OfficeSurfaceOverrides` map; each field overrides just that treatment. An omitted card
inherits the effective base only when the default has no card. To bypass surface selection, pass
`{ paletteName }` alone. `officePaletteNames` includes classic host requests as well as `officeFluentSVPaletteNames`.
Overrides require paired `Bkg` and `Text` values, may include interaction states and never replace high-contrast
colors. Use the result before converting to Fluent. Neither helper accesses a native module.

`OfficePaletteColors` describes the standard swatches, with newer fields optional for older hosts.
`OfficePalette` retains the original required Android fields for existing providers. The fixed palettes in
[testing](testing.md#office-palette-fixtures) require every standard swatch and omit legacy Android fields.

## Consumption and laziness

| Hook                 | Returns                                                          | Without a boundary           |
| -------------------- | ---------------------------------------------------------------- | ---------------------------- |
| `useThemeState`      | `ThemeState`: `tokens`, resolved `appearance`, and `themeStyles` | The default state            |
| `useThemeAppearance` | The requested and resolved appearance                            | The default appearance state |
| `useTheme`           | The legacy `Theme` (from the `theming` subpath)                  | `undefined`                  |

`ThemeState.highContrast` is deprecated; use `appearance.contrast`.

Without a boundary, the first call to either Flex hook initializes one shared default state from `flexCoolTheme`, using
React Native `Appearance.getColorScheme()` (or light when unavailable). Its tokens, resolved appearance, and style
registry are reused for subsequent calls; it does not subscribe to system changes. Use a provider or `ThemedRoot` for
live appearance updates.

| Active source | Provider mount                     | `useThemeState`                   | `useTheme`                   |
| ------------- | ---------------------------------- | --------------------------------- | ---------------------------- |
| Legacy        | Resolves the authored `Theme` only | Requires `fluentToFlex`           | Returns the authored `Theme` |
| Flex          | Resolves neither model             | Resolves the authored Flex tokens | Requires `flexToFluent`      |
| Raw Office    | Resolves neither model             | Requires `officeToFlex`           | Requires `officeToFluent`    |

Caches are external `WeakMap`s keyed by source, revision, and resolved appearance; conversions additionally key
by the selected plugin object, not the registration array. Author-owned objects are never mutated.
Consumers sharing these keys share one `FlexTokens`, `ThemeState`, and
`themeStyles` registry; a requested `system` and a requested `light` share them while both resolve to light. Toggling
back to an appearance reuses its entry within a revision, and a revision change replaces every entry, so each new
`ThemeState` owns a new style registry and each projected legacy `Theme` has a new root.

## Appearance

A request has `colorScheme` (`light`, `dark`, or `system`), `contrast` (`standard`, `highContrast`, or `system`), and
`interfaceLevel` (`base`, `elevated`, or `system`), plus an optional `colorTone` (`cool` or `warm`). The resolved
appearance is always concrete. `colorTone` is a design choice rather than a platform setting, so appearance sources
never supply it: it resolves from the provider or root request, then the source's `appearance` option, then the fallback
appearance, then `cool`. A nested `ThemedRoot` inherits it with the other requested axes, and a raw legacy
`ThemeContext` boundary resolves to `cool`. Caches key a warm appearance separately; cool keeps the existing
`colorScheme|contrast|interfaceLevel` key, and the Fluent theme that backs the legacy projection does not vary by tone.
A `ThemeAppearanceSource` provides a stable `getSnapshot()` and a `subscribe()` that installs native listeners only
while subscribed; create one with `createThemeAppearanceSource`.

| Platform       | Platform appearance source                                                                    |
| -------------- | --------------------------------------------------------------------------------------------- |
| Default        | React Native `Appearance` for the color scheme                                                |
| macOS          | `Appearance` plus `AccessibilityInfo` high contrast and its change event                      |
| Windows        | `Appearance` plus `AppTheme.isHighContrast` and its change event                              |
| iOS            | `@fluentui-react-native/apple-theme` injects the native interface level                       |
| Win32 (Office) | `@fluentui-react-native/win32-theme` adapts Office host-theme events; see `remaining-work.md` |

`appearanceOptionsFromLegacy` and `appearanceOptionFromResolved` translate the deprecated `AppearanceOptions` union,
including `darkElevated`, `highContrast`, and `dynamic`. `getCurrentAppearance`, `isHighContrast`, and
`setIsHighContrast` remain for existing callers.

## Fluent themes

The `themes` entry point provides legacy `Theme` objects authored from the generated Fluent 2 tokens (`tokens.md`):

| Export             | Kind             | Contents                                                               |
| ------------------ | ---------------- | ---------------------------------------------------------------------- |
| `fluentLightTheme` | `Theme`          | The light theme                                                        |
| `fluentDarkTheme`  | `Theme`          | The dark theme                                                         |
| `fluentHcTheme`    | `ThemeReference` | The high-contrast light and dark themes, chosen by the resolved scheme |
| `fluentTheme`      | `ThemeReference` | Every Fluent theme, chosen by the resolved contrast and color scheme   |

Each theme carries every platform alias color unchanged, plus the legacy palette keys (`bodyText`, `buttonBackground`,
and so on) that existing components still read. `src/themes/fluent/legacyPalette.ts` points each legacy key at the alias
color that plays the same role, so the palette adds no color values of its own, and its type is complete: a legacy key
without a mapping fails to compile. Shadows and font variants are the generated Fluent shadows and font aliases; font
families, sizes, weights, and spacing come from the global tokens. All of these are generated per platform, so each
platform's theme carries that platform's values. Fluent 2 defines no serif or cursive family, so those slots use the base
family. The themes carry no component token overrides.

`fluentTheme` requests `system` for every appearance axis, so a `ThemeProvider` or `ThemedRoot` follows the platform
appearance source and re-resolves when the system changes; pass `appearance` to pin a color scheme or contrast. High
contrast selects the high-contrast theme for the color scheme. `fluentHcTheme` always requests high contrast and follows
the system color scheme. Interface level does not select separate themes yet: elevated requests resolve by color scheme
(`remaining-work.md`). Import `fluentLightTheme` or `fluentDarkTheme` alone to keep the other themes and `ThemeReference`
out of a bundle, or use one as the base of your own `ThemeReference` to extend it. Flex consumers read these themes
through `useThemeState` with `fluentToFlex` registered.

```tsx
import { ThemedRoot } from '@fluentui-react-native/design';
import { fluentToFlex } from '@fluentui-react-native/design/interop';
import { fluentTheme } from '@fluentui-react-native/design/themes';

const App = () => (
  <ThemedRoot theme={fluentTheme} plugins={[fluentToFlex]}>
    {/* Flex scene */}
  </ThemedRoot>
);
```

## Flex themes

The `themes` entry point also provides the x3 Flex defaults (`tokens.md`) as `FlexThemeDescription` data:

| Export          | Kind                   | Contents                                           |
| --------------- | ---------------------- | -------------------------------------------------- |
| `flexCoolTheme` | `FlexThemeDescription` | The cool light and dark defaults, with tone `cool` |
| `flexWarmTheme` | `FlexThemeDescription` | The warm light and dark defaults, with tone `warm` |
| `flexTheme`     | `FlexThemeDescription` | Both palettes, selected by resolved `colorTone`    |

Each is a theme description rather than a source: pass it as a `FlexThemeReference` base, alone or under recipes. A
reference built on a fixed theme keeps its palette even if a provider requests another interaction tone. Each fixed
theme loads only its own palette and the tokens both palettes share. `flexTheme.tokens` is a resolver that selects the
cool or warm description for the resolved `appearance.colorTone`; changing that provider request changes both the
palette and interaction tone, with normal per-appearance caching. With no tone request it selects cool. Treat these
shared descriptions as read-only; author changes as recipes or a new description.

```ts
import { FlexThemeReference } from '@fluentui-react-native/design';
import { flexWarmTheme } from '@fluentui-react-native/design/themes';

const theme = new FlexThemeReference({ base: flexWarmTheme, appearance: { colorScheme: 'system' } });
```

For dynamic palette switching, use `flexTheme` as the base and set
`<ThemeProvider theme={theme} appearance={{ colorTone: 'warm' }}>` (or `'cool'`).

## Legacy projection and bundle boundary

Neither the package root nor `theming` imports the converters. The root reaches the Flex interaction policy with the
raw `color-lib` interaction algorithm, while the legacy `ThemeReference`, `useTheme`, and `ThemeProvider` graphs reach
neither Flex nor `color-lib`. Import plugins by name from `interop`; removing the unused direction within this shared
entry point depends on bundler tree shaking. `entry-points.md` lists every subpath.

`fluentThemeFromFlexTokens` in `interop` builds a complete `Theme` in this order:

1. the generated Fluent theme for the platform and appearance, selected as `fluentTheme` selects it, which supplies
   every value Flex cannot represent;
2. the source's `legacyFallback`, which preserves component recipes, custom colors, and host metadata that Flex cannot
   represent;
3. the generated Flex projection, so mapped Flex values are authoritative;
4. `host.appearance` metadata derived from the resolved appearance.

The reverse projection is intentionally lossy; `tokens.md` describes how the mapping chooses one canonical Flex value per
legacy path. A layered shadow keeps only its first and last layers as `ambient` and `key`, and motion tokens have no
legacy path. The `apps/bundle-size` `design-*` scenarios guard this module boundary.
