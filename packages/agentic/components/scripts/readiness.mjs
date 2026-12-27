import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, globSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const targets = {
  'macos-fabric': 'macOS Fabric',
  'macos-paper': 'macOS Paper',
  'windows-fabric': 'Windows Fabric',
  'win32-rex': 'Win32 REX',
  'office-win32': 'Office Win32',
};
export const visualLanes = {
  'macos-fabric': 'macos-fabric',
  'macos-paper': 'macos-paper',
  'windows-fabric': 'windows-fabric',
  'win32-rex': 'win32-paper',
};
const levels = ['Alpha', 'Beta', 'Release'];
const shared = [['implementation', 'build', 'runtime'], ['fidelity', 'types', 'coverage'], ['api']];
const native = [['primaryUse'], ['semantics', 'inputFocus', 'color', 'alignment'], ['shipping', 'regression', 'actions', 'manual']];
const outcomes = [
  'passed',
  'failed',
  'not-run',
  'incomplete',
  'excluded',
  'skipped',
  'unsupported',
  'quarantined',
  'stale',
  'not-applicable',
];
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const sha = (value) => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const review = (value) => {
  if (!text(value) || !/^https:\/\/[^/]/.test(value) || /[\s()<>"\\]/.test(value) || !URL.canParse(value)) return false;
  const url = new URL(value);
  return !url.username && !url.password && url.pathname !== '/';
};
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const keys = (value, allowed) => object(value) && Object.keys(value).every((key) => allowed.includes(key));
const variation = (id) => text(id) && /^[a-z][a-z0-9-]{0,63}$/.test(id);

function validateVisual(id, value) {
  assert(
    Object.hasOwn(visualLanes, id) && keys(value, ['revision', 'decision', 'variations', 'digest', 'review', 'exceptions']),
    `Invalid ${id} visual review`,
  );
  const { revision, decision, variations, digest, exceptions } = value;
  assert(
    sha(revision) && ['pending', 'approved', 'changes-requested', 'approved-with-exceptions'].includes(decision),
    'Invalid decision or revision',
  );
  assert(
    Array.isArray(variations) &&
      variations.length &&
      variations.length <= 64 &&
      variations.every(variation) &&
      new Set(variations).size === variations.length,
    'Expected unique visual variation IDs',
  );
  if (decision !== 'pending' || digest !== undefined) assert(text(digest) && /^[a-f0-9]{64}$/.test(digest), 'Invalid visual digest');
  if (decision !== 'pending' || value.review !== undefined) assert(review(value.review), 'Missing visual review permalink');
  if (decision === 'approved-with-exceptions')
    assert(Array.isArray(exceptions) && exceptions.length && exceptions.every(text), 'Describe visual exceptions');
  else assert(exceptions === undefined, 'Only approved-with-exceptions can list exceptions');
}

export function validate(record, name) {
  assert(keys(record, ['schemaVersion', 'component', 'shared', 'targets']) && record.schemaVersion === 1 && record.component === name);
  assert(keys(record.targets, Object.keys(targets)), 'Unknown or missing targets');
  const scopes = Object.entries(record.targets);
  if (record.shared !== undefined) scopes.push(['shared', record.shared]);
  for (const [id, scope] of scopes) {
    const isShared = id === 'shared';
    const extra = isShared ? [] : ['testedCommit', 'equivalence', 'approval', 'visualReview'];
    assert(keys(scope, ['checkedCommit', 'checkedAt', 'context', 'checks', 'manualChecks', ...extra]), `Invalid ${id} fields`);
    assert(sha(scope.checkedCommit) && /^\d{4}-\d{2}-\d{2}$/.test(scope.checkedAt) && text(scope.context), `Missing provenance for ${id}`);
    assert(keys(scope.checks, (isShared ? shared : native).flat()), `Invalid gates for ${id}`);
    if (scope.manualChecks !== undefined)
      assert(Array.isArray(scope.manualChecks) && scope.manualChecks.every(text), 'Invalid manual checks');
    if (scope.testedCommit !== undefined) {
      assert(sha(scope.testedCommit), 'Invalid tested commit');
      if (scope.testedCommit !== scope.checkedCommit) assert(text(scope.equivalence), 'Explain equivalence to the tested commit');
    }
    if (scope.approval !== undefined)
      assert(levels.includes(scope.approval.level) && review(scope.approval.review), 'Invalid owner approval');
    if (scope.visualReview !== undefined) {
      validateVisual(id, scope.visualReview);
      if (scope.visualReview.review)
        assert(
          scope.visualReview.review !== scope.approval?.review && scope.visualReview.review !== scope.checks.manual?.review,
          'Visual review is not a manual or owner attestation',
        );
    }
    for (const [gate, check] of Object.entries(scope.checks)) {
      assert(
        keys(check, ['outcome', 'evidence', 'review']) && outcomes.includes(check.outcome) && text(check.evidence),
        `Invalid ${id}.${gate}`,
      );
      if (!isShared && check.outcome === 'passed') assert(sha(scope.testedCommit), `Missing tested commit for ${id}.${gate}`);
      if (check.outcome === 'not-applicable')
        assert([...native[1], 'actions'].includes(gate) && review(check.review), `Cannot exempt ${id}.${gate} without a contract review`);
      if (gate === 'manual' && check.outcome === 'passed') assert(review(check.review), 'Missing manual attestation');
    }
  }
}

const hash = (data) => createHash('sha256').update(data).digest('hex');
const baseline =
  /^spec\/visuals\/(macos-fabric|macos-paper|windows-fabric|win32-paper)\/(arm64|x64)\/light\/([1-4](?:\.[0-9]+)?)x\/([a-z][a-z0-9-]{0,63})\.png$/;
const sourceFile = (file) =>
  /^(?:SPEC|CONTRACT)\.md$/.test(file) ||
  (/^[^/]+\.tsx?$/.test(file) && !file.includes('.test.')) ||
  (/^spec\/[^/]+\.(?:md|json)$/.test(file) && !file.startsWith('spec/readiness.'));

// Read only this family's inputs. Reports, test outcomes and other lanes are not part of a target's signoff.
export function visualSnapshot(family) {
  assert(/^(components|primitives)\/[a-z][a-z0-9-]{0,63}$/.test(family), 'Invalid visual family');
  const directory = path.join(root, 'src', family);
  const files = new Map();
  for (const name of globSync(['*', 'spec/*', 'spec/visuals/*/*/light/*/*.png'], { cwd: directory })) {
    const file = name.split(path.sep).join('/');
    const image = baseline.exec(file);
    if (!image && !sourceFile(file)) continue;
    const filename = path.join(directory, file);
    const stat = lstatSync(filename);
    assert(stat.isFile() && stat.size <= 8 * 1024 * 1024, `Invalid evidence file: ${file}`);
    const bytes = readFileSync(filename);
    if (image) assert(bytes.toString('hex', 0, 8) === '89504e470d0a1a0a', `Invalid PNG: ${file}`);
    const blob = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
    files.set(file, { sha256: hash(bytes), blob });
  }
  const inventory = JSON.parse(readFileSync(path.join(directory, 'spec/overview.json'), 'utf8'));
  assert(Array.isArray(inventory) && inventory.length && inventory.length <= 64, 'Invalid visual inventory');
  const ids = inventory.map(({ id }) => id);
  assert(ids.every(variation) && new Set(ids).size === ids.length, 'Invalid visual inventory IDs');
  const revisions = new Map();
  function committed(revision) {
    assert(sha(revision), 'Expected full commit SHA');
    if (!revisions.has(revision)) {
      const git = (...args) => execFileSync('git', args, { cwd: directory, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      assert.equal(git('cat-file', '-t', revision).trim(), 'commit', 'Expected a commit object');
      const entries = new Map();
      for (const line of git('ls-tree', '-rz', revision, '--', '.').split('\0')) {
        if (!line) continue;
        const [meta, file] = line.split('\t');
        entries.set(file, meta.startsWith('100644 blob ') ? meta.split(' ')[2] : null);
      }
      revisions.set(revision, entries);
    }
    return revisions.get(revision);
  }
  return { family, inventory, files, committed };
}

function inScope(file, lane, ids) {
  const image = baseline.exec(file);
  return sourceFile(file) || (image && image[1] === lane && ids.includes(image[4]));
}

export function matchesRevision(snapshot, revision, id, ids) {
  const tree = snapshot.committed(revision);
  for (const file of new Set([...tree.keys(), ...snapshot.files.keys()])) {
    if (!inScope(file, visualLanes[id], ids)) continue;
    if (!tree.has(file) || tree.get(file) !== snapshot.files.get(file)?.blob) return false;
  }
  return true;
}

export function visualStatus(snapshot, id, target) {
  const { revision, variations, decision, digest } = target.visualReview;
  if (!snapshot) return { status: 'unverified', complete: false };
  const { family, inventory, files } = snapshot;
  const expected = inventory.filter((item) => !item.motion).map((item) => item.id);
  const ids = expected.filter((key) => variations.includes(key));
  const paths = [...files.keys()].filter((file) => inScope(file, visualLanes[id], ids)).sort();
  const images = paths.filter((file) => baseline.test(file));
  const groups = new Set(images.map((file) => path.posix.dirname(file)));
  const missing = ids.filter((key) => !groups.size || [...groups].some((dir) => !files.has(`${dir}/${key}.png`)));
  const current = hash(JSON.stringify([family, id, revision, ids, paths.map((file) => [file, files.get(file).sha256])]));
  const issues = [];
  if (!ids.length || variations.length !== ids.length) issues.push('unknown or motion IDs');
  if (missing.length) issues.push(`missing images: ${missing.join(', ')}`);
  if (ids.length < expected.length) issues.push('partial inventory');
  if (decision !== 'pending' && (!digest || !review(target.visualReview.review))) issues.push('missing attestation');
  if (digest && digest !== current) issues.push('stale digest');
  if (decision !== 'pending') {
    try {
      if (!matchesRevision(snapshot, revision, id, ids)) issues.push('stale revision');
    } catch {
      issues.push('revision unavailable');
    }
    if (decision === 'approved-with-exceptions') issues.push('partial approval with exceptions');
  }
  if (decision === 'approved' && ['color', 'alignment', 'manual'].some((gate) => target.checks[gate]?.outcome === 'failed'))
    issues.push('conflicting failed check');
  const complete = decision === 'approved' && issues.length === 0;
  const status = issues.length ? `${decision === 'pending' ? 'pending; ' : ''}${issues.join('; ')} — not cleared` : decision;
  return { current, complete, status, directory: `packages/agentic/components/src/${family}/spec/visuals/${visualLanes[id]}` };
}

export function verdict(record, id, snapshot) {
  const target = record.targets[id];
  const checks = { ...record.shared?.checks, ...target?.checks };
  const visualGap = target?.visualReview && !visualStatus(snapshot, id, target).complete;
  let ceiling = -1;
  let missing = [];
  for (const [i, gates] of shared.entries()) {
    missing = [...gates, ...native[i]].filter((key) => !['passed', 'not-applicable'].includes(checks[key]?.outcome));
    if (i === 1 && visualGap) missing.push('visualReview');
    if (missing.length) break;
    ceiling = i;
  }
  const approved = levels.indexOf(target?.approval?.level);
  const level =
    ceiling === -1
      ? missing.some((key) => checks[key]?.outcome === 'failed')
        ? 'Blocked'
        : 'Unassessed'
      : approved < 0 || (target?.visualReview && approved > ceiling)
        ? `${levels[ceiling]} candidate`
        : levels[Math.min(ceiling, approved)];
  return { level, ceiling: levels[ceiling], missing };
}

function inventory(kind) {
  const primitive = kind === 'primitives';
  const source = read(primitive ? 'src/primitives/index.ts' : 'src/index.ts');
  const items = [];
  for (const [, bindings, specifier] of source.matchAll(/export\s+\{([^{}]+)\}\s+from\s+'([^']+)';/g)) {
    const parts = specifier.split('/');
    if (!primitive && parts[1] !== 'components') continue;
    const names = bindings.split(',').map((binding) =>
      binding
        .trim()
        .split(/\s+as\s+/)
        .at(-1),
    );
    for (const name of names.filter((name) => /^[A-Z][A-Za-z0-9]*$/.test(name))) {
      const directory = `src/${kind}/${parts.at(-2)}`;
      const contract = primitive ? 'CONTRACT.md' : 'SPEC.md';
      assert(existsSync(path.join(root, directory, contract)), `Missing contract for export ${name}`);
      items.push({ name, directory, contract });
    }
  }
  assert(items.length && new Set(items.map((item) => item.directory)).size === items.length, `Invalid ${kind} inventory`);
  return items.sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

function table(head, rows) {
  const widths = head.map((h, i) => Math.max(3, h.length, ...rows.map((row) => row[i].length)));
  return [head, widths.map((width) => '-'.repeat(width)), ...rows]
    .map((row) => `| ${row.map((cell, i) => cell.padEnd(widths[i])).join(' | ')} |`)
    .join('\n');
}

const commitLink = (hash) => `[${hash.slice(0, 9)}](https://github.com/microsoft/fluentui-react-native/commit/${hash})`;

function details(title, scope, visual) {
  // A same-revision local run has one identity, which may not exist on GitHub.
  const sameRevision = scope.testedCommit === scope.checkedCommit;
  const revision = scope.testedCommit && !sameRevision ? commitLink(scope.checkedCommit) : `\`${scope.checkedCommit}\``;
  const lines = [
    `## ${title}`,
    '',
    `${sameRevision ? 'Checked and tested' : 'Checked'} ${scope.checkedAt} at ${revision}. ${scope.context}`,
  ];
  if (scope.testedCommit && !sameRevision)
    lines.push('', `Native evidence: ${commitLink(scope.testedCommit)}.${scope.equivalence ? ` ${scope.equivalence}` : ''}`);
  lines.push('');
  for (const [gate, check] of Object.entries(scope.checks)) {
    lines.push(`- **${gate} (${check.outcome}):** ${check.evidence}${check.review ? ` [Attestation](${check.review}).` : ''}`);
  }
  if (visual) {
    const { decision, revision, variations, digest, review, exceptions } = scope.visualReview;
    lines.push(
      '',
      `**Static light review: ${visual.status}.** ${commitLink(revision)} · ${variations.map((id) => `\`${id}\``).join(', ')}.`,
      '',
      `Current scope SHA-256: \`${visual.current ?? 'unavailable'}\`. This does not qualify color, alignment or shipping.`,
    );
    if (visual.directory)
      lines.push(
        '',
        `[Browse the pinned target images](https://github.com/microsoft/fluentui-react-native/tree/${revision}/${visual.directory}).`,
      );
    if (review) lines.push('', `[Recorded decision: ${decision}](${review}).`);
    if (digest && digest !== visual.current) lines.push('', `Recorded scope SHA-256: \`${digest}\`.`);
    if (exceptions) lines.push('', ...exceptions.map((item) => `- Exception: ${item}`));
  }
  if (scope.manualChecks?.length)
    lines.push('', '**Manual inspection still needed:**', '', ...scope.manualChecks.map((item) => `- ${item}`));
  if (scope.approval) {
    const inactive = visual && !visual.complete && scope.approval.level !== 'Alpha';
    lines.push('', `[Owner approval${inactive ? ' (inactive)' : ''}: ${scope.approval.level}](${scope.approval.review}).`);
  }
  return lines;
}

export function report(item, record, snapshot) {
  const lines = [
    `# ${item.name} ship readiness`,
    '',
    `[Contract](../${item.contract}) | [Policy](../../../../references/readiness.md) | [Assessment input](readiness.json)`,
    '',
  ];
  if (!record.shared && !Object.keys(record.targets).length) {
    lines.push('**Unassessed on all targets.** No assessment has been recorded.');
  } else {
    lines.push(
      table(
        ['Target', 'Status', 'Evidence ceiling', 'Missing gates above ceiling'],
        Object.entries(targets).map(([id, label]) => {
          const { level, ceiling, missing } = verdict(record, id, snapshot);
          return [label, level, ceiling ?? 'Below Alpha', missing.join(', ') || 'None'];
        }),
      ),
    );
    if (record.shared) lines.push('', ...details('Shared evidence (not native qualification)', record.shared));
    for (const [id, label] of Object.entries(targets)) {
      const target = record.targets[id];
      if (target) lines.push('', ...details(label, target, target.visualReview && visualStatus(snapshot, id, target)));
    }
  }
  return `${lines.join('\n')}\n`;
}

function generate(write) {
  function output(file, content) {
    if (existsSync(path.join(root, file)) && read(file) === content) return;
    assert(write, `${file} missing or stale; run yarn readiness:update`);
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), content);
  }
  const tables = [];
  for (const kind of ['components', 'primitives']) {
    const rows = inventory(kind).map((item) => {
      const dir = `${item.directory}/spec`;
      const input = `${dir}/readiness.json`;
      if (!existsSync(path.join(root, input)))
        output(input, `${JSON.stringify({ schemaVersion: 1, component: item.name, targets: {} }, null, 2)}\n`);
      const record = JSON.parse(read(input));
      try {
        validate(record, item.name);
      } catch (error) {
        throw new Error(`Invalid ${input}: ${error.message}`, { cause: error });
      }
      const snapshot = Object.values(record.targets).some((target) => target.visualReview)
        ? visualSnapshot(item.directory.slice(4))
        : undefined;
      output(`${dir}/readiness.md`, report(item, record, snapshot));
      return [`[${item.name}](${dir}/readiness.md)`, ...Object.keys(targets).map((id) => verdict(record, id, snapshot).level)];
    });
    tables.push(table([kind === 'components' ? 'Component' : 'Public primitive', ...Object.values(targets)], rows));
  }
  const readme = read('README.md');
  const start = '<!-- readiness:start -->';
  const end = '<!-- readiness:end -->';
  const [before, region, ...more] = readme.split(start);
  const pieces = region?.split(end);
  assert(!more.length && pieces?.length === 2, 'Expected one bounded readiness matrix');
  output('README.md', `${before}${start}\n\n${tables.join('\n\n')}\n\n${end}${pieces[1]}`);
}

if (import.meta.main) {
  assert(['--check', '--write'].includes(process.argv[2]) && process.argv.length === 3, 'Expected --check or --write');
  generate(process.argv[2] === '--write');
}
