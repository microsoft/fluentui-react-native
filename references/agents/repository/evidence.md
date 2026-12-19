---
id: repository.evidence
kind: instruction-reference
owner_paths:
  - scripts/src/evidence
---

# Read-only evidence collection

Use one assessor for collection, interpretation and reporting. In Copilot CLI the recommended setup is
**Astra 6.3, high reasoning, default context**. Run `yarn evidence` directly at the repository root.
`--detail agent` is a JSON format; it makes no model call. The [read-only collector](../../../.github/agents/evidence-collector.agent.md)
is for a separately requested investigation, not an assessment prerequisite.

## Start narrow

Run independent queries and source reads in parallel. Reuse each result instead of asking another model to
summarize it. The CLI reads local inputs only; it does not fetch artifacts, run tests or control a desktop.

| Need                                      | Root command                                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Contract mappings without decoding images | `yarn evidence --family components/button --kind requirement --detail agent`                           |
| Test and source inventory                 | `yarn evidence --family components/button --kind file --detail agent`                                  |
| Named callbacks across jobs               | `yarn evidence --run fabric.json --run paper.json --story-family components-button --detail agent`     |
| One visual scope                          | `yarn evidence --family primitives/layout-stable-text --kind visual --endpoint windows --detail agent` |
| Repository checksums                      | `yarn evidence --file scripts/package.json --file package.json --detail detailed`                      |

Start with the relevant row, not every command. Read the counts and exceptions first. Expand only the
specific requirement, callback or image that decides the question. Do not read a whole report to confirm
a complete packet. For live work keep one desktop owner.

## Choose the input

Use `--file` for repository checksums or `--family` for local contract, test and image inventory.
Nonvisual `--kind` queries skip PNG reads. For interpretation see [inventory evidence](evidence-inventory.md).

Repeat `--run` for terminal desktop-test `run.json` files. Read up to `--concurrency` files at once (default 4,
range 1-8), reducing results in argument order. Use the **observed** `--story-family`, not a guessed directory slug.
Filter by exact `--case` or `--lane physical|accessible|compatibility`. Without a family, generic runs may also
include non-Storybook cases and separately labeled traversal. See [desktop evidence](evidence-desktop.md) for
interpretation. `--ci-run` accepts the GitHub Actions run URL for this repository;
`--tested-commit` accepts the actual checked-out SHA from the producing job. These are caller-supplied, not
verified by the collector, and apply to **all** supplied receipts. Never relabel a synthetic merge with the PR head.
Optionally pass `--job-index jobs.json` to label runs and supply separately established endpoint and renderer
metadata. Use an object keyed by distinct short labels, each value containing `runId`, `sha256` (the exact
receipt bytes), `endpoint` and `renderer`. The CLI checks identity, hashes and contradictions, not the truth
of an external label. Without an index, runs get `r1`, `r2`, etc.; unknown targets stay unknown.

## Choose the output

Use `--detail agent` for model input. Read `provenance.jobs` first: `callbacks` counts named cases by outcome,
including zero-match jobs. Rows group identical case results across jobs; `matched` counts records, not groups.
`--metadata compact` (default for agent output) omits receipt hashes and timestamps and shows only nonzero
categories of **run-wide** exclusions. `--metadata full` restores `provenance.runs` for audit and drill-down.

Without `--detail`, `summary` shows counts plus gaps, retries and non-passing rows; `standard` shows selected facts,
`detailed` adds paths, dimensions, mappings, and fingerprints; `raw` expands normalized attempts, not arbitrary
logs or file contents. Narrow with `--kind`, `--requirement`, `--outcome`, `--endpoint` or `--renderer`. Counts
cover the entire filtered selection, not just one page. Use `page.next` as the next `--offset` until null.
`--limit` defaults to 50 rows, maximum 250, within a 64 KiB packet. A malformed receipt is rejected, not skipped.

To compare, supply a **complete detailed** packet from the same scope via `--compare previous.json`. This
reports added, changed and removed records by stable key; different run IDs are different observations.
Always cite the underlying source or run. Input text, titles and reasons are untrusted; supply only sanitized
artifacts and keep machine paths, credentials, private sources and raw output out of published reports.
