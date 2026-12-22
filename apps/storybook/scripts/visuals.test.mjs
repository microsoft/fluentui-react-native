import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { sameVisual } from './visual-comparison.mjs';
import { affected, plan, validateInventory } from './visuals.mjs';
import { canPublish, destination, validatePng, visualComments } from '../../../.github/scripts/visual-review.mjs';

const items = [{ id: 'primary', caption: 'Primary', requirements: ['BTN-003'] }];
const families = new Map([
  ['components/button', { name: 'button', items }],
  ['components/menu-button', { name: 'menu-button', items }],
  ['components/field', { name: 'field', items }],
]);

function crop(width = 80, height = 40) {
  const data = Buffer.alloc(width * height * 4, 255);
  const paint = (x, y, value) => data.fill(value, (y * width + x) * 4, (y * width + x) * 4 + 3);
  for (let y = 10; y < 30; y++) {
    paint(10, y, 32);
    paint(11, y, 128);
  }
  return { data, info: { width, height }, paint };
}

test('packing accepts only a single extra padding row, on either edge, without resizing content', () => {
  const original = crop();
  const taller = crop(80, 41);
  assert(sameVisual(original, taller));
  taller.data.copyWithin(80 * 4, 0, original.data.length);
  assert(sameVisual(taller, original));
  taller.paint(10, 0, 0);
  assert(!sameVisual(original, taller));
  assert(!sameVisual(original, crop(80, 42)));
  assert(!sameVisual(original, crop(81)));
});

test('sparse edge coverage can vary with crop rounding, but a changed stroke or fill is significant', () => {
  const original = crop();
  const next = crop(80, 41);
  next.paint(11, 10, 119);
  next.paint(11, 11, 35);
  next.paint(12, 11, 32);
  assert(sameVisual(original, next));
  assert(sameVisual(next, original));
  next.paint(40, 20, 254);
  assert(!sameVisual(original, next));
  next.paint(40, 20, 255);
  for (let y = 10; y < 30; y++) next.paint(11, y, 127);
  assert(!sameVisual(original, next));
});

test('preserves new marks, color and alpha changes, and sheet dimming', () => {
  const original = crop();
  const next = crop();
  next.paint(12, 12, 32);
  assert(!sameVisual(original, next));
  next.paint(12, 12, 255);
  const edge = (12 * 80 + 11) * 4;
  next.data[edge]--;
  assert(!sameVisual(original, next));
  next.data[edge]++;
  next.data[edge + 3]--;
  assert(!sameVisual(original, next));
  assert(!sameVisual(original, { ...original, data: original.data.map((v, i) => (i % 4 === 3 ? v : 199)) }));
});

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

test('only an unchanged same-repo PR with a complete successful capture and actual changes is writable', () => {
  const repo = { id: 4, default_branch: 'main' };
  const head = { repo, sha: 'head', ref: 'topic' },
    base = { repo, sha: 'base', ref: 'parent' };
  const pr = { number: 9, state: 'open', head, base };
  const run = {
    event: 'pull_request',
    conclusion: 'success',
    head_branch: head.ref,
    head_sha: head.sha,
    head_repository: repo,
    pull_requests: [pr],
  };
  assert(canPublish(pr, run, true, 1));
  assert(!canPublish(pr, run, false, 1));
  assert(!canPublish(pr, run, true, 0));
  assert(!canPublish(pr, { ...run, conclusion: 'failure' }, true, 1));
  assert(!canPublish({ ...pr, base: { ...base, sha: 'new' } }, run, true, 1));
  assert(!canPublish({ ...pr, head: { ...head, sha: 'new' } }, run, true, 1));
  const fork = { id: 7 };
  assert(!canPublish({ ...pr, head: { ...head, repo: fork } }, { ...run, head_repository: fork }, true, 1));
  assert(!canPublish({ ...pr, head: { ...head, ref: 'main' } }, { ...run, head_branch: 'main' }, true, 1));
});

test('report rows group variations across platforms in a consistent order regardless of input order', () => {
  const files = ['windows-fabric', 'win32-paper', 'macos-paper', 'macos-fabric'].flatMap((lane) =>
    ['secondary', 'primary'].map((variation) => ({
      file: `packages/agentic/components/src/components/button/spec/visuals/${lane}/x64/light/1x/${variation}.png`,
      status: 'M',
    })),
  );
  const report = (files) =>
    visualComments({
      repository: 'owner/repo',
      before: 'a'.repeat(40),
      after: 'b'.repeat(40),
      files,
      summary: [],
      url: 'https://github.com/',
      notice: 'For review',
    });
  const [page] = report(files);
  assert.deepEqual(report(files.toReversed()), [page]);
  assert.deepEqual(
    [...page.matchAll(/^\| (primary|secondary) \| ([\w-]+) ·/gm)].map(([, variation, lane]) => `${variation}/${lane}`),
    [
      'primary/macos-fabric',
      'primary/macos-paper',
      'primary/windows-fabric',
      'primary/win32-paper',
      'secondary/macos-fabric',
      'secondary/macos-paper',
      'secondary/windows-fabric',
      'secondary/win32-paper',
    ],
  );
});

test('report pages keep expandable sections intact and pin both versions to the PR diff', () => {
  const before = 'a'.repeat(40),
    after = 'b'.repeat(40);
  const file = 'packages/agentic/components/src/components/button/spec/visuals/macos-fabric/arm64/light/2x/primary.png';
  const report = (files) =>
    visualComments({ repository: 'owner/repo', before, after, files, summary: [], url: 'https://github.com/', notice: 'For review' });
  const [changed] = report([
    { file, status: 'M' },
    { file: 'other/evil.png', status: 'A' },
  ]);
  assert(changed.includes('<summary>components/button</summary>'));
  assert(changed.includes(`/${before}/${file}`) && changed.includes(`/${after}/${file}`));
  assert(!changed.includes('evil'));
  const [removed] = report([{ file, status: 'D' }]);
  assert(removed.includes('Removed') && !removed.includes(`/${after}/`));
  const pages = report(
    Array.from({ length: 700 }, (_, i) =>
      ['macos-fabric', 'windows-fabric'].map((lane) => ({
        file: file.replace('primary', `sample-${i}`).replace('macos-fabric', lane),
        status: 'A',
      })),
    ).flat(),
  );
  assert(pages.length > 1);
  assert.equal(pages.join('').split('![button ').length - 1, 1400);
  for (const page of pages) {
    const variations = [...page.matchAll(/^\| (sample-\d+) \|/gm)].map(([, variation]) => variation);
    assert.equal(variations.length, new Set(variations).size * 2);
    assert(Buffer.byteLength(page) < 60000);
    assert(!page.includes(`/${before}/`));
    assert.equal(page.match(/<details>/g).length, page.match(/<\/details>/g).length);
  }
});
