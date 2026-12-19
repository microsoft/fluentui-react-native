import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';

import type { EvidenceRow } from './packet.ts';
import { digest, familyRoot, lanes, readSource, visualEvidence } from './visuals.ts';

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

export function fileEvidence(root: string, file: string) {
  const data = readSource(root, file);
  return { kind: 'file', id: file, outcome: 'present', bytes: data.length, sha256: digest(data) };
}

export function familyEvidence(root: string, family: string) {
  const dir = familyRoot(family);
  const visual = visualEvidence(root, family);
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
    for (const lane of lanes) {
      const images = v.images.filter((image) => image.lane === lane);
      const [endpoint, renderer] = lane.split('-');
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

export function desktopEvidence(run: Receipt, family?: string) {
  assert(run.schemaVersion === 1 && run.kind === 'tests' && run.terminal === true, 'Expected a finalized desktop-test tests/run.json');
  assert(typeof run.runId === 'string' && run.runId && statuses.includes(run.status) && Array.isArray(run.tests), 'Invalid test run');
  if (family) assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(family), 'Expected the exact story family');
  const rows = [];
  for (const [index, test] of run.tests.entries()) {
    assert(
      typeof test.testId === 'string' && test.testId && statuses.includes(test.status) && Array.isArray(test.attempts),
      'Invalid test outcome',
    );
    const context = test.attempts.find((a) => a.context?.test)?.context ?? test.attempts.at(-1)?.context;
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
      endpoint: context?.endpoint ?? run.context?.endpoint,
      renderer: context?.renderer ?? run.context?.renderer,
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
      input: run.lane?.input ?? 'compatibility',
      policyEnforced: run.lane?.policyEnforced,
      problems: [...new Set((run.failures ?? []).map((f) => f.kind))],
      runExclusions: excluded && { platform: excluded.platform, input: excluded.input, scope: excluded.scope },
      matched: rows.length,
    },
    rows,
  };
}
