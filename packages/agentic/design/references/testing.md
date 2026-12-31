---
id: design.testing
kind: instruction-reference
owner_paths:
  - packages/agentic/design/src/test
---

# Testing helpers

- **R-DESIGN-002:** Production code must not depend on `@fluentui-react-native/design/testing`.

`@fluentui-react-native/design/testing` is the test-only entry point for
fixtures and validation helpers associated with the design package. It exports:

- the x3 cool `defaultFlexTokens` and the default resolved appearance;
- `mockTheme` for tests that need a legacy-compatible theme;
- fixed Office palettes and a controllable Office theme module for tests;
- WCAG thresholds and canonical semantic color pairings;
- structured contrast audits and filters for failed or unresolvable pairs.

The color validation helpers build on `color-lib`, but are not designed for
component render paths or other production runtime code. Production consumers
that need parsing, conversion, interaction generation, compositing, or a direct
contrast ratio should import `@fluentui-react-native/design/color-lib`.
Color validation policy, semantic pairings, and audit helpers belong under
`src/test/color-validation`, and conformance fixtures under `src/test/fixtures`;
export them from the `testing` entry point when they are generally useful to
tests. `src/test/compatibility` holds the public-surface, legacy-runtime, and
import-boundary baselines. Testing-only validation is
intentionally omitted from production bundle-size scenarios.

```ts
import { defaultFlexTokens, getContrastFailures, validateContrastPairs } from '@fluentui-react-native/design/testing';

const failures = getContrastFailures(validateContrastPairs(defaultFlexTokens.color, 'light'));
```

The package's internal validation suite audits rest, hover, and pressed values
for both the cool and warm color tones. Its pinned conformance fixtures and the
bulk `getInteractionColorOverrides` helper under `src/test/fixtures` are
implementation evidence rather than public testing exports.
`x3InteractionConformance` and `x3WarmInteractionConformance` record each
tone's x3 rest, hover, and pressed values, and `x3CoolExplicitStates` records
the cool states the interaction policy does not reproduce, with the reason each
default authors them. The x3 default parity tests under `src/flex/defaults` are
described in `tokens.md`.

## Office palette fixtures

```ts
import { officePaletteNameFromSurface } from '@fluentui-react-native/design/interop';
import { createFakeOfficeThemingModule, officePaletteFromThemeName } from '@fluentui-react-native/design/testing';

const pane = officePaletteNameFromSurface({ surface: 'pane' });
const dark = officePaletteFromThemeName('DarkGray', pane);
const host = createFakeOfficeThemingModule('Colorful');
const subscription = host.addListener('onPlatformDefaultsChanged', () => refresh(host.getPalette(pane)));
host.setTheme('HighContrast', 'hcwhite');
subscription.remove();
```

Use `Colorful`, `Black`, `DarkGray` or `HighContrast`. Only the nine modern `officeFluentSVPaletteNames`
are available, including the dialog and dialog card. Classic requests and unsupported combinations throw.
The default `bridge` variant reflects Win32 compatibility adjustments. Set `variant: 'authored'` to compare
the original colors; only DarkGray differs. `HighContrast` uses fixed Windows contrast colors (`hcblack` by
default, or `hcwhite`), not the desktop's current colors. These names are profiles, not Office themes.

The test double supplies an app ramp, startup theme and `mockTheme` typography unless `fluentTypography` is
provided. `getConstants()` describes startup; `getPalette(name)` follows `setTheme`, including a change of
contrast profile without a new theme name. It is not a registered React Native module. Do not use fixtures
to determine live Office support or as production fallbacks.

`testOfficeToFlex` and `testOfficeToFluent` return `{ theme, origin, plugin }` for a provider. Pass the same
source to both helpers so they see one snapshot:

```ts
import { testOfficeToFlex, testOfficeToFluent } from '@fluentui-react-native/design/testing';

const flex = testOfficeToFlex({ mode: 'DarkGray', request: { surface: 'pane', card: true } });
const fluent = flex && testOfficeToFluent({ theme: flex.theme });
```

`auto` (default) tries the real module first, then Colorful. `system` is live-only and returns `undefined` if
unavailable. Named modes always use fixtures. `HighContrast` resolves Fluent system aliases with the selected
stock profile, not the current desktop. The default request is `pane`. Never register fixture adapters in production.

The TypeScript constants in `src/test/fixtures/office` share colors within each theme. Cards override their
own base region. When refreshing values, compare every active swatch in both variants and both contrast
profiles, including transparent colors, and preserve app ramp order. No Office checkout is required to run tests.

## Contrast validation

`validateContrastPairs` accepts a flat map of color values or resolved
`InteractiveColor` envelopes, which it audits at rest. To audit an interaction
state, pass a flat map of that state's values.
