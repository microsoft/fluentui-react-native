---
'@fluentui-react-native/desktop-driver': patch
'@fluentui-react-native/desktop-test': patch
'@fluentui-react-native/desktop-mcp': patch
---

Add beta, latest-only Narrator announcement sampling for tagged Windows desktop fixtures. The helper reads Narrator's own Speech Recap through UI Automation, and the documentation covers the required reader profile. When Narrator runs at a higher integrity level than the helper, as it does for administrator accounts, the helper reports `screen-reader-permission`.
