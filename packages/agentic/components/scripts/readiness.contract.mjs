import assert from 'node:assert/strict';
import { test } from 'node:test';

import { report, validate, verdict, visualStatus } from './readiness.mjs';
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

const lane = 'macos-fabric';
const image = `spec/visuals/${lane}/arm64/light/1x/primary.png`;
function visualFixture() {
  const assessment = structuredClone(record);
  const target = assessment.targets[lane];
  const visual = { revision: 'b'.repeat(40), decision: 'pending', variations: ['primary', 'small'] };
  target.visualReview = visual;
  const files = new Map(
    [
      'SPEC.md',
      'spec/overview.json',
      'control.stories.tsx',
      image,
      image.replace('primary', 'small'),
      image.replace(lane, 'macos-paper'),
    ].map((file) => [file, { sha256: '1'.repeat(64), blob: '1'.repeat(40) }]),
  );
  const tree = new Map([...files].map(([file, data]) => [file, data.blob]));
  const snapshot = {
    family: 'components/control',
    inventory: [{ id: 'primary' }, { id: 'small' }, { id: 'busy', motion: true }],
    files,
    committed: () => tree,
  };
  function sign(decision = 'approved') {
    visual.digest = visualStatus(snapshot, lane, target).current;
    visual.review = 'https://example.org/reviews/17#decision';
    visual.decision = decision;
    validate(assessment, 'Control');
  }
  return { assessment, target, visual, snapshot, sign };
}

test('pending reviews link to the pinned target directory without shipping images or claiming approval', () => {
  const { assessment, target, snapshot, sign } = visualFixture();
  validate(assessment, 'Control');
  const markdown = report({ name: 'Control', contract: 'SPEC.md' }, assessment, snapshot);
  assert.match(markdown, /Static light review: pending/);
  assert.match(markdown, /Current scope SHA-256: `[a-f0-9]{64}`/);
  assert(
    markdown.includes(`/tree/${target.visualReview.revision}/packages/agentic/components/src/components/control/spec/visuals/macos-fabric`),
  );
  assert.doesNotMatch(markdown, /\.png|approved/);
  sign();
  assert(visualStatus(snapshot, lane, target).complete);
  assert.equal(verdict(assessment, lane, snapshot).level, 'Alpha candidate');
  assert.deepEqual(verdict(assessment, lane, snapshot).missing, [
    'fidelity',
    'types',
    'coverage',
    'semantics',
    'inputFocus',
    'color',
    'alignment',
  ]);
});

test('review identity, scope, decision and independent attestations are mandatory', () => {
  const { assessment, visual, target, sign } = visualFixture();
  const check = () => validate(assessment, 'Control');
  for (const invalid of [
    { revision: 'HEAD' },
    { variations: [] },
    { variations: ['small', 'small'] },
    { variations: ['../primary'] },
    { decision: 'passed' },
    { decision: 'approved' },
    { digest: 'e'.repeat(9) },
    { review: 'https://example.org/x) [bad](https://example.org/y' },
  ]) {
    target.visualReview = { ...visual, ...invalid };
    assert.throws(check);
  }
  target.visualReview = visual;
  sign();
  delete visual.review;
  assert.throws(check, /permalink/);
  sign();
  visual.decision = 'approved-with-exceptions';
  assert.throws(check, /exceptions/);
  visual.exceptions = ['Clipped label'];
  check();
  target.approval = { level: 'Beta', review: visual.review };
  assert.throws(check, /attestation/);
});

test('signed evidence is scoped to target, commit, contract, inventory, story and covered PNG bytes', () => {
  const { target, snapshot, sign, visual } = visualFixture();
  sign();
  const status = () => visualStatus(snapshot, lane, target);
  assert(!visualStatus(snapshot, 'macos-paper', target).complete);
  snapshot.files.delete(image.replace(lane, 'macos-paper'));
  assert(status().complete);
  for (const file of ['SPEC.md', 'spec/overview.json', 'control.stories.tsx', image]) {
    const data = snapshot.files.get(file);
    snapshot.files.set(file, { ...data, sha256: '2'.repeat(64) });
    assert.match(status().status, /stale digest/);
    snapshot.files.set(file, data);
  }
  visual.revision = 'c'.repeat(40);
  assert.match(status().status, /stale digest/);
  snapshot.committed().delete(image);
  sign();
  assert.match(status().status, /stale revision/);
  snapshot.files.delete(image);
  sign();
  assert.match(status().status, /missing images/);
});

test('unresolved reviews cannot ratify otherwise passing gates or substitute for an owner', () => {
  const { assessment, target, visual, snapshot, sign } = visualFixture();
  Object.assign(assessment.shared.checks, { fidelity: pass, types: pass, coverage: pass });
  Object.assign(target.checks, { color: pass, alignment: pass, semantics: pass, inputFocus: pass });
  const result = () => verdict(assessment, lane, snapshot);
  sign();
  assert.equal(result().level, 'Beta candidate');
  target.approval = { level: 'Beta', review: 'https://example.org/owner' };
  assert.equal(result().level, 'Beta');
  assert.equal(verdict(assessment, lane).level, 'Alpha candidate');
  const blocked = () => assert.deepEqual(result(), { level: 'Alpha candidate', ceiling: 'Alpha', missing: ['visualReview'] });
  visual.digest = '0'.repeat(64);
  blocked();
  sign('changes-requested');
  blocked();
  visual.exceptions = ['Optical placement needs review.'];
  sign('approved-with-exceptions');
  blocked();
  delete visual.exceptions;
  for (const variations of [['primary'], ['primary', 'small', 'busy'], ['primary', 'small', 'removed']]) {
    visual.variations = variations;
    sign();
    blocked();
  }
  visual.variations = ['small', 'primary'];
  sign();
  target.checks.manual = { ...pass, outcome: 'failed' };
  blocked();
  assert.match(visualStatus(snapshot, lane, target).status, /conflicting failed check/);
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
        attempts: [
          {
            context: { story: 'components-button--default', test: 'activates' },
            status: 'unsupported',
            gap: 'quarantine',
            reason: 'No input',
          },
        ],
      },
      {
        status: 'failed',
        flaky: false,
        attempts: [
          { context: { story: 'components-button--default', test: 'presses' }, status: 'failed', reason: 'wrong state' },
          { context: { story: 'components-button--default', test: 'presses' }, status: 'skipped', reason: 'no retry' },
        ],
      },
    ],
  };
  const { cases } = selectCases('components-button', run);
  assert.deepEqual(
    cases.map(({ name, status, reason }) => [name, status, reason]),
    [
      ['activates', 'unsupported', 'No input'],
      ['presses', 'failed', 'wrong state'],
    ],
  );
  assert.equal(selectCases('components-tag', run).cases.length, 0);
  assert.throws(() => selectCases('components-button', { ...run, terminal: false }), /finalized/);
});
