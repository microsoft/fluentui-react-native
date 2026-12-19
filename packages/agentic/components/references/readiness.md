---
id: components.readiness
kind: instruction-reference
owner_paths:
  - packages/agentic/components
---

# Component ship readiness

The [public matrix](../README.md#ship-readiness) rates an exported component or primitive **on a particular target**.
It is not the package version, a contract lifecycle state, a rating of composition helpers, or a promise for an
untested renderer. Use the reviewed `SPEC.md` and requirement IDs, or a primitive's `CONTRACT.md`, types and
renderer branches. Assess macOS Fabric and Paper, Windows Fabric, the Win32 Paper test host (REX), and Office Win32
separately. A local renderer patch or test host qualifies only that configuration. Mobile is not claimed by this matrix.

## Gates

Levels are cumulative: every applicable gate must pass. Shared checks apply to the implementation, not to native
platform behavior. The names in parentheses are the keys in the editable record.

- **Alpha, for evaluation.** Verify the export, reviewed contract and primary implementation (`implementation`),
  passing package build (`build`) and focused behavioral tests (`runtime`). On the target, demonstrate a named
  primary-use scenario (`primaryUse`): e.g. activate a Button and observe the callback, open and dismiss a popup,
  or demonstrate a primitive's defining behavior in composition. Record any deferred requirements.
- **Beta, for qualified preview.** Map each requirement to evidence and disposition material source or token
  differences (`fidelity`); exercise the public type contract (`types`) and each value of finite axes and
  renderer branches (`coverage`). On the target verify applicable native semantics (`semantics`), input and focus
  transitions (`inputFocus`), colors and contrast (`color`), and horizontal and vertical alignment (`alignment`).
  Compare agreed references on representative states and sizes in light, dark and high contrast where supported.
  Separate measured slot geometry from optical alignment of glyphs, icons or carets.
- **Release, for supported adoption.** Record the maintainer's API stability and migration commitment (`api`).
  Qualify the actual shipping dependency/renderer/host configuration (`shipping`), with enforced regression checks
  (`regression`), real native accessibility actions (`actions`), and independent accessibility, visual and host
  signoffs on versioned scenarios (`manual`). Record actual announcements, not just the accessibility tree.

An unexecuted gate is **Unassessed**, not a passing grade. A failed Alpha gate is **Blocked**. Unsupported tooling,
excluded cases, quarantines, retries that conceal failures, and inaccessible evidence do not pass a gate. A
genuinely inapplicable Beta gate or native action requires a contract rationale and an owner review; passive
primitives still need evidence that they do not steal focus or expose duplicate semantics. Removing a supported
platform is a separate product decision. An agent may identify a **candidate**, never approve it. A package owner
approves the level in a linked review; Office qualification also requires the host owner's attestation.

## Record an assessment

Edit the item's `spec/readiness.json`; do not edit the generated `spec/readiness.md` or matrix. A new item starts
with `{ "schemaVersion": 1, "component": "Name", "targets": {} }`. `shared` and each named `targets` entry hold:

- `checkedCommit` (full Git SHA), `checkedAt` (UTC date), `context` (versions, configuration and limitations),
  and `checks`, keyed by the gates above. For an executed native run record its actual `testedCommit`, renderer,
  host, lane, case and run identity. Preserve original evidence if assessing it at a different commit and
  establish equivalence of the relevant sources, lockfile, tests, host and patches. Otherwise mark it stale.
- Each check has `outcome`, `evidence` (requirement, expected vs. observed, command/case or durable receipt) and
  optionally `review` (public attestation URL). Outcomes: `passed`, `failed`, `not-run`, `incomplete`, `excluded`,
  `skipped`, `unsupported`, `quarantined`, `stale`, or `not-applicable`. Omit a gate never inspected.
- For a live inspection, pin the checkout that supplied the app, identify the renderer and run, and state what
  the agent observed. Cite any earlier CI case separately at its original revision; neither a fresh inspection
  nor an authored callback supplies the independent `manual` signoff. A same-revision run shows its full SHA
  once, including when that checkout has not been published.
- `manualChecks` optionally lists reproducible outstanding scenarios. Keep sanitized summaries rather than raw
  logs, machine paths, account names, or private references. Link follow-up work rather than duplicating a backlog.
- A target may have an `approval` with `level` and `review`. The published level never exceeds the evidence ceiling.
  Reassess after relevant implementation, contract, token, test, renderer, patch, host or policy changes; do not
  relabel old runs with a new SHA. Reports describe the stated revision, not a timeless certification.

From the components workspace use `yarn readiness:update` to initialize new exports and regenerate Markdown;
`yarn check:readiness` verifies the records, inventory and generated views without writing. Review the report
and README diff together. See [tests and stories](tests-and-stories.md) for test scopes and native evidence limits.

For a passive primitive, test in composition: name the element being measured (e.g. visible line box versus
reserve wrapper), the axis, units and tolerance. Do not copy one renderer branch's assertions to another.
A test of static geometry does not establish stability during a state change. Verify caller-color preservation,
hidden/decorative semantics, and input passing through to the owner rather than inventing product appearance gates.

## Record a scoped visual review

`targets[id].visualReview` is optional for older records. Once present, it is an additional Beta requirement
for that target, **not** an alternative to `color`, `alignment` or `manual`. It covers static light Overview
images only. A pass cannot grant a level, clear a failed check or qualify another host. `win32-rex` uses
the `win32-paper` capture lane, never Office. Keep native run provenance unchanged.

1. From a source checkout with the committed images and Git history, set `revision` to the full lowercase
   commit SHA containing the images, `decision` to `pending` and `variations` to the unique static IDs from
   `spec/overview.json` in inventory order. Run `yarn readiness:update` in the components workspace.
   The report shows the current scope SHA-256 even before a decision. Do not treat it as a signature.
2. For a repository pilot, run `yarn readiness:gallery components/button --revision <full-sha>`
   from the repository root, substituting `components/popover` or `primitives/layout-stable-text` as needed.
   It checks the named commit and prints Markdown for one PR comment; it does not post or upload anything.
   Include unchanged samples. Confirm the links resolve and compare each image with the contract, caption and
   expected state. Note gaps explicitly: a closed trigger cannot demonstrate popup placement; a still cannot
   demonstrate a transition. Inspect other themes, motion, interaction and scaling separately.
3. Ask the authorized design reviewer to state the family, target, revision, static IDs, digest, decision
   and exceptions in a durable review. For a subset, first regenerate the pending report for those exact IDs
   and use that digest, not the whole gallery digest. Record the review's HTTPS permalink in `review`, its
   64-character lowercase SHA-256 in `digest` and its `decision`: `approved`, `changes-requested`, or
   `approved-with-exceptions` (include a nonempty `exceptions` array of specific descriptions only for this
   last case). Verify authorship and content by hand; the checker cannot authenticate a reviewer. Keep the
   manual and owner attestations separate. A capture bot, matching hash or agent cannot sign.
4. Regenerate and check the report. Only an unqualified, current approval of **all** static IDs can clear
   this review. Missing images, unknown or motion IDs, unresolved exceptions, an unavailable commit, stale
   evidence or contradictory failed checks leave the gate open. Preserve the original decision and permalink
   when reporting a mismatch. Request fresh review for the affected scope; never copy a replacement digest
   into an old approval. Do not remove the review field to bypass the gate.

The digest binds family, target, image revision and selected IDs to the exact local contract and companions,
Overview inventory, item implementation and story, and each covered PNG path and content hash (including
architecture and scale). Changing a covered image affects its target, not other targets; shared item inputs
affect all its reviews. Unrelated commits and generated assessment text are not evidence changes. Reassess
external dependencies, host and token changes independently. Published packages contain the reports, not
the baseline PNGs or repository gallery tooling. Without the image tree, a local recomputation cannot approve.

## Project native receipts

For existing desktop CI artifacts, select the terminal `kind: tests` aggregate `run.json` under the run ID, not
the lifecycle summary or the nested single-story result. Run `yarn readiness:cases <story-family> <run.json>`
(for example, family `components-button`). This read-only projection returns exact-family **callbacks**, attempts,
flakiness, input receipts and run-wide exclusions. Empty `cases` is no callback evidence. Read the assertions
behind decisive cases; an image signature, for example, proves neither color nor alignment. The result file
does not identify the checked-out Git SHA: bind it to the producing job's checkout (which can be a synthetic
merge, not the PR head), job renderer, host, and patch set before using it. Preserve the job permalink.
