---
'@fluentui-react-native/desktop-driver': patch
'@fluentui-react-native/desktop-test': patch
'@fluentui-react-native/desktop-mcp': patch
'@fluentui-react-native/storybook-desktop': patch
---

Make desktop Jest runs more reliable by defaulting to one worker and synchronizing race tests with explicit readiness and completion signals.
