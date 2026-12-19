# Button ship readiness

[Contract](../SPEC.md) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)

| Target         | Status          | Evidence ceiling | Missing gates above ceiling                                            |
| -------------- | --------------- | ---------------- | ---------------------------------------------------------------------- |
| macOS Fabric   | Alpha candidate | Alpha            | types, coverage, semantics, color, alignment, visualReview             |
| macOS Paper    | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment, visualReview |
| Windows Fabric | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment, visualReview |
| Win32 REX      | Alpha candidate | Alpha            | types, coverage, semantics, inputFocus, color, alignment, visualReview |
| Office Win32   | Unassessed      | Below Alpha      | primaryUse                                                             |

## Shared evidence (not native qualification)

Checked 2026-12-15 at `f8fbe56bbe7303c33aeb5c1b7c7a1c8ad9c6b132`. Components 0.9.1. The pilot changed assessment tooling, not Button, its dependencies, stories, or shipping build inputs.

- **implementation (passed):** BTN-001/002/004: useButton.ts sets secondary/medium/rounded defaults, preserves explicit naming, and filters trailing-only content; renderButton.tsx orders only present slots. BTN-003/005/006: button.styles.ts subtracts stroke from insets and useButtonStyles.ts applies root styles, decorative icons and ring geometry.
- **build (passed):** Components workspace: yarn build passed (TypeScript project references). This is not a consumer or native renderer test.
- **runtime (passed):** yarn test 'src/components/button/' selected 2 of 71 files: 52/52 tests and 5/5 resolved-style snapshots passed in the macOS Jest preset. Includes disabled behavior, native-name inference, slot order, fallback colors and keyboard event cleanup.
- **fidelity (passed):** All six BTN requirements map to the reviewed local contract. spec/source.json resolves the selection, single-icon and square-shape divergences and accepts native focus visuals. spec/tokens.json declares no token gaps. This assesses the pinned contract, not a newer upstream tip.
- **types (incomplete):** button.types.ts builds but the item has no committed button.types.test.ts covering accepted and rejected public props/slots.
- **coverage (incomplete):** Four appearances, three sizes and five visual states have value/style assertions, but the resolved-style snapshots are not native images. The Shape and constrained-content stories render; there is no corresponding native placement assertion for the circular or wrapping case.

**Manual inspection still needed:**

- Review the light 1x Overview crops for icon alignment and wrapping. The wrapped label breaks after 'Save a' on both macOS renderers and after 'Save a new' on Windows Fabric and REX. Check both lines for centering and clipping with design.
- On each claimed host, open NativeNames with VoiceOver (macOS) or Narrator (Windows/Office). Traverse and invoke the ordinary and icon-only buttons; record name, role, disabled state, exactly one action and whether decorative icons make a second stop.
- Extend the macOS Primary-at-rest samples to the other appearances, states, scales and ring treatments. In Size and WithLongText inspect icon insets, baselines, clipping and contrast, including high contrast. Record the expected optical tolerance with design; correct fill pixels do not qualify the whole visual contract.

