# @fluentui-react-native/desktop-mcp

## 0.1.6

### Patch Changes

- dbd6f19: Add an opt-in Windows Storybook test that checks for a new NVDA announcement through WebdriverIO or a separately authorized MCP session.
- Updated dependencies [476fe1e]
- Updated dependencies [dbd6f19]
  - @fluentui-react-native/desktop-driver@0.5.9
  - @fluentui-react-native/desktop-test@0.4.5

## 0.1.5

### Patch Changes

- 0d86990: Add the shared screen reader capture contract, protected WDIO and MCP reads, and per-endpoint and per-reader speech snapshots. Release interrupted captures without requiring session deletion. Native providers must be implemented and qualified separately.
- a743da9: Add beta, latest-only Narrator announcement sampling for tagged Windows desktop fixtures. The helper reads Narrator's own Speech Recap through UI Automation, and the documentation covers the required reader profile. When Narrator runs at a higher integrity level than the helper, as it does for administrator accounts, the helper reports `screen-reader-permission`.
- Updated dependencies [640d77d]
- Updated dependencies [0d86990]
- Updated dependencies [0d86990]
- Updated dependencies [a743da9]
- Updated dependencies [0d86990]
- Updated dependencies [0d86990]
- Updated dependencies [380eaca]
  - @fluentui-react-native/desktop-driver@0.5.8
  - @fluentui-react-native/desktop-test@0.4.4

## 0.1.4

### Patch Changes

- Updated dependencies [cbb2b4b]
- Updated dependencies [6a3ac91]
- Updated dependencies [cbb2b4b]
  - @fluentui-react-native/desktop-driver@0.5.7
  - @fluentui-react-native/desktop-test@0.4.3

## 0.1.3

### Patch Changes

- 47b6b42: Make desktop Jest runs more reliable by defaulting to one worker and synchronizing race tests with explicit readiness and completion signals.
- Updated dependencies [0e82309]
- Updated dependencies [47b6b42]
- Updated dependencies [694aa5d]
  - @fluentui-react-native/desktop-test@0.4.2
  - @fluentui-react-native/desktop-driver@0.5.6

## 0.1.2

### Patch Changes

- 8f75690: Publish the package changes from the two release batches that were blocked by an unavailable dependency in the Office npm feed.
- Updated dependencies [8f75690]
  - @fluentui-react-native/desktop-driver@0.5.5
  - @fluentui-react-native/desktop-test@0.4.1

## 0.1.1

### Patch Changes

- 25b6af6: Report supervisor capacity and descriptor replacement distinctly without rebinding or replaying operations. Drain
  connection-owned work on stdio shutdown and exit nonzero when cleanup cannot be confirmed.
- 25b6af6: Declare the supported Node.js releases and report unsupported runtimes before starting the MCP executable.
- 25b6af6: Document MCP setup and safe use of workload results. Treat diagnostic text and allowed artifacts as untrusted output
  that may include application text, stack traces, and absolute paths.
- 2fa16dd: Connect to a desktop-test supervisor for driver tools and declared workloads. Version 0.1.0 depended on a desktop-test version that did not export the supervisor connection API. Upgrade to 0.1.1 along with desktop-test 0.4.0 and desktop-driver 0.5.4.
- Updated dependencies [ff7d60a]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [2fa16dd]
- Updated dependencies [25b6af6]
- Updated dependencies [2fa16dd]
- Updated dependencies [47a1be8]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
- Updated dependencies [25b6af6]
  - @fluentui-react-native/desktop-driver@0.5.4
  - @fluentui-react-native/desktop-test@0.4.0
