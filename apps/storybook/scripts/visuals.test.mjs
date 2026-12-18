import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { affected, plan, validateInventory } from './visuals.mjs';
import { destination, validatePng } from '../../../.github/scripts/visual-review.mjs';

const items = [{ id: 'primary', caption: 'Primary', requirements: ['BTN-003'] }];
const families = new Map([
  ['components/button', { name: 'button', items }],
  ['components/menu-button', { name: 'menu-button', items }],
  ['components/field', { name: 'field', items }],
]);

test('selection follows composition, skips baseline-only changes and broadens shared edits', () => {
  const files = ['packages/agentic/components/src/components/button/button.ts'];
  const deps = new Map([['components/menu-button', new Set(['components/button'])]]);
  assert.deepEqual(affected(files, families, deps), ['components/button', 'components/menu-button']);
  assert.deepEqual(affected(['packages/agentic/components/src/components/button/spec/visuals/primary.png'], families, deps), []);
  assert.deepEqual(affected(['packages/agentic/design/src/index.ts'], families, deps), [...families.keys()]);
});

test('joins exact manifest IDs, distinguishes excluded families and rejects absent overviews', () => {
  const entry = {
    id: 'abc--overview',
    name: 'Overview',
    sourcePath: 'src/components/button/button.stories.tsx',
    packageName: '@fluentui-react-native/components',
  };
  const result = plan(families, [...families.keys()], { entries: [entry] });
  assert.equal(result.targets.length, 1);
  assert.equal(result.targets[0].story, entry.id);
  assert.equal(result.excluded.length, 2);
  assert.throws(() => plan(families, ['components/button'], { entries: [{ ...entry, name: 'Default' }] }));
  assert.throws(() => validateInventory(items, 'BTN-001', false));
  assert.throws(() => validateInventory([...items, ...items], 'BTN-003', false));
});

test('the trusted writer derives the only permitted destination and validates the entire image', () => {
  const file = 'packages/agentic/components/src/components/button/spec/visuals/macos-fabric/arm64/light/2x/primary.png';
  const row = { family: 'components/button', id: 'primary', file, scale: 2 };
  assert.equal(destination(row, 'macos-fabric', 'arm64'), file);
  assert.throws(() => destination({ ...row, file: 'package.json' }, 'macos-fabric', 'arm64'));
  assert.throws(() => destination({ ...row, id: '../other' }, 'macos-fabric', 'arm64'));
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAADUlEQVQImWP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==',
    'base64',
  );
  const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
  validatePng(png, hash(png));
  assert.throws(() => validatePng(png, '0'.repeat(64)));
  const bad = Buffer.concat([png, Buffer.from('extra')]);
  assert.throws(() => validatePng(bad, hash(bad)));
});
