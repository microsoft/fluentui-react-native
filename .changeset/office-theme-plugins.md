---
'@fluentui-react-native/design': minor
'@fluentui-react-native/win32-theme': patch
'@fluentui-react-native/components': minor
'@fluentui-react-native/storybook-desktop-runtime': patch
---

Add an opt-in Office theme source and independent `officeToFlex` and `officeToFluent` routes. Exhaustive consumers of `ThemeSource` and `ThemePlugin` should handle the new raw Office input. Legacy Office references remain Fluent themes. Add fixed Office preview helpers to `design/testing` and support an optional Office factory in the desktop Storybook picker. Tone is now visible only for Flex.
