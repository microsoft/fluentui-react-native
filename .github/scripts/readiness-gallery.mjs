import assert from 'node:assert/strict';
import path from 'node:path';

import { matchesRevision, visualLanes, visualSnapshot, visualStatus } from '../../packages/agentic/components/scripts/readiness.mjs';

const pilots = ['components/button', 'components/popover', 'primitives/layout-stable-text'];
const repository = 'microsoft/fluentui-react-native';
const targets = Object.entries(visualLanes);

function validateRequest(family, revision) {
  assert(pilots.includes(family), 'Expected one readiness pilot family');
  assert(typeof revision === 'string' && /^[0-9a-f]{40}$/.test(revision), 'Expected a full commit SHA');
}

function caption(value) {
  assert(typeof value === 'string' && value.trim() && value.length <= 100, 'Invalid caption');
  return value.replaceAll(/\s/gu, ' ').replaceAll(/[^a-zA-Z0-9 ]/gu, (mark) => `&#${mark.codePointAt(0)};`);
}

export function gallery(snapshot, revision, evidence) {
  const { family, inventory, files } = snapshot;
  validateRequest(family, revision);
  const prefix = `packages/agentic/components/src/${family}/`;
  const contract = family.startsWith('primitives/') ? 'CONTRACT.md' : 'SPEC.md';
  assert.equal(evidence.contractSha256, files.get(contract).sha256, 'Contract changed during collection');
  assert.equal(evidence.variants.length, inventory.length, 'Incomplete inventory');
  const variations = inventory.filter((item) => !item.motion).map((item) => item.id);
  const lines = [
    `<!-- furn-readiness-gallery:${family} -->`,
    `<details><summary>Design review: ${family} (light, ${variations.length} static variations)</summary>`,
    '',
    `### Readiness visual review: ${family}`,
    '',
    `[Contract](https://github.com/${repository}/blob/${revision}/${prefix}${contract}) · \`${revision}\``,
    '',
    'Static light samples, including unchanged images. Missing and motion samples are not baselines.',
    'Review only the pictured states; this is not color, alignment or shipping approval.',
  ];
  if (family === 'components/popover') lines.push('**Trigger only** in both samples; no open popup or placement evidence.');
  if (family === 'components/button')
    lines.push(
      'Check the wrapped label, icon spacing, and differences in disabled text and outlines on REX. Focus and pressed states need separate review.',
    );
  if (family === 'primitives/layout-stable-text')
    lines.push(
      'Check the macOS Fabric top strip and background before judging alignment. A still cannot verify stability across label changes.',
    );
  lines.push(
    '',
    '| Variation / requirements | macOS Fabric | macOS Paper | Windows Fabric | Win32 REX (Paper) |',
    '| --- | --- | --- | --- | --- |',
  );
  const seen = new Set();
  for (const [index, variant] of evidence.variants.entries()) {
    const { id, requirements, motion, images } = variant;
    const expected = inventory[index];
    assert.deepEqual(
      [id, variant.caption, requirements, !!motion],
      [expected.id, expected.caption, expected.requirements, !!expected.motion],
    );
    assert(/^[a-z][a-z0-9-]{0,63}$/.test(id) && requirements.every((ref) => /^(?:CONTRACT|[A-Z0-9]+-[0-9]{3})$/.test(ref)));
    const cells = [`\`${id}\` ${caption(variant.caption)}<br>${requirements.join(', ')}`];
    for (const [, lane] of targets) {
      const samples = [];
      if (!motion) {
        for (const image of images.filter((item) => item.lane === lane)) {
          const { arch, theme, scale } = image;
          assert(['arm64', 'x64'].includes(arch) && theme === 'light' && Number.isFinite(scale) && scale >= 1 && scale <= 4);
          const file = `spec/visuals/${lane}/${arch}/light/${scale}x/${id}.png`;
          assert.equal(image.path, prefix + file, 'Unexpected image path');
          assert(!seen.has(file) && files.has(file) && files.get(file).sha256 === image.sha256, 'Duplicate or mismatched image');
          seen.add(file);
          const url = `https://raw.githubusercontent.com/${repository}/${revision}/${prefix}${file}`;
          samples.push(`${arch} ${scale}x<br>![${id} ${lane}](${url})`);
        }
      }
      cells.push(motion ? 'Motion only' : samples.sort().join('<br>') || '**Missing**');
    }
    lines.push(`| ${cells.join(' | ')} |`);
  }
  lines.push(
    '',
    'Reply with **approved**, **approved with exceptions**, or **changes requested**. Identify the target(s), revision, pictured IDs and corresponding digest(s) below. List any exceptions. For a subset, request its own digest first.',
    '',
  );
  for (const [id] of targets) {
    assert(matchesRevision(snapshot, revision, id, variations), `Inventory or image mismatch at ${revision}: ${id}`);
    const target = { checks: {}, visualReview: { revision, variations, decision: 'pending' } };
    const { current, status } = visualStatus(snapshot, id, target);
    lines.push(`- ${id}: ${status} · \`${current}\``);
  }
  for (const file of files.keys()) {
    if (file.startsWith('spec/visuals/') && variations.includes(path.posix.basename(file, '.png')))
      assert(seen.has(file), 'Incomplete image inventory');
  }
  lines.push('', '</details>');
  const markdown = `${lines.join('\n')}\n`;
  assert(Buffer.byteLength(markdown) <= 60000, 'Gallery exceeds one PR comment');
  return markdown;
}

if (import.meta.main) {
  const [family, flag, revision] = process.argv.slice(2);
  assert(process.argv.length === 5 && flag === '--revision', 'Expected <family> --revision <full commit SHA>');
  validateRequest(family, revision);
  const { visualEvidence } = await import('../../scripts/src/evidence/visuals.ts');
  const root = path.resolve(import.meta.dirname, '../..');
  process.stdout.write(gallery(visualSnapshot(family), revision, visualEvidence(root, family)));
}
