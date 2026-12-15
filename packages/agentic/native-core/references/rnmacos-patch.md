---
id: native-core.rnmacos-patch
kind: instruction-reference
owner_paths:
  - packages/agentic/native-core
  - .yarn/patches
---

# Repository-local RNmacOS patch

The root resolution pins RNmacOS 0.81.12 with
`.yarn/patches/react-native-macos-npm-0.81.12-4e6eb07cd2.patch`. It retains two
macOS Fabric behaviors that the release does not provide:

- An accessible paragraph (`<Text>`) exposes itself as static text, including
  its label and `testID`. Its iOS accessibility-element provider is compiled
  out on macOS.
- The native `AXPress` action forwards to `onAccessibilityTap` when the
  accessible element is enabled and a handler is present.

## Fixes now shipped upstream

The published 0.81.12 package includes
[Fabric roles and states, `textbox` mapping, and the TextInput read-only,
disabled, and Tab-stop fixes](https://github.com/microsoft/react-native-macos/pull/3189).
It also includes
[Fabric native-props synchronization](https://github.com/microsoft/react-native-macos/pull/3177),
which guards both `UIManager` update paths and the `ShadowNode::clone` reader
with the same family-owned mutex. The PGB-006 NativeSemantics window-resize
callback exercises the path that previously crashed. Regenerate Pods and
clean-build native dependencies when upgrading: the family header's layout
changes relative to the unpatched 0.81.9 release.

## Scope and replacement

These fixes belong in RNmacOS, not in a MenuItem-specific native host or a
JavaScript accessibility-value workaround. The patch is used by this repository's
native hosts; publishing native-core or components does **not** install it in a
consumer. Its upstream replacement is a release gate tracked in
[remaining work](remaining-work.md#rnmacos-upstream-replacement).
