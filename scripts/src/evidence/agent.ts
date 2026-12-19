import assert from 'node:assert/strict';

import type { RunInfo } from './collect.ts';
import type { EvidenceRow } from './packet.ts';

type Observation = { runs: string[]; outcome: string };
type Case = { story: string; name: string; observations: Observation[] };

// One name per callback, one observation per distinct result. Never combine unlike receipts or non-pass reasons.
export function agentView(rows: EvidenceRow[], provenance: Record<string, unknown>, runs: RunInfo[], full: boolean) {
  const jobs = new Map(
    runs.map((run) => [run.id, { run, callbacks: { passed: 0, unsupported: 0 } as Record<string, number>, matched: 0 }]),
  );
  const cases = new Map<string, { item: Case; results: Map<string, Observation> }>();
  const items: Record<string, unknown>[] = [];
  for (const row of rows) {
    const job = typeof row.runId === 'string' ? jobs.get(row.runId) : undefined;
    if (job) job.matched++;
    const { kind, story, name, outcome, receipts, gap, reason, count, flaky } = row;
    if (kind !== 'test' || typeof story !== 'string' || typeof name !== 'string') {
      if (kind === 'visual') {
        const { variation, requirements, lane, arch, theme, scale, width, height, endpoint, renderer } = row;
        items.push({ kind, variation, requirements, lane: lane ?? `${endpoint}-${renderer}`, outcome, arch, theme, scale, width, height });
      } else {
        const { id, role, missing, evidence, plannedEvidence } = row;
        items.push({ kind, id, outcome, role, missing, evidence, plannedEvidence, name, reason, gap, receipts, count, flaky });
      }
      continue;
    }
    assert(job, 'Missing run provenance for callback');
    job.callbacks[outcome] = (job.callbacks[outcome] ?? 0) + 1;
    const key = JSON.stringify([story, name, row.id.slice(job.run.id.length + 1)]);
    let group = cases.get(key);
    if (!group) {
      group = { item: { story, name, observations: [] }, results: new Map() };
      cases.set(key, group);
      items.push(group.item);
    }
    const facts = {
      outcome,
      receipts,
      gap,
      reason,
      attempts: count === 1 ? undefined : count,
      flaky: flaky || undefined,
      endpoint: row.endpoint === job.run.endpoint ? undefined : row.endpoint,
      renderer: row.renderer === job.run.renderer ? undefined : row.renderer,
    };
    const signature = JSON.stringify(facts);
    let result = group.results.get(signature);
    if (!result) {
      result = { runs: [], ...facts };
      group.results.set(signature, result);
      group.item.observations.push(result);
    }
    result.runs.push(job.run.key);
  }
  const byJob = [...jobs.values()].map(({ run, callbacks, matched }) => {
    const { key, id, endpoint, renderer, input, policyEnforced, status, problems, runExclusions } = run;
    const runOnly =
      runExclusions &&
      (full ? runExclusions : Object.keys(runExclusions).filter((k) => runExclusions[k as keyof typeof runExclusions] > 0));
    return {
      key,
      id,
      endpoint,
      renderer,
      input,
      policyEnforced,
      status,
      matched,
      callbacks,
      problems: problems.length ? problems : undefined,
      runOnlyExclusions: runOnly,
    };
  });
  const { suppliedRunContext, inventory, checkout, dirty } = provenance;
  return {
    provenance: {
      ...(full ? provenance : { suppliedRunContext, inventory, checkout, dirty }),
      ...(runs.length
        ? {
            jobs: byJob,
            scopeNote:
              'Counts after filters, before paging. Zero matches = no selected evidence. Run-only exclusions cannot explain individual cases. Job index labels and targets, if supplied, are not native observations.',
          }
        : {}),
    },
    items,
  };
}
