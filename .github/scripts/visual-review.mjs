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
const { GITHUB_REPOSITORY: repo, RUNNER_TEMP: tmp, CAPTURE_RUN: runId } = process.env;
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

export function canPublish(pr, run, complete, changes) {
  return Boolean(
    complete &&
    changes &&
    run.conclusion === 'success' &&
    run.event === 'pull_request' &&
    run.pull_requests.some((entry) => entry.number === pr.number && entry.head.sha === pr.head.sha && entry.base.sha === pr.base.sha) &&
    pr.state === 'open' &&
    pr.head.repo.id === pr.base.repo.id &&
    pr.head.repo.id === run.head_repository.id &&
    pr.head.ref === run.head_branch &&
    pr.head.sha === run.head_sha &&
    pr.head.ref !== pr.base.ref &&
    pr.head.ref !== pr.base.repo.default_branch &&
    !pr.head.ref.startsWith('gh-readonly-queue/'),
  );
}

function push() {
  const { number, head, base, additions, publish } = read(path.join(tmp, 'update.json'));
  const pr = api(`repos/${repo}/pulls/${number}`);
  const run = api(`repos/${repo}/actions/runs/${runId}`);
  assert(
    publish &&
      pr.head.repo.full_name === repo &&
      pr.head.sha === head &&
      pr.base.sha === base &&
      canPublish(pr, run, true, additions.length),
  );
  const query = `mutation($input:CreateCommitOnBranchInput!){createCommitOnBranch(input:$input){commit{oid}}}`;
  const input = {
    branch: { repositoryNameWithOwner: repo, branchName: pr.head.ref },
    expectedHeadOid: head,
    message: { headline: 'Update component screenshots', body: `Visual capture: https://github.com/${repo}/actions/runs/${runId}` },
    fileChanges: { additions },
  };
  const result = api('graphql', { query, variables: { input } });
  const commit = result.data.createCommitOnBranch.commit.oid;
  assert(/^[a-f0-9]{40}$/.test(commit));
  fs.writeFileSync(path.join(tmp, 'published.json'), JSON.stringify({ commit }));
  console.log('Updated screenshot baselines:', commit);
}

const marker = '<!-- furn-visual-review -->';
const visualPath =
  /^packages\/agentic\/components\/src\/(components|primitives)\/([a-z][a-z0-9-]{0,63})\/spec\/visuals\/(macos-fabric|macos-paper|windows-fabric|win32-paper)\/(arm64|x64)\/light\/([1-4](?:\.[0-9]+)?)x\/([a-z][a-z0-9-]{0,63})\.png$/;

function orderedVisuals(entries) {
  const rows = [];
  for (const entry of entries) {
    const match = visualPath.exec(entry.file);
    if (!match) continue;
    const [, kind, name, lane, arch, scale, variation] = match;
    rows.push({ ...entry, component: `${kind}/${name}`, name, lane, arch, scale, variation });
  }
  const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  return rows.sort(
    (a, b) =>
      compare(`${a.component}/`, `${b.component}/`) ||
      compare(a.variation, b.variation) ||
      lanes.indexOf(a.lane) - lanes.indexOf(b.lane) ||
      compare(a.arch, b.arch) ||
      Number(a.scale) - Number(b.scale) ||
      compare(a.file, b.file),
  );
}

/** Compare the proposed tree with the branch point, not just the most recent bot commit. */
export function visualComments({ repository, before, after, files, summary, url, notice }) {
  assert(/^[\w.-]+\/[\w.-]+$/.test(repository) && [before, after].every((ref) => /^[a-f0-9]{40}$/.test(ref)));
  const rows = orderedVisuals(files).filter(({ status }) => ['A', 'M', 'D'].includes(status));
  const pages = [''];
  for (const [component, samples] of Map.groupBy(rows, (row) => row.component)) {
    let section = '';
    const append = () => {
      const text = `\n<details>\n<summary>${component}</summary>\n\n| Variation | Platform | Before | After |\n| --- | --- | --- | --- |\n${section}\n</details>\n`;
      if (Buffer.byteLength(pages.at(-1) + text) > 56000) pages.push('');
      pages[pages.length - 1] += text;
      section = '';
    };
    for (const [variation, platforms] of Map.groupBy(samples, (row) => row.variation)) {
      const block = platforms.map(({ file, status, name, lane, arch, scale }) => {
        const image = (ref) => `![${name} ${variation} ${lane}](https://raw.githubusercontent.com/${repository}/${ref}/${file})`;
        return `| ${variation} | ${lane} · ${arch} · ${scale}x | ${status === 'A' ? 'New' : image(before)} | ${status === 'D' ? 'Removed' : image(after)} |\n`;
      });
      if (section && Buffer.byteLength(section + block.join('')) > 54000) append();
      for (const row of block) {
        if (Buffer.byteLength(section + row) > 54000) append();
        section += row;
      }
    }
    append();
  }
  return pages.map((page, i) =>
    [
      marker,
      `### Component screenshots${pages.length > 1 ? ` · ${i + 1}/${pages.length}` : ''}`,
      notice,
      `[Capture run](${url}) · base \`${before.slice(0, 9)}\` → PR \`${after.slice(0, 9)}\``,
      ...(i === 0 ? summary.map((line) => `- ${line}`) : []),
      page || '\nNo static image differences on the PR branch.',
    ].join('\n'),
  );
}

