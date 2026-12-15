import assert from 'node:assert/strict';
import { test } from 'node:test';

import { validate, verdict } from './readiness.mjs';
import { selectCases } from './readiness-cases.mjs';

const pass = { outcome: 'passed', evidence: 'Observed the expected result in the named case.' };
const scope = { checkedCommit: 'a'.repeat(40), checkedAt: '2026-12-01', context: 'Fixture' };
const record = {
  schemaVersion: 1,
  component: 'Control',
  shared: { ...scope, checks: { implementation: pass, build: pass, runtime: pass } },
  targets: { 'macos-fabric': { ...scope, testedCommit: scope.checkedCommit, checks: { primaryUse: pass } } },
};

test('shared evidence cannot qualify a different target and an agent cannot promote', () => {
  validate(record, 'Control');
  assert.equal(verdict(record, 'macos-fabric').level, 'Alpha candidate');
  assert.equal(verdict(record, 'macos-paper').level, 'Unassessed');
  const changed = structuredClone(record);
  changed.targets['macos-fabric'].approval = { level: 'Alpha', review: 'https://example.org/review' };
  assert.equal(verdict(changed, 'macos-fabric').level, 'Alpha');
  changed.targets['macos-fabric'].checks.primaryUse = { ...pass, outcome: 'failed' };
  assert.equal(verdict(changed, 'macos-fabric').level, 'Blocked');
});

test('missing provenance, skipped lanes and unreviewed exemptions cannot qualify', () => {
  const changed = structuredClone(record);
  const target = changed.targets['macos-fabric'];
  delete target.testedCommit;
  assert.throws(() => validate(changed, 'Control'), /tested commit/);
  target.checks.primaryUse = { ...pass, outcome: 'excluded' };
  validate(changed, 'Control');
  assert.equal(verdict(changed, 'macos-fabric').ceiling, undefined);
  target.checks.inputFocus = { ...pass, outcome: 'not-applicable' };
  assert.throws(() => validate(changed, 'Control'), /contract review/);
});

test('a passive item can earn Beta only with evidence or reviewed exemptions, without silently raising owner approval', () => {
  const changed = structuredClone(record);
  Object.assign(changed.shared.checks, { fidelity: pass, types: pass, coverage: pass, api: pass });
  const target = changed.targets['macos-fabric'];
  target.approval = { level: 'Alpha', review: 'https://example.org/review' };
  Object.assign(target.checks, {
    semantics: pass,
    inputFocus: {
      outcome: 'not-applicable',
      evidence: 'No owned interaction; host pass-through separately verified.',
      review: 'https://example.org/contract',
    },
    color: pass,
    alignment: pass,
    shipping: pass,
    regression: pass,
    actions: pass,
  });
  validate(changed, 'Control');
  assert.deepEqual(verdict(changed, 'macos-fabric'), { level: 'Alpha', ceiling: 'Beta', missing: ['manual'] });
  target.checks.manual = pass;
  assert.throws(() => validate(changed, 'Control'), /manual attestation/);
  target.checks.manual = { ...pass, review: 'https://example.org/attestation' };
  validate(changed, 'Control');
  assert.equal(verdict(changed, 'macos-fabric').ceiling, 'Release');
});

test('projects exact-family callbacks, not render traversal or similarly named stories', () => {
  const run = {
    schemaVersion: 1,
    kind: 'tests',
    terminal: true,
    status: 'passed',
    tests: [
      { attempts: [{ context: { story: 'components-button--default' } }] },
      { attempts: [{ context: { story: 'components-button-group--default', test: 'opens' } }] },
      {
        status: 'unsupported',
        flaky: false,
        attempts: [{ context: { story: 'components-button--default', test: 'activates' }, gap: 'quarantine', reason: 'No input' }],
      },
    ],
  };
  const { cases } = selectCases('components-button', run);
  assert.deepEqual(
    cases.map(({ name, status, reason }) => [name, status, reason]),
    [['activates', 'unsupported', 'No input']],
  );
  assert.equal(selectCases('components-tag', run).cases.length, 0);
  assert.throws(() => selectCases('components-button', { ...run, terminal: false }), /finalized/);
});
