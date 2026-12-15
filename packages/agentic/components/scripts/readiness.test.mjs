import assert from 'node:assert/strict';
import { test } from 'node:test';

import { validate, verdict } from './readiness.mjs';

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
