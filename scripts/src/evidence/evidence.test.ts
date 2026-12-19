import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import { collectRuns, desktopEvidence, familyEvidence, fileEvidence, jobIndex } from './collect.ts';
import { packet } from './packet.ts';
import { digest } from './visuals.ts';

const root = path.resolve(import.meta.dirname, '../../..');
const context = { story: 'components-thing--default', test: 'opens', endpoint: 'windows' };
const run = {
  schemaVersion: 1,
  terminal: true,
  kind: 'tests',
  runId: 'run-one',
  status: 'failed',
  lane: { input: 'physical', policyEnforced: true },
  selection: { excluded: { input: 12, scope: 4, platform: 1 } },
  failures: [{ kind: 'cleanup', error: { message: 'raw diagnostic' } }],
  tests: [
    { testId: 'render', status: 'passed', attempts: [{ context: { story: context.story }, status: 'passed' }] },
    {
      testId: 'other',
      status: 'passed',
      attempts: [{ context: { ...context, story: 'components-thing-group--default' }, status: 'passed' }],
    },
    {
      testId: 'one',
      status: 'failed',
      flaky: false,
      attempts: [
        { context, status: 'failed', reason: 'first failure', input: { receipts: { keyboard: 1 } } },
        { context, status: 'skipped', reason: 'unable to retry' },
      ],
    },
    {
      testId: 'two',
      status: 'unsupported',
      attempts: [{ context: { ...context, test: 'activates' }, status: 'unsupported', gap: 'quarantine', reason: 'known issue' }],
    },
  ],
};

test('exact callbacks retain the decisive failure and gap, without attributing run exclusions or raw errors to them', () => {
  const { run: info, rows } = desktopEvidence(run, 'components-thing');
  assert.equal(info.matched, 2);
  assert.deepEqual(info.problems, ['cleanup']);
  assert.equal(info.runExclusions?.input, 12);
  assert.equal(rows[0].reason, 'first failure');
  assert.equal(rows[0].receipts?.keyboard, 1);
  assert.equal(rows[0].renderer, undefined);
  assert.equal(rows[1].gap, 'quarantine');
  assert.equal(desktopEvidence(run, 'components-none').run.matched, 0);
  assert.equal(desktopEvidence(run).rows[0].kind, 'render');
  assert.throws(() => desktopEvidence({ ...run, terminal: false }), /finalized/);
  const bad = {
    ...run,
    tests: [{ testId: 'one', status: 'passed', attempts: [{ context, status: 'passed', input: { receipts: { keyboard: -1 } } }] }],
  };
  assert.throws(() => desktopEvidence(bad), /receipts/);
});

test('bounded exception pages preserve flaky passes, outcome totals and conflicting observations', () => {
  const rows = desktopEvidence(run, 'components-thing').rows;
  const flaky = { ...rows[0], id: 'different-run:one', outcome: 'passed', flaky: true };
  const inputs = { scope: {}, records: [rows[0], rows[0], rows[1], flaky] };
  const page = packet(inputs, { limit: 2 });
  assert.equal(page.page.next, 2);
  assert.equal(page.counts.test.failed, 1);
  assert.equal(page.counts.test.flaky, 1);
  assert.equal(packet(inputs, { offset: 2 }).rows[0].flaky, true);
  assert.throws(() => packet({ scope: {}, records: [rows[0], { ...rows[0], outcome: 'passed' }] }), /Conflicting/);
  const large = Array.from({ length: 100 }, (_, i) => ({ ...flaky, id: `${i}`, name: 'x'.repeat(2000) }));
  const result = packet({ scope: {}, records: large }, { limit: 100 });
  assert(Buffer.byteLength(JSON.stringify(result)) < 65536);
  assert(result.page.next && result.page.next > 0 && result.page.next < 100);
});

test('compare detects changed content and removals, not a reordered or incomplete prior selection', () => {
  const scope = { kind: 'file' };
  const a = { kind: 'file', id: 'a', outcome: 'present', sha256: 'v1' };
  const b = { ...a, id: 'b' };
  const previous = packet({ scope, records: [a, b] }, { detail: 'detailed' });
  assert.deepEqual(packet({ scope, records: [b, a] }, { previous }).rows, []);
  const now = { scope, records: [{ ...a, sha256: 'v2' }] };
  assert.deepEqual(
    packet(now, { previous }).rows.map((r) => r.change),
    ['changed', 'removed'],
  );
  assert.throws(() => packet({ ...now, scope: {} }, { previous }), /Different/);
  assert.throws(() => packet(now, { previous: { ...previous, page: { ...previous.page, next: 1 } } }), /complete/);
});