function comment() {
  const { number, head, base, before, files, summary, publish, complete, additions } = read(path.join(tmp, 'update.json'));
  const after = publish ? read(path.join(tmp, 'published.json')).commit : head;
  const pr = api(`repos/${repo}/pulls/${number}`);
  assert(pr.state === 'open' && pr.head.sha === after && pr.base.sha === base);
  const report = `https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}`;
  const notice = !complete
    ? 'Incomplete capture; no update was made.'
    : publish
      ? `Updated ${additions.length} static screenshots for PR review.`
      : additions.length
        ? 'Branch unchanged. Apply the downloadable patch to include the new images.'
        : 'Static screenshots are up to date.';
  const pages = visualComments({
    repository: repo,
    before,
    after,
    files,
    summary,
    url: `https://github.com/${repo}/actions/runs/${runId}`,
    notice: `${notice} [Gallery and patch](${report})`,
  });
  const endpoint = `repos/${repo}/issues/${number}/comments`;
  const comments = JSON.parse(
    execFileSync('gh', ['api', '--paginate', '--slurp', `${endpoint}?per_page=100`], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }),
  );
  const prior = comments.flat().filter((c) => c.user.login === 'github-actions[bot]' && c.body?.startsWith(marker));
  for (const [i, body] of pages.entries()) {
    if (prior[i]) api(`repos/${repo}/issues/comments/${prior[i].id}`, { body }, 'PATCH');
    else api(endpoint, { body });
  }
  for (const extra of prior.slice(pages.length))
    execFileSync('gh', ['api', '--method', 'DELETE', `repos/${repo}/issues/comments/${extra.id}`]);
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
  if (!first && !run.pull_requests.length) return;
  const number = run.pull_requests[0]?.number ?? first?.pr;
  assert(Number.isSafeInteger(number) && number > 0);
  const pr = api(`repos/${repo}/pulls/${number}`);
  const head = pr.head.sha,
    base = pr.base.sha;
  assert(pr.state === 'open' && pr.head.repo.id === run.head_repository.id && pr.head.ref === run.head_branch && head === run.head_sha);
  if (!first && run.conclusion === 'success') return;
  // Work against Git objects only. Do not load PR scripts, filters or configuration.
  git('fetch', '--no-tags', 'origin', `refs/pull/${number}/head`);
  assert.equal(git('rev-parse', 'FETCH_HEAD').toString().trim(), head);
  const before = git('merge-base', base, head).toString().trim();
  const complete =
    run.conclusion === 'success' &&
    receipts.every((receipt, i) => {
      if (!receipt) {
        const selection = path.join(folders[i], 'selection.json');
        return fs.existsSync(selection) && read(selection).targets.length === 0;
      }
      return (
        receipt.status === 'passed' &&
        receipt.rows.length > 0 &&
        receipt.rows.every((r) => r.status === 'captured' || r.status === 'excluded')
      );
    });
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
    gallery = [];
  let total = 0;
  const index = path.join(tmp, 'visual-index');
  process.env.GIT_INDEX_FILE = index;
  git('read-tree', head);
  const inventories = new Map();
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
    const count = (key) => counts.set(key, (counts.get(key) ?? 0) + 1);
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
      if (row.status !== 'captured') {
        count(status);
        continue;
      }
      const file = destination(row, lane, receipt.arch);
      assert(!names.has(file) && typeof row.sha === 'string' && /^[a-f0-9]{64}$/.test(row.sha));
      names.add(file);
      const inventory = file.split('/visuals/')[0] + '/overview.json';
      assert(entries.get(inventory)?.startsWith('100644 blob '));
      if (!inventories.has(inventory)) inventories.set(inventory, JSON.parse(git('show', `${head}:${inventory}`).toString()));
      const items = inventories.get(inventory);
      const item = items.find((entry) => entry.id === row.id);
      assert(item);
      count(item.motion ? 'motion samples' : status);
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
        gallery.push({ file, html: `<h3>${file} (motion sample only, not a baseline)</h3>${img(bytes)}` });
        continue;
      }
      changes.set(file, bytes);
      const blob = execFileSync('git', ['hash-object', '-w', '--stdin'], { input: bytes, encoding: 'utf8' }).trim();
      git('update-index', '--add', '--cacheinfo', `100644,${blob},${file}`);
      gallery.push({ file, html: `<h3>${file}</h3>${before ? img(before) : 'New'} &rarr; ${img(bytes)}` });
    }
    summary.push(
      `${lane}${receipt.status === 'passed' ? '' : ' (incomplete, not eligible for update)'}: ${[...counts].map(([k, v]) => `${v} ${k}`).join(', ')}`,
    );
  }
  const additions = [...changes].map(([file, data]) => ({ path: file, contents: data.toString('base64') }));
  const publish = canPublish(pr, run, complete, additions.length);
  const diff = git(
    'diff',
    '--name-status',
    '--no-renames',
    '--no-ext-diff',
    '--no-textconv',
    '-z',
    ...(publish ? ['--cached', before] : [before, head]),
    '--',
    'packages/agentic/components/src',
  )
    .toString()
    .split('\0');
  const files = [];
  for (let i = 0; i + 1 < diff.length; i += 2) if (visualPath.test(diff[i + 1])) files.push({ status: diff[i], file: diff[i + 1] });
  fs.writeFileSync(
    path.join(tmp, 'update.json'),
    JSON.stringify({ number, head, base, before, additions, files, summary, publish, complete }),
  );
  const header = '<!doctype html><meta charset="utf-8"><title>Visual review</title><h1>Before / after</h1>';
  fs.writeFileSync(path.join(out, 'index.html'), [header, ...orderedVisuals(gallery).map(({ html }) => html)].join('\n'));
  fs.writeFileSync(path.join(out, 'screenshots.patch'), git('diff', '--cached', '--no-ext-diff', '--no-textconv', '--binary', head, '--'));
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `ready=true\npublish=${publish}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === 'push') push();
  else if (process.argv[2] === 'comment') comment();
  else review();
}
