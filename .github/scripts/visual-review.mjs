import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { crc32, inflateSync } from 'node:zlib';

const sha = (data) => createHash('sha256').update(data).digest('hex');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const lanes = ['macos-fabric', 'macos-paper', 'windows-fabric', 'win32-paper'];
const { GITHUB_REPOSITORY: repo, RUNNER_TEMP: tmp, CAPTURE_RUN: runId, APPROVED_DIGEST: approval } = process.env;
const git = (...args) => execFileSync('git', args, { maxBuffer: 32 * 1024 * 1024 });
const api = (endpoint, body, method = 'POST') =>
  JSON.parse(
    execFileSync('gh', ['api', endpoint, ...(body ? ['--method', method, '--input', '-'] : [])], {
      encoding: 'utf8',
      input: body && JSON.stringify(body),
    }),
  );

// Accept only the bounded, metadata-free RGBA output produced by the normalizer.
export function validatePng(png, hash) {
  assert(png.length <= 8 * 1024 * 1024 && sha(png) === hash && png.toString('hex', 0, 8) === '89504e470d0a1a0a');
  const width = png.readUInt32BE(16),
    height = png.readUInt32BE(20);
  assert(width && height && width <= 4096 && height <= 4096 && png.toString('hex', 24, 29) === '0806000000');
  const chunks = [];
  for (let offset = 8; offset < png.length;) {
    const size = png.readUInt32BE(offset);
    const name = png.toString('latin1', offset + 4, offset + 8);
    const end = offset + 8 + size;
    assert(end + 4 <= png.length && crc32(png.subarray(offset + 4, end)) === png.readUInt32BE(end));
    if (offset === 8) assert(name === 'IHDR' && size === 13);
    else if (name === 'IDAT') chunks.push(png.subarray(offset + 8, end));
    else if (name === 'IEND') {
      assert(!size && end + 4 === png.length);
      const stride = width * 4 + 1;
      const pixels = inflateSync(Buffer.concat(chunks), { maxOutputLength: stride * height });
      assert.equal(pixels.length, stride * height);
      for (let i = 0; i < pixels.length; i += stride) assert(pixels[i] <= 4);
      return;
    } else assert(name === 'pHYs' && size === 9);
    offset = end + 4;
  }
  throw new Error('Missing PNG end');
}

export function destination(row, lane, arch) {
  assert(lanes.includes(lane) && ['x64', 'arm64'].includes(arch));
  assert(typeof row.family === 'string' && /^(components|primitives)\/[a-z][a-z0-9-]{0,63}$/.test(row.family));
  assert(typeof row.id === 'string' && /^[a-z][a-z0-9-]{0,63}$/.test(row.id));
  assert(Number.isFinite(row.scale) && row.scale >= 1 && row.scale <= 4);
  const file = `packages/agentic/components/src/${row.family}/spec/visuals/${lane}/${arch}/light/${row.scale}x/${row.id}.png`;
  assert.equal(row.file, file);
  return file;
}

function push() {
  const { number, head, base, additions } = read(path.join(tmp, 'update.json'));
  const pr = api(`repos/${repo}/pulls/${number}`);
  assert(pr.head.ref !== pr.head.repo.default_branch);
  assert(
    pr.state === 'open' && pr.head.repo.full_name === repo && pr.head.sha === head && pr.base.sha === base && pr.head.ref !== pr.base.ref,
  );
  const query = `mutation($input:CreateCommitOnBranchInput!){createCommitOnBranch(input:$input){commit{oid}}}`;
  const input = {
    branch: { repositoryNameWithOwner: repo, branchName: pr.head.ref },
    expectedHeadOid: head,
    message: { headline: 'Update reviewed component screenshots' },
    fileChanges: { additions },
  };
  const result = api('graphql', { query, variables: { input } });
  const commit = result.data.createCommitOnBranch.commit.oid;
  assert.equal(api(`repos/${repo}/pulls/${number}`).head.sha, commit);
  console.log('Updated screenshot baselines:', commit);
}