## macOS Fabric

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated inspection of repository-patched RN macOS 0.81.9 Storybook on macOS 27.3 arm64, 2x. Protected desktop-driver MCP and direct WebDriver attach, compatibility input policy; launch 92a71331-48d6-48fe-919c-5f0824146503. Separately, the [earlier physical CI job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345614984) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` passed all 11 Button callbacks; component, renderer patches, stimuli and locked dependencies are unchanged.

- **primaryUse (passed):** In marker-verified Focus Management a direct physical click changed the counter from 0 to 1, with one delivered physical-click receipt. The earlier CI case separately checked the 1/2/3/4 pointer, Enter, Space, pointer sequence.
- **semantics (incomplete):** MCP Native Names: all five unique buttons had their expected names (Save, Slot label, 0, Create document, ARIA action). The disabled stop was natively disabled. Decorative-icon traversal and VoiceOver announcements were not tested.
- **inputFocus (passed):** The earlier physical CI FocusManagement and FocusRequests cases checked Tab navigation, disabled skipping, same-target modality, repeats and rejected focus requests. Only pointer delivery was repeated locally; neither establishes ring appearance.
- **actions (unsupported):** On Focus and activate, MCP default accessibility activation was rejected as unsupported with no effect; the counter stayed 0. The independent physical pass is not an AX action pass.
- **color (incomplete):** Overview Primary at rest, Flex cool/standard, confirmed via toolbar. Visually identified two 136x64 element crops at 2x. Flat interior fill/text in sRGB were #242424/#ffffff in light and #ffffff/#242424 in dark, matching the resolved tokens after alpha compositing (15.52:1). Capture SHA-256: light 041c42d5a3a79a7bfb50431e796fcb32c47731f6bf146e052df7732eb08fe38c; dark 01cb18da1be7e998baa7f173aedd320de7cee450af5cb5170bfda282fd2aab57. No Fabric high-contrast or interaction-state pixel pass.
- **alignment (incomplete):** The Primary target was 68x32 logical points. The bounding box of fully foreground-colored interior text pixels centered 0.25 pt right and 1.75 pt below the crop center in both schemes. Descriptive ink geometry, not an approved baseline or a check of icon/wrapped layouts.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `primary`, `secondary`, `outline`, `subtle`, `small`, `large`, `circular`, `leading`, `trailing`, `icon-only`, `wrapped`, `disabled`.

Current scope SHA-256: `d2eda5a899771f44ad7ccdd425e89a06a24a676a52e3944c12a0570f1fe98e08`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/button/spec/visuals/macos-fabric).

## macOS Paper

Checked and tested 2026-12-15 at `a163528b9a251b80fa1a9f4d311ef70e9cf0bbac`. Agent-operated protected MCP and direct driver, repository-patched RN macOS 0.81.9 Paper Storybook, macOS 27.3 arm64, 2x, compatibility input policy; launch bc67474f-8f8b-4cec-bf7e-8602e9d3c9d9. The [earlier CI job](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615404) at `3fa1ad802541cdd75b7a5097a547144fc70ac195` passed three semantic cases and lacked physical-click for eight others; those cases were not retroactively passed.

- **primaryUse (passed):** Focus Management: in one clean scene one delivered physical click changed 0 to 1. In a separate scene Tab from the entry focused the Button; Enter then Space produced counts 1 then 2. Input receipts for the keyboard scene: one physical click and four keyboard deliveries.
- **inputFocus (incomplete):** Native focus moved entry -> Button -> next eligible control, skipping the disabled stop. Repeats, stale key-up, programmatic focus and ring appearance were not exercised in this inspection.
- **semantics (incomplete):** The disabled stop and all five Native Names role/name pairs passed. No screen-reader speech or decorative-icon traversal receipt.
- **actions (unsupported):** MCP default accessibility activation of Focus and activate was rejected with no effect; the counter stayed 0. Physical activation succeeded in a separate scenario.
- **color (incomplete):** Overview Primary at rest, Flex cool: 136x64 scoped 2x crops matched fill/text #242424/#ffffff in light and the reverse in dark (15.52:1). Light with app-selected High contrast produced the same crop as Standard; the selection was verified and restored. Light/high SHA-256 8cccc220c4449ee6506ccf7d44fa1850dc65153a0ce960947c8e7748a2681209; dark f14e260764903ed054e1d6254d54298495b11c25495ea0e49f5539ba8e9c2396. Not an OS high-contrast or hover/pressed/disabled qualification.
- **alignment (incomplete):** 68x32 pt medium target. Fully foreground-colored interior glyph pixels centered 0.5 pt right and 1.75 pt below target center in the sampled light, dark and high-contrast-light states. No optical approval or icon/wrap measurements.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `primary`, `secondary`, `outline`, `subtle`, `small`, `large`, `circular`, `leading`, `trailing`, `icon-only`, `wrapped`, `disabled`.

Current scope SHA-256: `131537449b30bb2d39c8d04d035553785236a7fd27b88701b9b8b3050a8ce5a8`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/button/spec/visuals/macos-paper).

## Windows Fabric

Checked and tested 2026-12-15 at `bb8accc723f5d75b17343afbd0aa87c6d92b0602`. Live RN Windows 0.81.38 Fabric in the registered React Native Test App Storybook, run 7e09e047-5c1c-4278-b6e6-692fc5500fef. After the owner authorized removal of the stopped conflicting development registration, the supervisor registered and launched this checkout's app. Protected MCP and separately delegated WebDriver verified native story markers. Earlier [accessible CI](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615321) at 3fa1ad802541cdd75b7a5097a547144fc70ac195 passed 3 semantic cases; physical cases were excluded.

- **primaryUse (passed):** FocusManagement reset independently for physical click, Enter and Space: count 0 to 1, one press-out and matching driver input receipts in each. Scoped MCP separately proved click to count 1 (265 ms, 983-byte reply).
- **semantics (incomplete):** BTN-004: one named Focus and activate button and one disabled stop. The disabled stop rejected activation without dispatch. This run did not repeat the naming matrix or observe Narrator.
- **inputFocus (incomplete):** Tab skipped Disabled stop and focused Next focus target without activation. At 96 DPI, the surrounding preview showed the Fabric system ring outside the element crop after Tab. The #4373 physical batch cleared pressed state with 0 activations and 1 press-out on all four exact resets. Other focus entry and appearance states were not exhausted.
- **actions (unsupported):** Named MCP Invoke was not published (41 ms, 852-byte reply). Direct default UIA activation also returned activation-unsupported. Both rejected before dispatch, count remained 0, and direct receipt counts did not change.
- **color (incomplete):** Overview medium rounded Flex cool Primary rest at 96 DPI sampled #242424/#ffffff fill/ink in light and #ffffff/#242424 in dark, both 15.52:1, matching the dark alpha composited over white. REX dark ink sampled #000000 instead. Secondary light fill matched REX at #e6e6e6. App-selected High was verified and restored; its light Primary PNG equaled Standard. No OS high contrast or hover/pressed/disabled token comparison.
- **alignment (incomplete):** Primary measured 67x32 DIP (REX 69x32). Fully colored light ink spanned x=12-54 and y=12-24 in the Fabric crop: pixel-center offset 0 DIP horizontally and 2.5 DIP down (REX +0.5 and +1.5). This is not a line box or optical approval; icon samples were captured, not exhaustively measured.
- **manual (not-run):** No independent design or Narrator signoff.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `primary`, `secondary`, `outline`, `subtle`, `small`, `large`, `circular`, `leading`, `trailing`, `icon-only`, `wrapped`, `disabled`.

Current scope SHA-256: `95ceb6b2241c5139a1d3f7201184cb0da71e8a9fce71bcd47d8c3817dce6052f`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/button/spec/visuals/windows-fabric).

**Manual inspection still needed:**

- Review the paired 96 DPI Primary and Secondary samples, icon/text alignment and Tab ring. Evaluate unpictured states and scaling separately, and use Narrator on the interactive and disabled stops.

## Win32 REX

Checked and tested 2026-12-15 at `bb8accc723f5d75b17343afbd0aa87c6d92b0602`. Live Storybook on prebuilt REX 0.81.1, RN Win32 0.81.9 Paper (not Office), supervisor run fdb38168-4885-4ad6-8e58-4fb700d9cd76; protected supervisor-mode MCP and separately delegated WebDriver verified the native FocusManagement and appearance story markers. Earlier [physical CI](https://github.com/microsoft/fluentui-react-native/actions/runs/48887654061/job/150345615562) at 3fa1ad802541cdd75b7a5097a547144fc70ac195 passed 10 cases and quarantined 1; the accessible job passed 3 semantic cases.

- **primaryUse (passed):** FocusManagement: independent resets gave count 0 to 1 for physical click, Enter and Space, each with a matching input receipt. MCP separately proved click to count 1 (294 ms, 983-byte reply).
- **semantics (incomplete):** BTN-004: scoped UIA found one named Focus and activate button. The disabled stop was disabled and rejected activation without dispatch. This did not repeat the full naming matrix or observe Narrator.
- **inputFocus (incomplete):** Physical Tab skipped Disabled stop and focused Next focus target without activation. At 96 DPI, the focus crop showed REX's custom black/white ring after Tab; the rest crop did not. #4373's exact Space down, x down/up, Space up batch cleared pressed state with 0 activations and 1 press-out on 3 of 3 resets (1.35-1.37 s each). The authored Win32 case remains quarantined; this does not remove it or establish a shipping fix.
- **actions (unsupported):** Named MCP Invoke was not published (42 ms, 852-byte reply). Direct default UIA activation also returned activation-unsupported. Both rejected before dispatch, count remained 0, and direct receipt counts did not change. Physical click is separate.
- **color (incomplete):** Overview medium rounded Primary rest at 96 DPI: Flex cool fill and fully colored ink sampled #242424/#ffffff in light (15.52:1) and #ffffff/#000000 in dark (21:1, versus #242424 ink expected from alpha black over white). Verified and restored app-selected High: light Primary was unchanged. Secondary light fill #e6e6e6. No OS high contrast or hover/pressed/disabled token comparison.
- **alignment (incomplete):** Primary measured 69x32 DIP; fully colored light ink spanned x=13-56 and y=11-23 in the crop (pixel-center offset +0.5 DIP horizontally and +1.5 DIP vertically). This is not a line box or optical approval. Leading icon samples are available for design review; wrap and scale were not qualified.
- **manual (not-run):** No independent design or Narrator signoff, nor approval to remove the #4373 quarantine.

**Static light review: pending.** [380eaca14](https://github.com/microsoft/fluentui-react-native/commit/380eaca144278f4030ea21b743cda0a5143dafdc) · `primary`, `secondary`, `outline`, `subtle`, `small`, `large`, `circular`, `leading`, `trailing`, `icon-only`, `wrapped`, `disabled`.

Current scope SHA-256: `1eae815a455868038eb062ed4773e83073ce900aa9733fa31913653e92ea5d4c`. This does not qualify color, alignment or shipping.

[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/380eaca144278f4030ea21b743cda0a5143dafdc/packages/agentic/components/src/components/button/spec/visuals/win32-paper).

**Manual inspection still needed:**

- Check the light 1x disabled label and outline stroke against their intended colors. Both appear darker on REX than on the other three targets; the disabled label has black pixels where the other crops show gray.
- Review the pictured Flex cool Primary and Secondary samples, icon/text alignment and Tab ring at 96 DPI. Require separate coverage for unpictured states and scaling; use Narrator on the interactive and disabled stops.
