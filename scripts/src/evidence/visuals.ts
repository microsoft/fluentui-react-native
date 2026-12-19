import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import path from 'node:path';

type Variation = { id: string; caption: string; requirements: string[]; motion?: boolean };
type Image = { lane: string; arch: string; theme: string; scale: number; path: string; sha256: string; width: number; height: number };

// The canonical JS validators live outside this TypeScript project and need no built packages.
const { validatePng } = await import(new URL('../../../.github/scripts/visual-review.mjs', import.meta.url).href);
const { validateInventory } = await import(new URL('../../../apps/storybook/scripts/visuals.mjs', import.meta.url).href);

export const lanes = ['macos-fabric', 'macos-paper', 'windows-fabric', 'win32-paper'];
export const digest = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');

export function readSource(root: string, relative: string) {
  assert(relative && !relative.includes('\\') && !relative.includes(':') && !path.isAbsolute(relative), 'Use repository-relative paths');
  const absolute = path.join(root, relative);
  const canonical = path.join(realpathSync(root), relative);
  assert(!relative.split('/').some((part) => !part || part === '.' || part === '..'), 'Invalid source path');
  const stat = lstatSync(absolute);
  assert(stat.isFile() && stat.size <= 8 * 1024 * 1024 && realpathSync(absolute) === canonical, 'Expected a local regular source file');
  return readFileSync(absolute);
}

export function familyRoot(family: string) {
  assert(/^(components|primitives)\/[a-z][a-z0-9-]{0,63}$/.test(family), 'Use an exact family, e.g. components/button');
  return `packages/agentic/components/src/${family}`;
}

// Only descend through the capture layout. Ignore unrelated files, never follow directory symlinks.
function* images(root: string, directory: string, depth = 0): Generator<string> {
  const absolute = path.join(root, directory);
  const stat = lstatSync(absolute, { throwIfNoEntry: false });
  if (!stat) return;
  assert(stat.isDirectory() && realpathSync(absolute) === path.join(realpathSync(root), directory), 'Invalid visual directory');
  for (const entry of readdirSync(absolute, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    const relative = `${directory}/${entry.name}`;
    if (depth < 4 && entry.isDirectory()) yield* images(root, relative, depth + 1);
    else if (entry.name.endsWith('.png')) yield relative;
  }
}

export type VisualFilter = { kind?: string; requirement?: string; endpoint?: string; renderer?: string };

export function visualEvidence(root: string, family: string, filter: VisualFilter = {}) {
  const dir = familyRoot(family);
  const primitive = family.startsWith('primitives/');
  const text = (file: string) => readSource(root, `${dir}/${file}`).toString('utf8').replaceAll('\r\n', '\n');
  const contract = text(primitive ? 'CONTRACT.md' : 'SPEC.md');
  const inventory: Variation[] = validateInventory(JSON.parse(text('spec/overview.json')), contract, primitive);
  const stories = text(`${family.split('/')[1]}.stories.tsx`);
  const variants = inventory.map(({ id, caption, requirements, motion = false }) => ({
    id,
    caption,
    requirements,
    motion,
    images: [] as Image[],
  }));
  const prefix = `${dir}/spec/visuals`;
  const paths = filter.kind && filter.kind !== 'visual' ? [] : images(root, prefix);
  for (const file of paths) {
    const parts = file.slice(prefix.length + 1).split('/');
    const [lane, arch, theme, factor, basename] = parts;
    assert(
      parts.length === 5 && lanes.includes(lane) && ['arm64', 'x64'].includes(arch) && theme === 'light',
      `Unexpected image layout: ${file}`,
    );
    const scale = Number(factor.slice(0, -1));
    assert(scale >= 1 && scale <= 4 && `${scale}x` === factor, `Unknown image scale: ${factor}`);
    const item = variants.find((v) => `${v.id}.png` === basename);
    if (!item) continue; // Removed variations can outlive their inventory; they are not evidence for another ID.
    const [endpoint, renderer] = lane.split('-');
    if (filter.endpoint && filter.endpoint !== endpoint) continue;
    if (filter.renderer && filter.renderer !== renderer) continue;
    if (filter.requirement && !item.requirements.includes(filter.requirement)) continue;
    const png = readSource(root, file);
    const sha256 = digest(png);
    validatePng(png, sha256);
    item.images.push({ lane, arch, theme, scale, path: file, sha256, width: png.readUInt32BE(16), height: png.readUInt32BE(20) });
  }
  return { contractSha256: digest(contract), sourceDigest: digest(contract + JSON.stringify(inventory) + stories), variants };
}
