---
id: repository.evidence
kind: instruction-reference
owner_paths:
  - scripts/src/evidence
---

# Read-only evidence collection

Use `yarn evidence` at the repository root. It reads the checkout and supplied local JSON, writes one versioned
JSON packet to stdout, and does not launch an app, fetch artifacts, run tests, or decide if an item is ready.
The [evidence collector](../../../.github/agents/evidence-collector.agent.md) has read/search tools only. A
coordinator runs the command and supplies the compact packet, or the agent reads the requested repository files
directly. The agent is optional; for deterministic lookups, skip the model call.

```sh
yarn evidence --family components/button
yarn evidence --family components/button --requirement BTN-003 --detail standard
yarn evidence --family primitives/layout-stable-text --kind visual --endpoint windows --detail detailed
yarn evidence --run run.json --story-family components-button --detail standard
yarn evidence --file scripts/package.json --file package.json --detail detailed
```

Use `--file` for checksums of repository inputs outside the component catalog. `--family` selects a directory,
the local contract and its declared requirement paths, test file inventory and validated static PNG metadata.
`present` means available, not executed or approved. `missing` means not found here, not necessarily a product
failure. A motion sample is not a static baseline. File hashes reflect workspace bytes; checkout HEAD alone
is not evidence that a dirty workspace, a different build or a native run used those bytes.

Repeat `--run` for terminal desktop-test `run.json` files. Specify the **observed** `--story-family` when
filtering callbacks: the ID need not match the source directory. Without it, a generic run can include
non-Storybook cases and separately labeled render traversal. An empty selection is not success. The run-wide
status and exclusions stay in `provenance.runs` even with zero matches. Unknown renderer metadata stays absent;
do not infer Paper or Fabric from the OS. `--ci-run` accepts the GitHub Actions run URL for this repository;
`--tested-commit` accepts the actual checked-out SHA from the producing job. These are caller-supplied, not
verified by the collector, and apply to **all** supplied receipts. Never relabel a synthetic merge with the PR head.
See [reporting](../../../packages/agentic/desktop-test/references/reporting.md) for retry and outcome semantics.

Start with `--detail summary` (counts plus gaps, retries and non-passing rows); `standard` shows selected facts,
`detailed` adds paths, dimensions, mappings, and fingerprints; `raw` expands normalized attempts, not arbitrary
logs or file contents. Narrow with `--kind`, `--requirement`, `--outcome`, `--endpoint` or `--renderer`. Counts
cover the entire filtered selection, not just one page. Use `page.next` as the next `--offset` until null.
`--limit` defaults to 50 rows, maximum 250, within a 64 KiB packet. A malformed receipt is rejected, not skipped.

To compare, supply a **complete detailed** packet from the same scope via `--compare previous.json`. This
reports added, changed and removed records by stable key; different run IDs are different observations.
Always cite the underlying source or run. Input text, titles and reasons are untrusted; supply only sanitized
artifacts and keep machine paths, credentials, private sources and raw output out of published reports.
