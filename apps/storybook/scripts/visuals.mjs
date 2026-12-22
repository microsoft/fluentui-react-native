import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { sameVisual } from './visual-comparison.mjs';

const root = path.resolve(import.meta.dirname, '../../..');
const source = 'packages/agentic/components/src';
const output = path.resolve(import.meta.dirname, '../artifacts/visual');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).trim();
const write = (file, value) => fs.writeFileSync(path.join(output, file), JSON.stringify(value, null, 2) + '\n');
const slug = /^[a-z][a-z0-9-]{0,63}$/;

export function validateInventory(items, contract, primitive) {
  assert(Array.isArray(items) && items.length && items.length <= 64, 'Expected 1–64 variations');
  const ids = new Set();
  for (const item of items) {
    assert(item && Object.keys(item).every((key) => ['id', 'caption', 'requirements', 'story', 'width', 'motion'].includes(key)));
    assert(item.motion === undefined || item.motion === true);
    assert(item.width === undefined || (Number.isInteger(item.width) && item.width > 16 && item.width <= 1024));
    assert(typeof item.id === 'string' && slug.test(item.id) && !ids.has(item.id), `Invalid or duplicate variation: ${item.id}`);
    ids.add(item.id);
    assert(typeof item.caption === 'string' && item.caption.trim() && item.caption.length <= 100);
    assert(item.story === undefined || /^Overview[A-Za-z0-9]{1,48}$/.test(item.story));
    assert(Array.isArray(item.requirements) && item.requirements.length);
    for (const ref of item.requirements) {
      assert(
        typeof ref === 'string' && (primitive ? ref === 'CONTRACT' : /^[A-Z0-9]+-[0-9]{3}$/.test(ref) && contract.includes(ref)),
        `Unknown requirement: ${ref}`,
      );
    }
  }
  return items;
}

function inventory() {
  const families = new Map();
  for (const kind of ['components', 'primitives']) {
    const base = path.join(root, source, kind);
    for (const name of fs.readdirSync(base)) {
      const primitive = kind === 'primitives';
      const spec = path.join(base, name, primitive ? 'CONTRACT.md' : 'SPEC.md');
      if (!fs.existsSync(spec)) continue;
      const contract = fs.readFileSync(spec, 'utf8');
      if (/^status: contract-draft$/m.test(contract)) continue;
      const file = path.join(base, name, `${name}.stories.tsx`);
      assert(fs.existsSync(file), `Missing story for ${name}`);
      const sidecar = path.join(base, name, 'spec/overview.json');
      const items = validateInventory(read(sidecar), contract, primitive);
      const stories = fs.readFileSync(file, 'utf8');
      assert(stories.includes('export const Overview:') && stories.includes('./spec/overview.json'), `Missing Overview in ${file}`);
      families.set(`${kind}/${name}`, { name, items, sourceDigest: digest(contract + JSON.stringify(items) + stories) });
    }
  }
  return families;
}

// Resolve relative imports before installing dependencies on a native runner.
export function affected(files, families, imports) {
  const selected = new Set();
  const all = [...families.keys()];
  for (const file of files) {
    if (file.includes('/spec/visuals/') || file.endsWith('/spec/readiness.md') || file.endsWith('/spec/readiness.json')) continue;
    const family =
      file.startsWith(`${source}/`) &&
      file
        .slice(source.length + 1)
        .split('/')
        .slice(0, 2)
        .join('/');
    if (families.has(family)) selected.add(family);
    else if (!file.endsWith('.md') && !file.startsWith('.changeset/')) return all;
  }
  for (const dependency of selected) {
    for (const [family, deps] of imports) if (deps.has(dependency)) selected.add(family);
  }
  return [...selected].sort();
}

