import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { lstat, readFile } from 'node:fs/promises';
import path from 'node:path';

import type { EvidenceRow } from './packet.ts';
import { digest, familyRoot, lanes, readSource, visualEvidence, type VisualFilter } from './visuals.ts';

type Contract = { lifecycle: string; requirements: { id: string; evidence?: string[]; plannedEvidence?: string[] }[] };
type Context = { endpoint?: string; renderer?: string; story?: string; test?: string };
type Attempt = {
  context?: Context;
  status: string;
  input?: { receipts: Record<string, number> };
  gap?: string;
  reason?: string;
  durationMs?: number;
};
type Receipt = {
  schemaVersion: number;
  kind: string;
  terminal?: boolean;
  runId: string;
  status: string;
  finishedAt?: string;
  context?: Context;
  lane?: { input: string; policyEnforced: boolean };
  selection?: { excluded: { platform: number; input: number; scope: number } };
  failures?: { kind: string }[];
  tests: { testId: string; status: string; attempts: Attempt[]; flaky?: boolean; title?: string }[];
};
export type Job = { key: string; sha256: string; endpoint: string; renderer: string };

// A report can omit renderer information. Only join an external job label to the exact receipt bytes.
export function jobIndex(data: unknown) {
  assert(data && typeof data === 'object' && !Array.isArray(data), 'Expected a job index object');
  const jobs = new Map<string, Job>();
  for (const [key, row] of Object.entries(data)) {
    assert(/^[a-zA-Z][a-zA-Z0-9_-]{0,47}$/.test(key) && row && typeof row === 'object', 'Invalid job label');
    const { runId, sha256, endpoint, renderer } = row;
    assert(typeof runId === 'string' && runId && !jobs.has(runId), 'Expected unique run IDs');
    assert(typeof sha256 === 'string' && /^[a-f0-9]{64}$/.test(sha256), 'Expected the receipt SHA-256');
    assert(['macos', 'windows', 'win32'].includes(endpoint) && ['fabric', 'paper'].includes(renderer), 'Invalid job target');
    jobs.set(runId, { key, sha256, endpoint, renderer });
  }
  return jobs;
}

export async function readJson(file: string) {
  const stat = await lstat(file);
  assert(stat.isFile() && stat.size <= 32 * 1024 * 1024, 'Use a regular JSON file up to 32 MiB');
  const bytes = await readFile(file);
  return { sha256: digest(bytes), data: JSON.parse(bytes.toString('utf8')) };
}

export async function collectRuns(files: string[], family: string | undefined, jobs: Map<string, Job> | undefined, concurrency: number) {
  assert(Number.isInteger(concurrency) && concurrency >= 1 && concurrency <= 8, 'Use --concurrency 1-8');
  const runs = new Map<string, RunInfo>();
  const records: EvidenceRow[] = [];
  // Overlap bounded reads, but reduce in argument order so paging, references and conflicts stay deterministic.
  for (let i = 0; i < files.length; i += concurrency) {
    const batch = await Promise.all(files.slice(i, i + concurrency).map(readJson));
    for (const { data, sha256 } of batch) {
      const previous = runs.get(data.runId);
      if (previous) {
        assert(previous.sha256 === sha256, 'Conflicting files for the same run ID');
        continue;
      }
      const job = jobs?.get(data.runId);
      if (jobs) assert(job && job.sha256 === sha256, 'Unmatched run or receipt SHA-256 in job index');
      const { run, rows } = desktopEvidence(data, family, job);
      runs.set(run.id, { ...run, key: job?.key ?? `r${runs.size + 1}`, sha256 });
      records.push(...rows);
    }
  }
  return { runs: [...runs.values()], records };
}

export type RunInfo = ReturnType<typeof desktopEvidence>['run'] & { key: string; sha256: string };

export function fileEvidence(root: string, file: string) {
  const data = readSource(root, file);
  return { kind: 'file', id: file, outcome: 'present', bytes: data.length, sha256: digest(data) };
}

export function familyEvidence(root: string, family: string, filter: VisualFilter = {}) {
  const dir = familyRoot(family);
  const visual = visualEvidence(root, family, filter);
  const primitive = family.startsWith('primitives/');
  const contract = `${dir}/${primitive ? 'CONTRACT' : 'SPEC'}.md`;
  const source: Contract | undefined = primitive ? undefined : JSON.parse(readSource(root, `${dir}/spec/source.json`).toString());
  const rows: EvidenceRow[] = [fileEvidence(root, contract), fileEvidence(root, `${dir}/spec/overview.json`)];
  if (source) rows.push(fileEvidence(root, `${dir}/spec/source.json`));
  const tokens = `${dir}/spec/tokens.json`;
  if (exists(root, tokens)) {
    const { axes, tokenGaps } = JSON.parse(readSource(root, tokens).toString());
    rows.push({ ...fileEvidence(root, tokens), axes, tokenGaps });
  }
  const files = readdirSync(path.join(root, dir))
    .filter((file) => /\.tsx?$/.test(file))
    .sort();
  for (const name of files) {
    const file = `${dir}/${name}`;
    const role = name.includes('.types.test.')
      ? 'type-test'
      : name.includes('.test.')
        ? 'runtime-test'
        : name.includes('.stories.')
          ? 'story'
          : 'source';
    rows.push({ ...fileEvidence(root, file), role });
  }
  for (const role of ['type-test', 'runtime-test', 'story']) {
    if (!rows.some((row) => row.role === role)) rows.push({ kind: 'inventory', id: `${dir}:${role}`, outcome: 'missing', role });
  }
  for (const { id, evidence = [], plannedEvidence = [] } of source?.requirements ?? [{ id: 'CONTRACT' }]) {
    const actual = evidence.map((file) => `${dir}/${file}`);
    const missing = actual.filter((file) => !rows.some((r) => r.id === file) && !exists(root, file));
    rows.push({
      kind: 'requirement',
      id,
      outcome: missing.length ? 'missing' : plannedEvidence.length ? 'planned' : 'declared',
      contract,
      evidence: actual,
      plannedEvidence,
      missing,
    });
  }
  for (const v of visual.variants) {
    if (filter.kind && filter.kind !== 'visual') break;
    if (filter.requirement && !v.requirements.includes(filter.requirement)) continue;
    for (const lane of lanes) {
      const images = v.images.filter((image) => image.lane === lane);
      const [endpoint, renderer] = lane.split('-');
      if (filter.endpoint && filter.endpoint !== endpoint) continue;
      if (filter.renderer && filter.renderer !== renderer) continue;
      const common = { kind: 'visual', endpoint, renderer, variation: v.id, requirements: v.requirements, caption: v.caption };
      if (v.motion || !images.length) {
        rows.push({ ...common, id: `${family}/${v.id}:${lane}`, outcome: v.motion ? 'motion-sample-only' : 'missing' });
      } else {
        for (const image of images) rows.push({ ...common, id: image.path, outcome: 'present', ...image });
      }
    }
  }
  return {
    inventory: {
      family,
      contract,
      contractSha256: visual.contractSha256,
      sourceDigest: visual.sourceDigest,
      lifecycle: source?.lifecycle,
      variations: visual.variants.length,
    },
    rows,
  };
}

