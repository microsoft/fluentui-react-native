---
id: repository.evidence-desktop
kind: instruction-reference
owner_paths:
  - scripts/src/evidence
---

# Desktop evidence

Use `provenance.jobs` for filtered callback counts **before paging**. Join `observations[].runs` to `key`.
Do not recount grouped rows. Report run failures, retries, quarantines and conflicting observations separately.

- Zero matches means **no selected evidence**. `runOnlyExclusions` describes the entire job. Never give its
  counts as a component's, or infer a case's absence reason without its descriptor and selection evidence.
- A `story` without a named `test` is traversal. A passing job does not imply interaction. Read the decisive
  assertion on the actual platform. A compatibility gap cannot cancel a separate physical pass.
- `receipts` are delivered inputs for that observation, not callbacks, declared requirements or lane totals.
  `{}` means none recorded; an absent field means unknown. A physical click does not establish AX/UIA or speech.
- A job index identifies a run, not the shipping host. Keep REX separate from Office. A supplied tested SHA is
  not the collector checkout; neither implies a PR head. Cite the exact run key, story and case or source lines.

Only for ambiguous retry precedence, consult [desktop reporting](../../../packages/agentic/desktop-test/references/reporting.md#verdicts).
