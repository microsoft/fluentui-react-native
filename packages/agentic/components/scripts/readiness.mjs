import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
const review = (value) => text(value) && value.startsWith('https://');
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const keys = (value, allowed) => object(value) && Object.keys(value).every((key) => allowed.includes(key));

export function validate(record, name) {
  assert(keys(record, ['schemaVersion', 'component', 'shared', 'targets']) && record.schemaVersion === 1 && record.component === name);
  assert(keys(record.targets, Object.keys(targets)), 'Unknown or missing targets');
  const scopes = Object.entries(record.targets);
  if (record.shared !== undefined) scopes.push(['shared', record.shared]);
  for (const [id, scope] of scopes) {
    const isShared = id === 'shared';
    const extra = isShared ? [] : ['testedCommit', 'equivalence', 'approval'];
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

export function verdict(record, id) {
  const target = record.targets[id];
  const checks = { ...record.shared?.checks, ...target?.checks };
  let ceiling = -1;
  let missing = [];
  for (const [i, gates] of shared.entries()) {
    missing = [...gates, ...native[i]].filter((key) => !['passed', 'not-applicable'].includes(checks[key]?.outcome));
    if (missing.length) break;
    ceiling = i;
  }
  const approved = levels.indexOf(target?.approval?.level);
  const level =
    ceiling === -1
      ? missing.some((key) => checks[key]?.outcome === 'failed')
        ? 'Blocked'
        : 'Unassessed'
      : approved < 0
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

function details(title, scope) {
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
  if (scope.manualChecks?.length)
    lines.push('', '**Manual inspection still needed:**', '', ...scope.manualChecks.map((item) => `- ${item}`));
  if (scope.approval) lines.push('', `[Owner approval: ${scope.approval.level}](${scope.approval.review}).`);
  return lines;
}

function report(item, record) {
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
          const { level, ceiling, missing } = verdict(record, id);
          return [label, level, ceiling ?? 'Below Alpha', missing.join(', ') || 'None'];
        }),
      ),
    );
    if (record.shared) lines.push('', ...details('Shared evidence (not native qualification)', record.shared));
    for (const [id, label] of Object.entries(targets)) if (record.targets[id]) lines.push('', ...details(label, record.targets[id]));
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
      output(`${dir}/readiness.md`, report(item, record));
      return [`[${item.name}](${dir}/readiness.md)`, ...Object.keys(targets).map((id) => verdict(record, id).level)];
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