function exists(root: string, file: string) {
  try {
    readSource(root, file);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
    throw error;
  }
}

const statuses = ['passed', 'failed', 'skipped', 'unsupported', 'cancelled', 'not-run', 'incomplete'];
const mechanisms = [
  'accessibility-action',
  'accessibility-click',
  'accessibility-range-value',
  'keyboard',
  'physical-click',
  'pointer',
  'semantic-clear',
  'unattributed-clear',
  'wheel',
];

function projectAttempt({ status, input, gap, reason, durationMs }: Attempt) {
  assert(statuses.includes(status) && (!gap || ['unsupported', 'quarantine'].includes(gap)), 'Invalid attempt outcome');
  if (input) {
    assert(
      input.receipts &&
        typeof input.receipts === 'object' &&
        !Array.isArray(input.receipts) &&
        Object.entries(input.receipts).every(([key, count]) => mechanisms.includes(key) && Number.isSafeInteger(count) && count >= 0),
      'Invalid input receipts',
    );
  }
  // Do not project raw logs, failure stacks, artifacts or arbitrary fields from an external receipt.
  return { status, gap, reason: reason?.slice(0, 240), receipts: input?.receipts, durationMs };
}

export function desktopEvidence(run: Receipt, family?: string, job?: Job) {
  assert(run.schemaVersion === 1 && run.kind === 'tests' && run.terminal === true, 'Expected a finalized desktop-test tests/run.json');
  assert(typeof run.runId === 'string' && run.runId && statuses.includes(run.status) && Array.isArray(run.tests), 'Invalid test run');
  if (family) assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(family), 'Expected the exact story family');
  const endpoint = run.context?.endpoint ?? job?.endpoint;
  const renderer = run.context?.renderer ?? job?.renderer;
  if (job) assert(endpoint === job.endpoint && renderer === job.renderer, 'Job target conflicts with the run');
  const rows = [];
  for (const [index, test] of run.tests.entries()) {
    assert(
      typeof test.testId === 'string' && test.testId && statuses.includes(test.status) && Array.isArray(test.attempts),
      'Invalid test outcome',
    );
    const context = test.attempts.find((a) => a.context?.test)?.context ?? test.attempts.at(-1)?.context;
    if (job) {
      assert(
        test.attempts.every(({ context: c }) => (!c?.endpoint || c.endpoint === endpoint) && (!c?.renderer || c.renderer === renderer)),
        'Job target conflicts with a callback',
      );
    }
    if (family && (!context?.test || !context.story?.startsWith(`${family}--`))) continue;
    const attempts = test.attempts.map(projectAttempt);
    assert(
      test.attempts.every((a) => !a.context?.test || (a.context.story === context?.story && a.context.test === context?.test)),
      'Ambiguous callback identity across attempts',
    );
    // The aggregate owns retry semantics. A failed attempt followed by a skip still fails.
    const decisive = [...attempts].reverse().find((a) => a.status === test.status);
    assert(decisive || !attempts.length, 'No attempt matches the declared test outcome');
    rows.push({
      kind: context?.story && !context.test ? 'render' : 'test',
      id: `${run.runId}:${test.testId}`,
      locator: `tests[${index}]`,
      runId: run.runId,
      endpoint: context?.endpoint ?? endpoint,
      renderer: context?.renderer ?? renderer,
      lane: run.lane?.input ?? 'compatibility',
      story: context?.story,
      name: context?.test ?? test.title,
      outcome: decisive || test.status !== 'passed' ? test.status : 'incomplete',
      flaky: test.flaky,
      count: attempts.length,
      gap: decisive?.gap,
      reason: decisive?.reason,
      receipts: decisive?.receipts,
      attempts,
    });
  }
  const excluded = run.selection?.excluded;
  return {
    run: {
      id: run.runId,
      finishedAt: run.finishedAt,
      status: run.status,
      endpoint,
      renderer,
      ...(job ? { targetSource: 'supplied-job-index' } : {}),
      input: run.lane?.input ?? 'compatibility',
      policyEnforced: run.lane?.policyEnforced,
      problems: [...new Set((run.failures ?? []).map((f) => f.kind))],
      runExclusions: excluded && { platform: excluded.platform, input: excluded.input, scope: excluded.scope },
      matched: rows.length,
    },
    rows,
  };
}
