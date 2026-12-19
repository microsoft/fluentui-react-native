import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { desktopEvidence, familyEvidence, fileEvidence } from './collect.ts';
import { packet, type EvidenceRow } from './packet.ts';
import { digest } from './visuals.ts';

const root = path.resolve(import.meta.dirname, '../../..');
const value = { type: 'string' } as const;
const list = { ...value, multiple: true as const, default: [] as string[] };
const options = {
  family: value,
  file: list,
  run: list,
  'story-family': value,
  'tested-commit': value,
  'ci-run': value,
  detail: value,
  limit: value,
  offset: value,
  compare: value,
  kind: value,
  outcome: value,
  endpoint: value,
  renderer: value,
  requirement: value,
  help: { type: 'boolean' as const },
};

function input(file: string) {
  const stat = lstatSync(file);
  assert(stat.isFile() && stat.size <= 32 * 1024 * 1024, 'Use a regular JSON file up to 32 MiB');
  const bytes = readFileSync(file);
  return { sha256: digest(bytes), data: JSON.parse(bytes.toString('utf8')) };
}

const parse = () => parseArgs({ options }).values;

function collect(args: ReturnType<typeof parse>) {
  const { family, file, run, 'story-family': storyFamily, 'tested-commit': testedCommit, 'ci-run': ciRun, ...query } = args;
  assert(family || file.length || run.length, 'Supply --family, --file or --run (see --help)');
  assert(!family || !run.length || storyFamily, 'Pass the observed --story-family when combining contract and run evidence');
  assert(run.length || !(storyFamily || testedCommit || ciRun), 'Run metadata requires --run');
  assert(!testedCommit || /^[a-f0-9]{40}$/.test(testedCommit), 'Use the full tested commit SHA');
  assert(
    !ciRun || /^https:\/\/github\.com\/microsoft\/fluentui-react-native\/actions\/runs\/\d+$/.test(ciRun),
    'Expected a repository Actions run URL',
  );
  const git = (...parts: string[]) => execFileSync('git', ['--no-optional-locks', ...parts], { cwd: root, encoding: 'utf8' }).trim();
  const runs: (ReturnType<typeof desktopEvidence>['run'] & { sha256: string })[] = [];
  const provenance: Record<string, unknown> = { checkout: git('rev-parse', 'HEAD'), dirty: Boolean(git('status', '--porcelain')), runs };
  const records: EvidenceRow[] = [];
  if (family) {
    const { inventory, rows } = familyEvidence(root, family);
    provenance.inventory = inventory;
    records.push(...rows);
  }
  for (const f of new Set(file)) {
    if (!records.some((r) => r.kind === 'file' && r.id === f)) records.push(fileEvidence(root, f));
  }
  if (ciRun || testedCommit) provenance.suppliedRunContext = { ciRun, testedCommit };
  for (const f of run) {
    const { sha256, data } = input(f);
    const { run: info, rows } = desktopEvidence(data, storyFamily);
    const existing = runs.find((r) => r.id === info.id);
    if (existing) {
      assert(existing.sha256 === sha256, 'Conflicting files for the same run ID');
      continue;
    }
    runs.push({ ...info, sha256 });
    records.push(...rows);
  }
  const { detail, limit = '50', offset = '0', compare, ...filters } = query;
  const scope = { ...filters, family, storyFamily, files: file.length ? [...new Set(file)].sort() : undefined };
  return packet(
    { scope, provenance, records },
    { detail, limit: Number(limit), offset: Number(offset), previous: compare && input(compare).data },
  );
}

try {
  const values = parse();
  if (values.help) {
    console.log(`yarn evidence [--family components/button] [--file repo/path ...]
  [--run run.json ... --story-family components-button --tested-commit SHA --ci-run URL]
  [--kind file|requirement|inventory|visual|test|render] [--outcome STATUS]
  [--endpoint macos|windows|win32] [--renderer fabric|paper] [--requirement ID]
  [--detail summary|standard|detailed|raw] [--limit N] [--offset N] [--compare previous.json]
See references/agents/repository/evidence.md. Reads local files; sends JSON to stdout only.`);
  } else {
    console.log(JSON.stringify(collect(values)));
  }
} catch (error) {
  console.error(
    'Evidence collection failed:',
    error instanceof SyntaxError ? 'Malformed JSON input' : error instanceof Error ? error.message : 'Unknown error',
  );
  process.exitCode = 1;
}