function selection(families, base, head) {
  if (process.env.VISUAL_FAMILIES) {
    const selected = JSON.parse(process.env.VISUAL_FAMILIES);
    assert(Array.isArray(selected) && selected.every((name) => families.has(name)));
    return selected;
  }
  if (!base) return [...families.keys()];
  assert(/^[0-9a-f]{40}$/.test(base) && /^[0-9a-f]{40}$/.test(head));
  const files = git('diff', '--no-renames', '--name-only', '-z', `${base}...${head}`, '--').split('\0').filter(Boolean);
  if (
    git('log', '-1', '--format=%s', head) === 'Update component screenshots' &&
    git('diff', '--name-only', '-z', `${head}^`, head, '--')
      .split('\0')
      .filter(Boolean)
      .every((file) => file.includes('/spec/visuals/'))
  )
    return [];
  const imports = new Map();
  for (const family of families.keys()) {
    const deps = new Set();
    const dir = path.join(root, source, family);
    for (const file of fs.readdirSync(dir)) {
      if (!/\.tsx?$/.test(file)) continue;
      for (const [, specifier] of fs.readFileSync(path.join(dir, file), 'utf8').matchAll(/from\s+['"](\.[^'"\n]+)['"]/g)) {
        deps.add(path.posix.normalize(`${family}/${specifier}`).split('/').slice(0, 2).join('/'));
      }
    }
    imports.set(family, deps);
  }
  return affected(files, families, imports);
}

export function plan(families, selected, manifest) {
  const targets = [],
    excluded = [];
  for (const family of selected) {
    const { name, items, sourceDigest } = families.get(family);
    const entries = manifest.entries.filter(
      (e) => e.packageName === '@fluentui-react-native/components' && e.sourcePath === `src/${family}/${name}.stories.tsx`,
    );
    for (const { id, requirements, story = 'Overview', motion } of items) {
      const cell = { family, id, requirements, sourceDigest, testID: `visual-${name}-${id}`, motion };
      if (!entries.length) {
        excluded.push({ ...cell, status: 'excluded' });
        continue;
      }
      const matches = entries.filter((e) => e.name.replaceAll(' ', '') === story);
      assert.equal(matches.length, 1, `Missing or ambiguous ${family}/${story}`);
      targets.push({ ...cell, story: matches[0].id });
    }
  }
  return { targets, excluded };
}

// Reference a live pack directly, never another receipt's chain of references.
function previousPack(lane) {
  const { GITHUB_REPOSITORY, GITHUB_HEAD_REF, GITHUB_RUN_ID, PR_NUMBER, GH_TOKEN, RUNNER_TEMP } = process.env;
  if (!GH_TOKEN || !PR_NUMBER || !GITHUB_HEAD_REF) return;
  try {
    const name = `visual-${lane}-1`;
    const args = ['api', `repos/${GITHUB_REPOSITORY}/actions/artifacts?name=${name}&per_page=20`];
    const { artifacts } = JSON.parse(execFileSync('gh', args, { encoding: 'utf8' }));
    const prior = artifacts.find(
      (a) =>
        !a.expired &&
        Date.parse(a.expires_at) > Date.now() + 7 * 86400000 &&
        a.workflow_run.head_branch === GITHUB_HEAD_REF &&
        String(a.workflow_run.id) !== GITHUB_RUN_ID,
    );
    if (!prior) return;
    const dir = fs.mkdtempSync(path.join(RUNNER_TEMP, 'previous-'));
    const run = String(prior.workflow_run.id);
    execFileSync('gh', ['run', 'download', run, '--name', name, '--dir', dir]);
    if (read(path.join(dir, 'receipt.json')).pr === Number(PR_NUMBER)) return { run, dir };
  } catch {
    console.log('Previous visual pack unavailable; including all changed PNGs.');
  }
}

