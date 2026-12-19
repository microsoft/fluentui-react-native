import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';

import { desktopEvidence, familyEvidence, fileEvidence } from './collect.ts';
import { packet } from './packet.ts';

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
    { testId: 'two', status: 'unsupported', attempts: [{ context, status: 'unsupported', gap: 'quarantine', reason: 'known issue' }] },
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
