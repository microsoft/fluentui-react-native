---
id: desktop-patterns.focus-flags
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns/src/focus/flags.ts
---

# Focus support flags

The [flag reader type and check helpers](../../src/focus/flags.ts) let a
renderer advertise these contracts independently. A missing source, missing
getter, or `false` means the capability is not advertised.

| Getter                          | When to return `true`                                                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `supportsDesktopFocusEvent`     | The [event contract](event.md) is enabled: enriched focus/blur events and the direct `onDesktopFocusChange` callback are both available. |
| `supportsViewRequestFocus`      | Public `View` refs expose the [confirmed `requestFocus()` contract](request.md).                                                         |
| `supportsTextInputRequestFocus` | Public `TextInput` refs expose that contract. It need not ship at the same time as `View` support.                                       |

These are capabilities, not a way to turn support on from JavaScript. They do
not say that a specific event carries the payload, that a ref is mounted or
focusable, or that a native operation succeeded. A request flag covers the base
method and its native receipt, not support for either [option](request.md#options-cancellation-and-deadlines).

- `focusVisible` is a preference. Renderers may honor it, document native
  policy (macOS accepts either boolean and defers to AppKit), or reject an
  unsupported override before mutation with `failed` / `unsupported`.
  The focused receipt reports the actual recommendation.
- `preventScroll: true` requires suppression of request-caused scrolling
  or `failed` / `unsupported` before moving focus or scrolling. Omission or
  `false` allows normal behavior without guaranteeing a scroll.

## Renderer integration

Expose a public reader like the `DesktopFocusFeatureFlags` value in the
[macOS proposal](https://github.com/microsoft/react-native-macos/pull/3243).
Apps pass it to the helpers; they must not import private RN flag modules.

Forks can expose matching getters through their generated
`ReactNativeFeatureFlags` infrastructure. Define them in the fork's flag
configuration and regenerate the bindings; do not edit generated files.
Default them to `false` and enable them only when the JS binding and native
implementation are both registered and enabled. A JS-only override, a
renderer name, or a React Native version is not evidence of support.
Older native binaries and hosts without flag plumbing must stay false.

A cached runtime flag can only describe support uniform across that runtime.
If support differs by renderer or host, use a reader scoped to the actual
renderer or host instead of reporting one global positive flag. The package
accepts that reader without importing private RN internals, caching its
values, or registering a TurboModule.

The [user guide](../../src/focus/README.md#check-renderer-support) shows where
to use the helpers. Verify advertisements and the underlying APIs separately
using the [capability cases](conformance.md#capability-advertisement-cases).
