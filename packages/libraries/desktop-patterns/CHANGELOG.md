# @fluentui-react-native/desktop-patterns

## 0.1.0

### Minor Changes

- 23f78f6: Introduce the `/focus` event contract and narrowing helper, plus the cancellable `requestFocus()` contract for React Native `View` and `TextInput` refs. `focusVisible` is a preference; `preventScroll: true` requires scroll suppression or failure before mutation. Optional request properties accept explicit `undefined` under `exactOptionalPropertyTypes`.
  Confirmed local focus is independent of keyboard routing (`windowActive`).
  The focus user guide shows how to consume both APIs on supported renderers.
  Include a feature-flag type and helpers for checking event support and independent `View` and `TextInput` request support.
