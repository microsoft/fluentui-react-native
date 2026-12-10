---
'@fluentui-react-native/desktop-patterns': minor
---

Introduce the `/focus` event contract and narrowing helper, plus the cancellable `requestFocus()` contract for React Native `View` and `TextInput` refs, with web-style `focusVisible` and `preventScroll` options.
Confirmed view focus does not require the window to be active.
The focus user guide shows how to consume both APIs on supported renderers.
Include a feature-flag type and helpers for checking event support and independent `View` and `TextInput` request support.
