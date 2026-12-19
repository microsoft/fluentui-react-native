import assert from 'node:assert/strict';
import { test } from 'node:test';

import { gallery } from './readiness-gallery.mjs';

const revision = 'a'.repeat(40);
const sha256 = 'c'.repeat(64);
function fixture() {
  const family = 'components/popover';
  const inventory = [
    { id: 'trigger', caption: 'Trigger | [note](x)\n@team <img>', requirements: ['POP-001'] },
    { id: 'side-placement', caption: 'Side placement', requirements: ['POP-003'] },
    { id: 'animated', caption: 'Motion', requirements: ['POP-003'], motion: true },
  ];
  const files = new Map();
  const tree = new Map();
  const add = (file) => {
    files.set(file, { sha256, blob: revision });
    tree.set(file, revision);
  };
  add('SPEC.md');
  add('spec/overview.json');
  const variants = inventory.map((item) => {
    const images = ['win32-paper', 'macos-fabric'].map((lane) => {
      const file = `spec/visuals/${lane}/x64/light/1x/${item.id}.png`;
      add(file);
      return { lane, arch: 'x64', theme: 'light', scale: 1, path: `packages/agentic/components/src/${family}/${file}`, sha256 };
    });
    return { ...item, motion: !!item.motion, images };
  });
  const snapshot = { family, files, inventory, committed: () => tree };
  const evidence = { contractSha256: sha256, variants };
  return { snapshot, evidence, render: () => gallery(snapshot, revision, evidence) };
}

test('one pinned full inventory in contract and target order, with explicit gaps and escaped captions', () => {
  const { render, evidence } = fixture();
  const result = render();
  assert.match(result, /Trigger only/);
  assert.match(result, /Missing/);
  assert.match(result, /Motion only/);
  assert.doesNotMatch(result, /animated\.png|@team|<img>|\[note\]|Trigger \|/);
  assert(result.indexOf('`trigger`') < result.indexOf('`side-placement`'));
  assert(result.indexOf('trigger macos-fabric') < result.indexOf('trigger win32-paper'));
  assert.equal(result.match(/https:\/\/raw\.githubusercontent\.com\/microsoft\/fluentui-react-native\/a{40}\//g).length, 4);
  assert.equal(result.match(/`[a-f0-9]{64}`/g).length, 4);
  for (const variant of evidence.variants) variant.images.reverse();
  assert.equal(render(), result);
});

test('refuses unrelated families, arbitrary refs and differing inventory, bytes or paths at a named revision', () => {
  const { snapshot, evidence, render } = fixture();
  assert.throws(() => gallery(snapshot, 'main', evidence), /full commit/);
  assert.throws(() => gallery({ ...snapshot, family: 'components/tag' }, revision, evidence), /pilot/);
  for (const file of ['SPEC.md', 'spec/overview.json', 'spec/visuals/win32-paper/x64/light/1x/trigger.png']) {
    snapshot.committed().set(file, 'd'.repeat(40));
    assert.throws(render, /mismatch/);
    snapshot.committed().set(file, revision);
  }
  const image = evidence.variants[0].images[0];
  image.sha256 = 'd'.repeat(64);
  assert.throws(render, /mismatched image/);
  image.path = '../../outside.png';
  assert.throws(render, /Unexpected image path/);
  evidence.variants[0].images.shift();
  assert.throws(render, /Incomplete image/);
});

test('refuses an oversized comment rather than silently dropping variants', () => {
  const { snapshot, evidence, render } = fixture();
  const requirements = Array(7500).fill('POP-001');
  snapshot.inventory[0].requirements = requirements;
  evidence.variants[0].requirements = requirements;
  assert.throws(render, /exceeds one PR comment/);
});