function review() {
  assert(/^\d+$/.test(runId));
  const run = api(`repos/${repo}/actions/runs/${runId}`);
  assert(run.path === '.github/workflows/visual-capture.yml' && run.event === 'pull_request' && run.status === 'completed');
  const folders = lanes.map((lane) => path.join(tmp, 'candidates', `visual-${lane}-${run.run_attempt}`));
  const receipts = folders.map((folder) =>
    fs.existsSync(path.join(folder, 'receipt.json')) ? read(path.join(folder, 'receipt.json')) : null,
  );
  const first = receipts.find(Boolean);
  if (!first && !run.pull_requests.length && !approval) return;
  const number = run.pull_requests[0]?.number ?? first?.pr;
  assert(Number.isSafeInteger(number) && number > 0);
  const pr = api(`repos/${repo}/pulls/${number}`);
  const head = pr.head.sha,
    base = pr.base.sha;
  assert(pr.state === 'open' && pr.head.repo.id === run.head_repository.id && pr.head.ref === run.head_branch && head === run.head_sha);
  if (!first && run.conclusion === 'success' && !approval) return;
  // Work against Git objects only. Do not load PR scripts, filters or configuration.
  git('fetch', '--no-tags', '--depth=1', 'origin', `refs/pull/${number}/head`);
  assert.equal(git('rev-parse', 'FETCH_HEAD').toString().trim(), head);
  const entries = new Map(
    git('ls-tree', '-r', '-z', head, '--', 'packages/agentic/components/src')
      .toString()
      .split('\0')
      .filter(Boolean)
      .map((line) => {
        const [meta, name] = line.split('\t');
        return [name, meta];
      }),
  );
  const out = path.join(tmp, 'review');
  fs.mkdirSync(out);
  const changes = new Map(),
    summary = [],
    gallery = ['<!doctype html><meta charset="utf-8"><title>Visual review</title><h1>Before / after</h1>'];
  let total = 0;
  const index = path.join(tmp, 'visual-index');
  process.env.GIT_INDEX_FILE = index;
  git('read-tree', head);
  for (const [i, receipt] of receipts.entries()) {
    const lane = lanes[i];
    if (!receipt) {
      summary.push(`${lane}: unavailable or excluded`);
      continue;
    }
    assert(
      receipt.schemaVersion === 1 &&
        receipt.pr === number &&
        receipt.head === head &&
        receipt.base === base &&
        receipt.attempt === run.run_attempt &&
        `${receipt.platform}-${receipt.renderer}` === lane &&
        receipt.commit === first.commit,
    );
    assert(/^[a-f0-9]{40}$/.test(receipt.commit) && receipt.rows.length <= 4096);
    const counts = new Map();
    const names = new Set();
    let prior;
    for (const row of receipt.rows) {
      const status = row.status === 'captured' ? row.change : row.status;
      assert(
        [
          'added',
          'changed',
          'unchanged',
          'excluded',
          'missing',
          'ambiguous',
          'unsupported',
          'denied',
          'failed',
          'not-run',
          'clipped',
          'stale',
          'not-visible',
          'unmeasurable',
          'invalid',
          'unstable',
        ].includes(status),
      );
      counts.set(status, (counts.get(status) ?? 0) + 1);
      if (row.status !== 'captured') continue;
      const file = destination(row, lane, receipt.arch);
      assert(!names.has(file) && typeof row.sha === 'string' && /^[a-f0-9]{64}$/.test(row.sha));
      names.add(file);
      const inventory = file.split('/visuals/')[0] + '/overview.json';
      assert(entries.get(inventory)?.startsWith('100644 blob '));
      const items = JSON.parse(git('show', `${head}:${inventory}`).toString());
      const item = items.find((entry) => entry.id === row.id);
      assert(item);
      if (status === 'unchanged') continue;
      if (receipt.status !== 'passed') continue;
      assert(!entries.has(file) || entries.get(file).startsWith('100644 blob '));
      const before = entries.has(file) ? git('show', `${head}:${file}`) : null;
      assert.equal(row.previous, before ? sha(before) : null);
      if (row.fromRun && !prior) {
        assert(typeof row.fromRun === 'string' && /^\d+$/.test(row.fromRun));
        const previous = api(`repos/${repo}/actions/runs/${row.fromRun}`);
        assert(
          previous.path === run.path &&
            previous.event === run.event &&
            previous.head_repository.id === run.head_repository.id &&
            previous.head_branch === run.head_branch,
        );
        const dir = fs.mkdtempSync(path.join(tmp, 'reused-'));
        execFileSync('gh', ['run', 'download', row.fromRun, '--name', `visual-${lane}-1`, '--dir', dir]);
        assert.equal(read(path.join(dir, 'receipt.json')).pr, number);
        prior = { dir, run: row.fromRun };
      }
      if (row.fromRun) assert.equal(row.fromRun, prior.run);
      const image = path.join(row.fromRun ? prior.dir : folders[i], `${row.sha}.png`);
      const stat = fs.lstatSync(image);
      total += stat.size;
      assert(stat.isFile() && total <= 32 * 1024 * 1024);
      const bytes = fs.readFileSync(image);
      validatePng(bytes, row.sha);
      assert(!before || sha(before) !== row.sha);
      const img = (data) => `<img src="data:image/png;base64,${data.toString('base64')}">`;
      if (item.motion) {
        gallery.push(`<h3>${file} (motion sample only, not a baseline)</h3>${img(bytes)}`);
        continue;
      }
      changes.set(file, bytes);
      const blob = execFileSync('git', ['hash-object', '-w', '--stdin'], { input: bytes, encoding: 'utf8' }).trim();
      git('update-index', '--add', '--cacheinfo', `100644,${blob},${file}`);
      gallery.push(`<h3>${file}</h3>${before ? img(before) : 'New'} &rarr; ${img(bytes)}`);
    }
    summary.push(
      `${lane}${receipt.status === 'passed' ? '' : ' (incomplete, not eligible for update)'}: ${[...counts].map(([k, v]) => `${v} ${k}`).join(', ')}`,
    );
  }
  const additions = [...changes].map(([file, data]) => ({ path: file, contents: data.toString('base64') }));
  const digest = sha(JSON.stringify([runId, run.run_attempt, number, base, head, additions]));
  if (process.env.GITHUB_EVENT_NAME === 'workflow_dispatch') {
    assert(approval === digest && additions.length && pr.head.repo.full_name === repo);
    fs.writeFileSync(path.join(tmp, 'update.json'), JSON.stringify({ number, head, base, additions }));
  } else {
    const marker = '<!-- furn-visual-review -->';
    const url = `https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}`;
    const body = [
      marker,
      '### Component screenshots',
      `Head: ${head} · base: ${base} · tested: ${first?.commit ?? 'unavailable'}`,
      ...summary.map((line) => `- ${line}`),
      '',
      `${changes.size} proposed changes. [Download gallery and binary patch](${url}).`,
      changes.size && pr.head.repo.full_name === repo
        ? `After review, run **Review visual captures** with run \`${runId}\` and digest \`${digest}\`.`
        : '',
    ].join('\n');
    const comments = `repos/${repo}/issues/${number}/comments`;
    const prior = api(`${comments}?per_page=100`).find((c) => c.user.login === 'github-actions[bot]' && c.body.startsWith(marker));
    if (prior) api(`repos/${repo}/issues/comments/${prior.id}`, { body }, 'PATCH');
    else api(comments, { body });
  }
  fs.writeFileSync(path.join(out, 'index.html'), gallery.join('\n'));
  fs.writeFileSync(path.join(out, 'screenshots.patch'), git('diff', '--cached', '--no-ext-diff', '--no-textconv', '--binary', head, '--'));
  fs.appendFileSync(process.env.GITHUB_OUTPUT, 'ready=true\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === 'push') push();
  else review();
}
