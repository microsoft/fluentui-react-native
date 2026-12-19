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

## Collect before assessing

Start with one exact item and a bounded, deterministic summary of existing evidence. Where available and
permitted, ask the workspace's read-only evidence collector for that packet, not a readiness verdict.
Otherwise use the workspace's documented queries or project the same fields from available files. No
particular agent, source checkout, CI service or desktop is required to report gaps.

- Request the item and revision, contract IDs and axes, existing assessment, matching tests, native cases
  by target and input lane, and visual inventory. Keep source locators, outcomes, omissions and truncation
  visible. A missing or unselected record is not a negative observation.
- Use the packet as an index. For each applicable obligation, identify the expected result, actual observation
  and remaining gap. Expand only a relevant section or named case; read the original assertion, receipt or
  image behind a decisive claim. Resolve conflicts at the source, not by counting matches or loading entire logs.
- Reuse evidence only within its demonstrated scope. Check the tested revision and relevant implementation,
  dependencies, tests, patches and host for changes. Keep stale evidence labeled; if equivalence is unclear,
  narrow the claim. Run a live check only for an unresolved observation or an explicit request, with authorization.

## Evaluate the gates

1. Read the item's contract, existing assessment, and relevant public types. List the contract obligations and
   which targets or scenarios they apply to. For a primitive use its local contract, renderer branches, and a
   representative composition. For an unstyled item test caller-color preservation and passive accessibility
   or hit testing, not a product palette or activation behavior it does not own.
2. Select tests by the exact item directory. Project requirement IDs, axis values and relevant test names before
   reading long provenance, token maps or snapshots. Inspect the decisive assertion and its executed platform branch.
   Check that a negative type fixture isolates the rejected prop. Fill gaps with the smallest relevant declared
   build, type, and runtime checks. Record the command, selected cases, outcome, and tested revision.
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

## Review the pictured states

Compare the ordered static variation inventory with the original images for each target. Pair the same story,
variant, theme, state and scale. Mark missing, clipped, animated or wrong-window views separately. A closed
trigger cannot qualify the open surface; two static labels cannot show stability during a change.

Prepare a per-item gallery pinned to the image revision, including unchanged views, differences and exclusions.
Keep the visual review pending until an authorized human reviews those exact images. Where the policy uses
a digest, verify it against the current review set and link the human decision by permanent URL. A changed set
needs fresh review. Neither a matching digest nor a screenshot diff is approval. Keep design, assistive
technology and shipping-host signoffs separate. Do not sign off or merge on the reviewer's behalf.

## Resolve live gaps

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
Drain the desktop before handing off for human review.