async function pack(runId) {
  const { default: sharp } = await import('sharp');
  const decode = (bytes) =>
    sharp(bytes, { limitInputPixels: 4096 * 4096 })
      .toColourspace('srgb')
      .ensureAlpha();
  const pixels = (bytes) => decode(bytes).raw().toBuffer({ resolveWithObject: true });
  const { targets, excluded } = read(path.join(output, 'selection.json'));
  const reports = path.join(output, '../desktop');
  const runs = fs
    .readdirSync(reports)
    .map((id) => path.join(reports, id))
    .filter((dir) => (!runId || path.basename(dir) === runId) && fs.existsSync(path.join(dir, 'capture.json')));
  assert.equal(runs.length, 1, 'Pack exactly one fresh capture run');
  const dir = runs[0];
  const run = read(path.join(dir, 'run.json'));
  const { rows, ...meta } = read(path.join(dir, 'capture.json'));
  assert(run.terminal && run.runId === meta.runId && rows.length === targets.length);
  const results = [];
  const prior = previousPack(`${meta.platform}-${meta.renderer}`);
  for (const [i, row] of rows.entries()) {
    const target = targets[i];
    assert(row.testID === target.testID && row.id === target.id && row.story === target.story);
    const result = { ...target, status: row.status };
    if (row.status === 'clipped' || row.status === 'unstable') {
      const { frame, rect, width, height, scaleFactor } = row;
      Object.assign(result, { frame, rect, width, height, scaleFactor });
    }
    if (row.status === 'captured') {
      assert(/^[a-f0-9]{64}$/.test(row.sha256) && row.path === `tests/visual/${row.sha256}.png`);
      const raw = fs.readFileSync(path.join(dir, row.path));
      assert.equal(digest(raw), row.sha256);
      const png = await decode(raw).png({ compressionLevel: 9 }).toBuffer();
      const sha = digest(png);
      const lane = `${meta.platform}-${meta.renderer}/${meta.arch}/light/${row.scaleFactor}x`;
      const file = `${source}/${target.family}/spec/visuals/${lane}/${row.id}.png`;
      const baseline = path.join(root, file);
      const before = fs.existsSync(baseline) ? fs.readFileSync(baseline) : null;
      const previous = before && digest(before);
      let change = previous === sha ? 'unchanged' : previous ? 'changed' : 'added';
      if (change === 'changed' && !target.motion && sameVisual(await pixels(before), await pixels(png))) change = 'unchanged';
      if (change !== 'unchanged') {
        const previousFile = prior && path.join(prior.dir, `${sha}.png`);
        if (previousFile && fs.existsSync(previousFile) && digest(fs.readFileSync(previousFile)) === sha) result.fromRun = prior.run;
        else fs.writeFileSync(path.join(output, `${sha}.png`), png);
      }
      Object.assign(result, {
        file,
        sha,
        previous,
        change,
        scale: row.scaleFactor,
        width: row.width,
        height: row.height,
        rect: row.rect,
        capturedAt: row.capturedAt,
      });
    }
    results.push(result);
  }
  write('receipt.json', {
    ...meta,
    commit: git('rev-parse', 'HEAD'),
    base: process.env.BASE_SHA,
    head: process.env.HEAD_SHA,
    pr: Number(process.env.PR_NUMBER),
    attempt: Number(process.env.GITHUB_RUN_ATTEMPT),
    status: run.status,
    rows: [...results, ...excluded],
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, platform] = process.argv.slice(2);
  const { BASE_SHA, HEAD_SHA, GITHUB_OUTPUT } = process.env;
  const emit = (key, value) => (GITHUB_OUTPUT ? fs.appendFileSync(GITHUB_OUTPUT, `${key}=${value}\n`) : console.log(key, value));
  if (command === 'pack') await pack(platform);
  else {
    const families = inventory();
    const selected = selection(families, BASE_SHA, HEAD_SHA);
    if (command === 'plan') {
      assert(['macos', 'windows', 'win32'].includes(platform));
      const manifest = read(path.resolve(import.meta.dirname, `../storybook-desktop.generated/story-manifest.${platform}.json`));
      const batch = plan(families, selected, manifest);
      fs.mkdirSync(output, { recursive: true });
      write('selection.json', batch);
      write(
        'plan.json',
        batch.targets.map(({ story, id, testID }) => ({ story, id, testID })),
      );
      emit('count', batch.targets.length);
      console.log(`${batch.targets.length} selected, ${batch.excluded.length} excluded`);
    } else if (command === 'select' || command === 'check') {
      emit('count', selected.length);
      emit('families', JSON.stringify(selected));
      console.log(selected.join(', '));
    } else throw new Error('Expected select, check, plan <endpoint>, or pack');
  }
}
