---
'@fluentui-react-native/storybook-desktop': patch
'@fluentui-react-native/storybook-desktop-runtime': patch
'@fluentui-react-native/desktop-driver': patch
---

Use the full themed story canvas for selected native captures on constrained desktops and wait for stable layout while preserving normal Storybook chrome and startup verification.
Release temporary macOS accessibility records after element searches so repeated preview changes do not exhaust the helper's handle table.
