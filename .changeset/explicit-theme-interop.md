---
"@fluentui-react-native/design": minor
---

**Breaking:** theme hooks no longer convert automatically. Import `fluentToFlex` for Flex consumers of a Fluent theme or `flexToFluent` for legacy consumers of a Flex theme from `@fluentui-react-native/design/interop`. Register the needed directions on `ThemedRoot` or `ThemeProvider` with `plugins={[fluentToFlex, flexToFluent]}`. Missing conversions throw on first use. Same-model apps need no plugins.

Move `flexTokensFromTheme` imports from the design root to `@fluentui-react-native/design/interop`. Theme sources now distinguish Flex, Fluent and Office families.
