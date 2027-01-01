---
'@fluentui-react-native/design': minor
'@fluentui-react-native/components': minor
'@fluentui-react-native/storybook-desktop-runtime': patch
---

**Breaking:** Import `ThemedRoot` and `ThemedRootProps` from `@fluentui-react-native/components` alongside `Surface`, not from `@fluentui-react-native/design` or `@fluentui-react-native/design/theming`. The components package requires React 19.1.4.

Keep theme sources, `ThemeProvider`, surface hooks and policy types in design. Custom hosts can use `useRootTheme`, `RootInputProvider` and `useRootInputProps` without a scene View. Storybook now uses the components package's root.

Storybook uses themed text and dropdowns, region-specific surfaces, and a Customize popup to preview background and Card fills by token or hex color. Desktop test hosts can opt into the same controls through `@fluentui-react-native/components/test`.
