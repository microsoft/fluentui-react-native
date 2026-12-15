---
name: furn-assess-component
description: Assess a public component or primitive for shipping on a named platform, renderer, and host. Gather contract, implementation, accessibility, focus, test, visual, and manual evidence; report the limiting gate without certifying a release. Use for readiness assessments, not component fixes or ordinary diff reviews.
license: MIT
---

# Assess component ship readiness

Identify the consuming workspace, public export, version or revision, and targets. Use
[consumer context](../../references/shared/portable/context.md) for package resolution and permission boundaries.
For FURN components use the installed `@fluentui-react-native/components/references/readiness.md`.
For another library, use its owner's policy. Without a policy, report evidence and gaps, not levels.

1. Read the item's contract, existing assessment, and relevant public types. List the contract obligations and
   which targets or scenarios they apply to. For a primitive use its local contract, renderer branches, and a
   representative composition. For an unstyled item test caller-color preservation and passive accessibility
   or hit testing, not a product palette or activation behavior it does not own.
2. Select tests by the exact item directory. Project requirement IDs, axis values and relevant test names before
   reading long provenance, token maps or snapshots. Inspect the decisive assertion and its executed platform branch.
   Check that a negative type fixture isolates the rejected prop. Run the smallest relevant declared build, type,
   and runtime checks. Record the command, selected cases, outcome, and tested revision.
   A story, filename, snapshot count, green aggregate, or reviewed contract is not an observed behavior.
3. Filter finalized native receipts to the exact story family and **named callbacks** before reading logs.
   Use the observed story ID, not a guessed slug. Record attempts, delivered input and exclusions. A passive
   callback repeated in a physical lane is not an input test. Traversal can pass while every interaction is excluded.
   Bind receipts to the actual checkout and host; a PR head is not necessarily the tested merge. If there is no
   equivalent receipt, use authorized target-scoped tests or record the gap. Separate role/name/state,
   native accessibility action invocation, physical keyboard and pointer delivery, focus entry/order/exit/restoration,
   and what a screen reader actually announced. Do not equate any two. Follow
   [desktop testing](../furn-desktop-testing/SKILL.md) only when a desktop run is needed.
   For an empty selection, reconcile the story descriptors with the chosen lane before calling it excluded;
   aggregate exclusion counts belong to the run, not the item. For composites, verify the whole user action
   and its postcondition across slots/windows. Record which dismissal restored focus and which left it elsewhere.
4. Compare the expected colors, contrast, horizontal inset or alignment, and vertical center or baseline with the
   rendered result across applicable themes, sizes, states and scaling. Record units, reference, tolerances,
   and what the observation measures. Distinguish a default placement pass from untested sides, RTL or scaling.
   A resolved style is not a native pixel; a view's bounds are not glyph ink.
5. For each missing human observation give the target, setup, action, and expected result, including AT speech,
   optical alignment, or host-specific behavior as applicable. Never invent signoffs, private artifacts, or
   permission grants. Preserve non-passing outcomes, input-lane exclusions, and the original evidence revision.
6. Report the evidence ceiling, limiting gate, last checked revision per target, and next decisive check.
   If asked to record an assessment, update only the owning workspace's assessment input and regenerate its
   consumer report. Do not edit the implementation, tests, baseline, or policy to make an item pass.
   An agent proposes; authorized maintainers approve promotions.

When asked to inspect the running app, use [live desktop inspection](../../references/shared/portable/live-inspection.md)
rather than substituting CI receipts. Pair positive and negative accessibility assertions; identify the actual pixels
before comparing colors; distinguish a checked frame, visible ink, and spoken output. Record fresh observations
with their own revision, method and input mechanism. Preserve earlier CI evidence at its original revision and
leave human signoff open.

On Windows, use a scoped MCP sequence for a published UIA pattern and its callback or state change. A rejected
`Invoke` is not a physical-click failure. An applied `Expand` can leave the popup closed; a working `Invoke` or
`Collapse` does not prove a trigger-to-popup relationship. Use direct WebDriver for independently reset key scenarios, the exact held-key batch, and paired
screen-coordinate rectangles. A REX quarantine still applies to the authored runner even if a direct probe
passes. For a popup exposed in the owner's UIA tree, an element crop can still be cut from the wrong window.
Switch to the verified owned popup, inspect the pixels, and keep rejected captures labeled.
For a focus ring that extends outside the element bounds, capture the surrounding preview as well as the element.

For comparison galleries, pair the same story, variant, theme, state and scale; retain the originals and mark
missing views. Ask the designer to sign off only the pictured states and alignment, with the tested revision
and known exclusions. Drain the desktop first. Keep Narrator speech and shipping-host approval separate.
