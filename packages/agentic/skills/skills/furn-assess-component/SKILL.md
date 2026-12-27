---
name: furn-assess-component
description: Assess a public component or primitive for shipping on a named platform, renderer, and host. Gather contract, implementation, accessibility, focus, test, visual, and manual evidence; report the limiting gate without certifying a release. Use for readiness assessments, not component fixes or ordinary diff reviews.
license: MIT
---

# Assess component ship readiness

Use one assessor. Query, interpret and report the evidence yourself; do not delegate collection or
summarization by default. Parallelize independent reads, not interactive desktop sessions.

## Scope and collect

1. Identify the workspace, public export, revision and platform/renderer/host. Use
   [consumer context](../../references/shared/portable/context.md) for resolution and permissions.
   For FURN, start with **Gates** in the installed `@fluentui-react-native/components/references/readiness.md`.
   Otherwise follow the owner's policy. Without one, report facts and gaps, not levels.
2. Read the contract and existing assessment once. Use the workspace's compact evidence query for the
   exact item and finalized test runs. If unavailable, extract the same facts from the relevant files.
   Reuse shared evidence across targets; keep native observations separate.
3. Start with filtered counts, gaps and retries. For grouped packets use per-job callback counts, not row
   counts. Join by job, story and case. Check pagination before claiming completeness. Narrow by requirement,
   lane or case before opening raw data. Inspect the decisive assertion and its executed branch; do not
   recount complete packets or load entire logs to confirm totals.

## Evaluate each applicable gate

- **Implementation and tests:** Map requirements, variant axes and public types to actual assertions.
  Check that negative type cases isolate the rejected prop. For primitives use the local contract, renderer
  branches and representative composition, including caller styles, accessibility and input pass-through.
  File presence is not execution. Fill gaps with the smallest relevant declared checks.
- **Native behavior:** Verify the actual tested checkout, dependencies, patches and host before reusing
  evidence. A PR head may differ from the tested merge. Mark stale or uncertain evidence. Count named
  callbacks, not traversal. A green job or a physical lane does not prove delivered input. Zero matches
  mean no selected evidence; only attribute an exclusion with case-specific support, never run-wide totals.
- **Accessibility and focus:** Distinguish native role/name/state, action invocation, physical input, focus
  transitions and spoken output. For composites follow the action across slots or windows and verify focus
  after each dismissal path.
- **Visuals:** Compare the rendered colors, contrast, horizontal insets and vertical centers or baselines
  against the reference. Record state, theme, size, scale, units and tolerances. Styles are not pixels,
  bounds are not glyph ink, and a closed trigger does not demonstrate an open popup.

## Expand only when needed

- **Live checks:** For an explicit request or unresolved native observation, use authorized
  [desktop testing](../furn-desktop-testing/SKILL.md) and [live inspection](../../references/shared/portable/live-inspection.md).
  Do not substitute CI for a requested live run. Record fresh results separately and drain the desktop.
- **Design review:** Follow the policy's visual review section. Pin the per-item gallery to the image revision,
  including unchanged variants and gaps. Compare like states; flag missing, clipped, animated or wrong-window
  captures. Verify the scope digest where applicable. A changed scope needs fresh review. Keep design,
  assistive technology and host signoffs separate; a screenshot or digest is not approval.

## Report

Give each target's evidence ceiling, limiting gate and next decisive check. Cite the revision, command or
case, expected vs. observed result and relevant input. Preserve contrary outcomes, omissions and uncertainties.
For human checks specify setup, action and expected result. If asked to persist, follow the recording section:
edit only assessment inputs and regenerate reports. Do not change code, tests, baselines or policy to pass.
Link actual human decisions; never grant signoff or promote a component.