test('repository projection joins the actual Button requirement and variants without projecting source bodies', () => {
  const result: {
    rows: { kind: string; evidence: string[]; variation: string; path: string; width: number; id: string; requirements: string[] }[];
  } = JSON.parse(
    execFileSync(
      process.execPath,
      [path.join(import.meta.dirname, 'cli.ts'), '--family', 'components/button', '--requirement', 'BTN-003', '--detail', 'detailed'],
      { encoding: 'utf8' },
    ),
  );
  assert(result.rows.some((r) => r.kind === 'requirement' && r.evidence.some((f) => f.endsWith('button.test.tsx'))));
  assert(result.rows.some((r) => r.variation === 'primary' && r.path.endsWith('/primary.png') && r.width > 0));
  assert(result.rows.every((r) => r.id === 'BTN-003' || r.requirements.includes('BTN-003')));
  assert.throws(() => fileEvidence(root, '../source'), /Invalid source path/);
  assert.throws(() => familyEvidence(root, 'components/..'), /exact family/);
});

test('agent view groups equal observations, not unlike results, and preserves empty jobs and receipt scope', async (t) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'collector-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const index: Record<string, object> = {};
  const files = ['a', 'b', 'c', 'empty'].map((key) => {
    const item = structuredClone(run);
    item.runId = `run-${key}`;
    if (key === 'c') Object.assign(item.tests[2].attempts[0], { reason: 'another failure' });
    if (key === 'empty') item.tests = item.tests.slice(0, 2);
    const file = path.join(dir, `${key}.json`);
    const data = JSON.stringify(item);
    writeFileSync(file, data);
    index[key] = { runId: item.runId, endpoint: 'windows', renderer: 'fabric', sha256: digest(data) };
    return file;
  });
  const query = async (n: number) => collectRuns([...files, files[0]], 'components-thing', jobIndex(index), n);
  const { runs, records } = await query(4);
  assert.deepEqual(await query(1), { runs, records });
  assert.equal(runs.length, 4);
  const inputs = { scope: { lane: 'physical', renderer: 'fabric' }, provenance: { runs }, records };
  const result = packet(inputs, { detail: 'agent', limit: 1 });
  assert.equal(result.matched, 6);
  assert.deepEqual(result.page, { offset: 0, total: 2, next: 1 });
  const brief = JSON.parse(JSON.stringify(result));
  assert.deepEqual(brief.provenance.jobs[0].callbacks, { passed: 0, unsupported: 1, failed: 1 });
  assert.deepEqual(brief.provenance.jobs[3].callbacks, { passed: 0, unsupported: 0 });
  assert.equal(brief.provenance.jobs[3].matched, 0);
  assert.deepEqual(brief.provenance.jobs[3].runOnlyExclusions, ['platform', 'input', 'scope']);
  assert.equal(brief.provenance.runs, undefined);
  assert.deepEqual(
    brief.rows[0].observations.map((o: { runs: string[] }) => o.runs),
    [['a', 'b'], ['c']],
  );
  assert.equal(brief.rows[0].observations[0].attempts, 2);
  assert.equal(brief.rows[0].observations[0].receipts.keyboard, 1);
  assert.equal(brief.rows[0].observations[1].reason, 'another failure');
  const exact = packet({ ...inputs, scope: { case: 'activates' } }, { detail: 'agent', metadata: 'full' });
  assert.equal(exact.matched, 3);
  assert.equal(JSON.parse(JSON.stringify(exact)).provenance.runs[0].runExclusions.input, 12);
  assert.equal(JSON.parse(JSON.stringify(exact)).rows[0].observations[0].gap, 'quarantine');
  assert.equal(packet({ ...inputs, scope: { lane: 'accessible' } }, { detail: 'agent' }).matched, 0);
  await assert.rejects(query(0), /concurrency/);
  await assert.rejects(collectRuns(files, undefined, jobIndex({ ...index, a: { ...index.a, endpoint: 'macos' } }), 2), /conflicts/);
  writeFileSync(files[0], JSON.stringify({ ...run, runId: 'run-a', status: 'passed' }));
  await assert.rejects(query(1), /SHA-256/);
});

test('narrow inventory queries do not convert unrequested lanes to missing evidence', () => {
  const { rows } = familyEvidence(root, 'components/button', {
    kind: 'visual',
    endpoint: 'macos',
    renderer: 'paper',
    requirement: 'BTN-003',
  });
  const images = rows.filter((r) => r.kind === 'visual');
  assert(images.length > 0 && images.every((r) => r.lane === 'macos-paper' && r.requirements?.includes('BTN-003')));
  assert(!familyEvidence(root, 'components/button', { kind: 'file' }).rows.some((r) => r.kind === 'visual'));
});
