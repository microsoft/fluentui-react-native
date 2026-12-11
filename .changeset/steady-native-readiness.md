---
'@fluentui-react-native/desktop-driver': patch
'@fluentui-react-native/desktop-test': patch
---

Keep polling native Storybook and WDIO readiness when Windows UI Automation briefly stops responding. Do not retry story navigation or input.
