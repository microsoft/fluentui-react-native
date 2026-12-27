---
id: skills.live-inspection
kind: instruction-reference
owner_paths:
  - packages/agentic/skills
  - packages/agentic/desktop-driver
  - packages/agentic/desktop-mcp
---

# Inspect a live desktop story

Use the real target, not a fake driver or the static catalog. Start the consumer's **protected** Storybook driver,
then launch the matching app/renderer. On macOS, check the helper's actual Accessibility, PostEvent and ScreenCapture
preflights; `ready` alone describes the helper, not its grants. Keep the desktop exclusive. No OS setting change is
necessary to report a missing capability.

For an app with the Storybook CLI, run `storybook driver --macos --agent` and, after its ready record,
`storybook run --macos` in a second terminal through the app's declared script. For Paper, bundle and prep
for Paper, pass `--paper` to both commands, and start a fresh adapter. Never overlap renderers on a shared desktop.

Connect the installed stdio adapter using the descriptor published by this supervisor. The legacy `desktop-driver-mcp`
is driver-only; its replacement is `desktop-mcp --driver-only`. Use the same private root if one was selected.
Do not read a grant, start an unprotected listener, or assume a second client can use the first client's session.
Use `desktop_session` status to confirm target and renderer, then open an attach session. List stories with a family
filter, select the exact returned ID with `desktop_story`, and require the native `marker` verification. A successful
launch or a nonempty catalog alone does not mean that the desired preview is on screen.

**Locate.** Use one bounded `desktop_observe` outline to orient. Then `find` by automation ID or role/name,
preferably `within` the preview; sidebar names repeat. Require a unique match. A truncated page cannot establish
absence: read its continuation or narrow the scope. Reacquire references after a story change.

**Act and verify.** With `desktop_act`, sequence a baseline check, one explicit `activate`, `perform`, or `click`,
and a bounded check of the consequence (e.g. count changes from 0 to 1). Inspect the step status, mechanism and
input receipts. A successful tool call can contain a stopped sequence; "applied" is not a callback. Test physical
input separately from a rejected semantic action. Never replay an indeterminate mutation.

For example, after confirming a zero baseline, supply these steps to `desktop_act`, using the actual fixture IDs:

```json
{
  "requestId": "activate-once",
  "steps": [
    { "act": { "action": "activate", "find": { "automationId": "trigger" } } },
    { "check": { "find": { "automationId": "count" }, "expect": { "name": "1" }, "waitMs": 2000 } }
  ]
}
```

**Accessibility.** Check native role/name/state, then invoke a published action and observe the result. For a
hidden reserve or decoration, check **both** its absence and the visible label's presence in the same complete
scope. Missing both does not prove correct hiding. AX/UIA observations are not VoiceOver/Narrator speech.

**Geometry.** Prefer actual line-box measurements to inferred styles. For a popup, direct WebDriver supports
window switching and keyboard input: record the owner, open, identify the new owned window, inspect there, and
restore the owner in cleanup. Compare rectangles in the same coordinates. A complete owner-window search can
miss a visible popup; a second window is not proof of an accessible trigger-to-popup relationship.

**Pixels.** Confirm the theme and state. Find the element, `desktop_capture` its ref and read the resource before
closing the session. Identify the pictured content **before** sampling: even a valid PNG of the expected size can
contain owner chrome or blank padding. Compare flat interior sRGB samples to the resolved token, compositing alpha
against the actual background. Record theme, scale, sampled region, expected/observed colors and digest. A layout
rectangle is not glyph ink, and a single crop is not a signoff on every state.
For a focus ring extending outside the element, also capture the surrounding preview.

**Windows and REX.** Use a scoped MCP sequence for a published UIA pattern and its callback or state change.
A rejected `Invoke` is not a physical-click failure. An applied `Expand` can leave the popup closed; a working
`Invoke` or `Collapse` does not prove a trigger-to-popup relationship. Use direct WebDriver for independently
reset key scenarios, exact held-key batches and paired screen-coordinate rectangles. An authored REX quarantine
still applies even if a direct probe passes. A popup in the owner's UIA tree may be cropped from the wrong
window; switch to the verified owned popup and label rejected captures.

Change appearance only through the app's public controls, check the selected value, and restore it. Do not mutate
protected story args or machine preferences to manufacture a variant. For a direct driver pass, relinquish the MCP
session and confirm drain first. Use an authorized runner or a descriptor-verified, connection-local driver client;
delete the session and drain its child when finished. Keep native handles, descriptors, credentials, raw trees and
unreviewed captures out of published reports. Record the tested SHA, renderer/host, exact story, expected and actual
result, and outstanding manual checks. This is agent-operated evidence, not independent human signoff.

The installed `@fluentui-react-native/desktop-mcp/references/tools.md` and
`@fluentui-react-native/desktop-driver/references/operations.md` define the tool inputs, outcomes and scope.
