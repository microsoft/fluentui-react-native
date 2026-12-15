---
id: repository.yarn-patch-report
kind: instruction-reference
owner_paths:
  - .yarn/patches
  - .yarnrc.yml
  - package.json
  - yarn.lock
---

# Yarn patch report

This is the inventory of active repository-local Yarn patches, not Yarn's built-in compatibility patches.
The [root resolutions](../../../package.json) and [Yarn configuration](../../../.yarnrc.yml) select them;
the [lockfile](../../../yarn.lock) records what is installed.

## Maintenance

- **R-REPO-005:** Update this report in the same change that adds, rebases, or removes a local Yarn patch.
  When upgrading a patched dependency, review its entry even if the patch is kept.
- Reconcile the files in [`.yarn/patches`](../../../.yarn/patches) with every local `patch:` reference in the manifests,
  Yarn configuration, and lockfile. Record why each patch is needed, its selection point, and the published
  replacement or behavior that would allow removal. Include upstream links and the date and revision of any
  release investigation; a merged PR is not evidence the fix shipped.
- Verify the exact eligible package artifact and entry points before dropping hunks. Remove only what it replaces.
  Update all affected locators and any patch-only package extensions, regenerate the lockfile with Yarn, and verify
  the installed paths (`yarn install --immutable`, `yarn why <package>`, and the targeted checks below).
  For security fixes, also follow the [advisory and release eligibility checks](dependency-security.md#evaluate-and-retire-carried-security-patches).

## Active patches

### deepmerge 4.3.1

[Patch](../../../.yarn/patches/deepmerge-npm-4.3.1-4f751a0844.patch) · Root resolutions ·
[FURN change](https://github.com/microsoft/fluentui-react-native/pull/4430)

Retains target-copy and source-merge hardening across the source, CommonJS, and UMD entry points from
[upstream issue 273](https://github.com/TehShrike/deepmerge/issues/273). GHSA-gcqx-w48m-w2h4 was withdrawn;
do not treat it as an active finding. Remove when all consumed entry points of an eligible release provide
equivalent hardening, or when there are no consumers. Run `yarn workspace @fluentui-react-native/scripts test`.

### glob 14.0.6

[Patch](../../../.yarn/patches/glob-npm-14.0.6-e7f23e98bc.patch) · Root resolutions ·
[FURN change](https://github.com/microsoft/fluentui-react-native/pull/4530)

Routes default CommonJS and ESM imports to the unbundled entry points (`glob/raw`). The default bundles
embed minimatch 11.0.5, which the Yarn resolution cannot replace. Glob 14.0.6 already includes the traversal
fixes for GHSA-3g3m-2fjr-6pw4 and GHSA-qxr8-q827-836c, which superseded the old Glob 13 backport.
Remove when a compatible eligible release ships a fixed
bundled minimatch or makes the unbundled paths the default. Run `yarn workspace @fluentui-react-native/scripts test`,
checking both published entry points and updating the resolution assertion if the fixed bundle is used.

### Lage 2.14.19

[Patch](../../../.yarn/patches/lage-npm-2.14.19-5dcab627c8.patch) · Root resolution ·
[FURN change](https://github.com/microsoft/fluentui-react-native/pull/4400)

Uses `cross-spawn` to run Windows command shims without `shell: true` and Node's DEP0190 warning. Remove the patch
and its `lage@2.14.19` package extension together when the published runner handles Windows shims safely.
Verify real Lage workspace scripts on Windows, including paths with spaces and no DEP0190.

### metro-file-map 0.83.8

[Patch](../../../.yarn/patches/metro-file-map-npm-0.83.8-79c1dd6341.patch) · Root resolution ·
[FURN change](https://github.com/microsoft/fluentui-react-native/pull/4510)

Handles synchronous `fs.watch` errors in the fallback watcher via its existing error classifier. A directory can
disappear between crawling and watch registration, otherwise letting `ENOENT` take down a retained Metro host.
Remove when the published watcher handles that race without swallowing unexpected errors. Exercise a Metro-backed
Storybook host with the fallback watcher on a disappearing watched directory; verify it survives and reports
unexpected watcher errors.

### react-native-macos 0.81.12

[Patch](../../../.yarn/patches/react-native-macos-npm-0.81.12-4e6eb07cd2.patch) · Root resolution ·
[Native Core details](../../../packages/agentic/native-core/references/rnmacos-patch.md)

Keeps accessible Fabric paragraphs visible to AppKit accessibility clients and maps the enabled `AXPress`
action to `onAccessibilityTap`. Retire each hunk when a published RNmacOS release provides that behavior:
clean-build the consuming macOS host after regenerating Pods, verify accessible Text by name and `testID`, and
exercise enabled `AXPress` dispatch and disabled action refusal through native accessibility.

**Upstream review, 2026-12-14:** RNmacOS [`0.81-stable` at `c84038dba4`](https://github.com/microsoft/react-native-macos/commit/c84038dba435ade932f3ce0505f4924a784fe7f1)
and the [`0.81.13` release tag](https://github.com/microsoft/react-native-macos/releases/tag/react-native-macos%400.81.13)
have the same `RCTParagraphComponentView.mm` and `RCTViewComponentView.mm` blobs as `0.81.12`.
The [seven post-0.81.12 commits](https://github.com/microsoft/react-native-macos/compare/8d32187bac663c5da4a6854c788a857714e9e870...c84038dba435ade932f3ce0505f4924a784fe7f1)
include dead-key handling, shadow/scroll fixes, mouse debug fields, Paper text baselines, and release/CI work, not
either Fabric fix. The open [desktop focus PR](https://github.com/microsoft/react-native-macos/pull/3243)
at `f464c07ab2` adds focus tracking, not `AXPress` dispatch, and does not change Fabric paragraphs.
No removal candidate was found in the reviewed stable changes.

### react-native-test-app 5.4.17

[Patch](../../../.yarn/patches/react-native-test-app-npm-5.4.17-0e4d72d037.patch) · `.yarnrc.yml` catalog ·
[FURN change](https://github.com/microsoft/fluentui-react-native/pull/4544)

Restores automatic AppKit key-view-loop recalculation lost in the switch from `Main.storyboard` to a programmatic
window. Remove when React Native Test App restores it or provides equivalent Tab traversal. Clean-build a macOS
Storybook host and run the physical keyboard cases, including Tab and Shift+Tab out of an editor and the Accordion
keyboard regression. RNmacOS component focus changes alone do not replace this host-level fix.
