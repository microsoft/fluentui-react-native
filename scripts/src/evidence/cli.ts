import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { collectRuns, familyEvidence, fileEvidence, jobIndex, readJson } from './collect.ts';
import { packet } from './packet.ts';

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
  'job-index': value,
  concurrency: value,
  metadata: value,
  detail: value,
  limit: value,
  offset: value,
  compare: value,
  kind: value,
  outcome: value,
  endpoint: value,
  renderer: value,
  lane: value,
  case: value,
  requirement: value,
  help: { type: 'boolean' as const },
};

const parse = () => parseArgs({ options }).values;

async function collect(args: ReturnType<typeof parse>) {
  const {
    family,
    file,
    run,
    'story-family': storyFamily,
    'tested-commit': testedCommit,
    'ci-run': ciRun,
    'job-index': index,
    concurrency = '4',
    metadata,
    detail,
    limit = '50',
    offset = '0',
    compare,
    ...filters
  } = args;
  assert(family || file.length || run.length, 'Supply --family, --file or --run (see --help)');
  assert(!family || !run.length || storyFamily, 'Pass the observed --story-family when combining contract and run evidence');
  assert(run.length || !(storyFamily || testedCommit || ciRun || index || filters.lane || filters.case), 'Run metadata requires --run');
  if (filters.lane !== undefined) assert(['accessible', 'physical', 'compatibility'].includes(filters.lane), 'Invalid input lane');
  if (filters.case !== undefined) assert(filters.case.trim(), 'Expected an exact test case');
  assert(!testedCommit || /^[a-f0-9]{40}$/.test(testedCommit), 'Use the full tested commit SHA');
  assert(
    !ciRun || /^https:\/\/github\.com\/microsoft\/fluentui-react-native\/actions\/runs\/\d+$/.test(ciRun),
    'Expected a repository Actions run URL',
  );
  const git = (...parts: string[]) => execFileSync('git', ['--no-optional-locks', ...parts], { cwd: root, encoding: 'utf8' }).trim();
  const jobs = index ? jobIndex((await readJson(index)).data) : undefined;
  const { runs, records } = await collectRuns(run, storyFamily, jobs, Number(concurrency));
  const provenance: Record<string, unknown> & { runs: typeof runs } = { runs };
  if (detail !== 'agent' || metadata === 'full' || family || file.length) {
    provenance.checkout = git('rev-parse', 'HEAD');
    provenance.dirty = Boolean(git('status', '--porcelain'));
  }
  const local = [];
  if (family) {
    const { inventory, rows } = familyEvidence(root, family, filters);
    provenance.inventory = inventory;
    local.push(...rows);
  }
  for (const f of new Set(file)) {
    if (!local.some((r) => r.kind === 'file' && r.id === f)) local.push(fileEvidence(root, f));
  }
  if (ciRun || testedCommit) provenance.suppliedRunContext = { ciRun, testedCommit };
  const scope = { ...filters, family, storyFamily, files: file.length ? [...new Set(file)].sort() : undefined };
  return packet(
    { scope, provenance, records: [...local, ...records] },
    { detail, metadata, limit: Number(limit), offset: Number(offset), previous: compare && (await readJson(compare)).data },
  );
}

try {
  const values = parse();
  if (values.help) {
    console.log(`yarn evidence [--family components/button] [--file repo/path ...]
  [--run run.json ... --story-family components-button --tested-commit SHA --ci-run URL]
  [--job-index jobs.json] [--lane accessible|physical|compatibility] [--case "exact name"] [--concurrency 1-8]
  [--kind file|requirement|inventory|visual|test|render] [--outcome STATUS]
  [--endpoint macos|windows|win32] [--renderer fabric|paper] [--requirement ID]
  [--detail summary|agent|standard|detailed|raw] [--metadata compact|full] [--limit N] [--offset N] [--compare previous.json]
See references/agents/repository/evidence.md. Reads local files; sends JSON to stdout only.`);
  } else {
    console.log(JSON.stringify(await collect(values)));
  }
} catch (error) {
  console.error(
    'Evidence collection failed:',
    error instanceof SyntaxError ? 'Malformed JSON input' : error instanceof Error ? error.message : 'Unknown error',
  );
  process.exitCode = 1;
}
