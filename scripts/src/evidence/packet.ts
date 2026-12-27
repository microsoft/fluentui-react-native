import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
import { agentView } from './agent.ts';
import type { RunInfo } from './collect.ts';
import { digest } from './visuals.ts';

export type EvidenceRow = {
  kind: string;
  id: string;
  outcome: string;
  requirements?: string[];
  count?: number;
  [field: string]: unknown;
};
type Scope = {
  family?: string;
  storyFamily?: string;
  files?: string[];
  kind?: string;
  outcome?: string;
  endpoint?: string;
  renderer?: string;
  lane?: string;
  case?: string;
  requirement?: string;
};
type Previous = {
  schemaVersion: number;
  detail: string;
  scope: Scope;
  page: { offset: number; total: number; next: number | null };
  rows: Record<string, unknown>[];
};
type Options = { detail?: string; offset?: number; limit?: number; previous?: Previous; metadata?: string };

function matches(row: EvidenceRow, filter: Scope) {
  return (
    (!filter.kind || filter.kind === row.kind) &&
    (!filter.outcome || filter.outcome === row.outcome) &&
    (!filter.endpoint || filter.endpoint === row.endpoint) &&
    (!filter.renderer || filter.renderer === row.renderer) &&
    (!filter.lane || filter.lane === row.lane) &&
    (!filter.case || (row.kind === 'test' && row.name === filter.case)) &&
    (!filter.requirement || (row.kind === 'requirement' && row.id === filter.requirement) || row.requirements?.includes(filter.requirement))
  );
}

function project(row: EvidenceRow, detail: string) {
  const { attempts, ...fields } = row;
  const fingerprint = digest(JSON.stringify(row));
  if (detail === 'raw') return { ...row, fingerprint };
  if (detail === 'detailed') return { ...fields, fingerprint };
  const {
    kind,
    id,
    outcome,
    name,
    story,
    endpoint,
    renderer,
    variation,
    flaky,
    count,
    gap,
    reason,
    receipts,
    role,
    missing,
    requirements,
  } = fields;
  return {
    kind,
    id,
    outcome,
    name,
    story,
    endpoint,
    renderer,
    variation,
    flaky,
    count,
    gap,
    reason,
    receipts,
    role,
    missing,
    requirements,
  };
}

function changes(previous: Previous, scope: Scope, rows: EvidenceRow[]) {
  assert(
    previous.schemaVersion === 1 && previous.detail === 'detailed' && previous.page.offset === 0 && previous.page.next === null,
    'Compare requires a complete detailed packet',
  );
  assert(isDeepStrictEqual(previous.scope, JSON.parse(JSON.stringify(scope))), 'Different evidence scopes cannot be compared');
  const old = new Map(previous.rows.map((r) => [`${r.kind}:${r.id}`, r.fingerprint]));
  assert(old.size === previous.rows.length && old.size === previous.page.total, 'Ambiguous prior evidence');
  const delta = [];
  for (const r of rows) {
    const key = `${r.kind}:${r.id}`;
    if (!old.has(key)) delta.push({ key, change: 'added' });
    else if (old.get(key) !== digest(JSON.stringify(r))) delta.push({ key, change: 'changed' });
    old.delete(key);
  }
  for (const key of old.keys()) delta.push({ key, change: 'removed' });
  return delta;
}

export function packet(
  { scope, provenance, records }: { scope: Scope; provenance?: Record<string, unknown> & { runs?: RunInfo[] }; records: EvidenceRow[] },
  { detail = 'summary', offset = 0, limit = 50, previous, metadata }: Options = {},
) {
  assert(['summary', 'agent', 'standard', 'detailed', 'raw'].includes(detail), 'Unknown detail level');
  assert(
    metadata === undefined || (detail === 'agent' && ['compact', 'full'].includes(metadata)),
    'Use --metadata compact|full with --detail agent',
  );
  assert(!previous || detail !== 'agent', 'Compare uses complete detailed packets, not grouped rows');
  assert(
    Number.isSafeInteger(offset) && offset >= 0 && Number.isInteger(limit) && limit > 0 && limit <= 250,
    'Use offset >= 0 and limit 1-250',
  );
  const unique = new Map<string, EvidenceRow>();
  for (const row of records) {
    if (!matches(row, scope)) continue;
    const key = `${row.kind}:${row.id}`;
    assert(!unique.has(key) || isDeepStrictEqual(unique.get(key), row), `Conflicting observations for ${key}`);
    unique.set(key, row);
  }
  const rows = [...unique.values()];
  const counts: Record<string, Record<string, number>> = {};
  for (const row of rows) {
    const group = (counts[row.kind] ??= {});
    group[row.outcome] = (group[row.outcome] ?? 0) + 1;
    if (row.flaky) group.flaky = (group.flaky ?? 0) + 1;
    if ((row.count ?? 0) > 1) group.retried = (group.retried ?? 0) + 1;
  }
  const agent = detail === 'agent' ? agentView(rows, provenance ?? {}, provenance?.runs ?? [], metadata === 'full') : undefined;
  const prepared = previous ? changes(previous, scope, rows) : agent?.items;
  const selected =
    detail === 'summary' && !previous
      ? rows.filter((r) => !['present', 'declared', 'passed'].includes(r.outcome) || r.flaky || (r.count ?? 0) > 1)
      : rows;
  const total = prepared?.length ?? selected.length;
  assert(offset <= total, 'Offset beyond selection');
  const result = {
    schemaVersion: 1,
    detail: previous ? 'comparison' : detail,
    scope,
    provenance: agent?.provenance ?? provenance,
    counts,
    matched: rows.length,
    page: { offset, total, next: null as number | null },
    rows: [] as Record<string, unknown>[],
  };
  let remaining = 64 * 1024 - Buffer.byteLength(JSON.stringify(result)) - 32;
  assert(remaining > 0, 'Narrow the run selection to fit the packet budget');
  for (let index = offset; index < Math.min(total, offset + limit); index++) {
    const item = prepared ? prepared[index] : project(selected[index], detail);
    remaining -= Buffer.byteLength(JSON.stringify(item)) + 1;
    if (remaining < 0) {
      assert(result.rows.length, 'Single row exceeds the packet budget; inspect the source directly');
      break;
    }
    result.rows.push(item);
  }
  const end = offset + result.rows.length;
  if (end < total) result.page.next = end;
  return result;
}
