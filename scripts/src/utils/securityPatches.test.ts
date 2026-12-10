import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { it } from 'node:test';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';

const store = fileURLToPath(new URL('../../../node_modules/.store/', import.meta.url));

function installedPackage(name: string, version: string, patched = true) {
  const candidates = fs
    .readdirSync(store)
    .filter((entry) => entry.startsWith(`${name}-${patched ? 'patch' : 'npm'}-`))
    .map((entry) => path.join(store, entry, 'package'))
    .filter((root) => JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version === version);
  assert.equal(candidates.length, 1, `Expected one installed ${name}@${version} (${patched ? 'patched' : 'npm'})`);
  const root = candidates[0];
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const require = createRequire(path.join(root, 'package.json'));
  return { root, manifest, require, module: require(root) };
}

it('Windows CLI configuration loads without probing PowerShell on other hosts', { skip: process.platform === 'win32' }, () => {
  const require = createRequire(new URL('../../../apps/storybook/package.json', import.meta.url));
  assert.doesNotThrow(() => require('@react-native-windows/cli'));
  const { getHealthChecks } = require('@react-native-windows/cli/lib-commonjs/commands/healthCheck/healthChecks.js');
  assert.equal(getHealthChecks(), undefined);
});

it('basic-ftp ignores inherited MLSD fact names without losing file metadata', () => {
  const { module: ftp } = installedPackage('basic-ftp', '6.2.6', false);
  for (const fact of ['__proto__', 'constructor', 'toString']) {
    const [file] = ftp.parseList(`${fact}=x;type=file;size=10; example.txt`);
    assert.equal(file.name, 'example.txt');
    assert.equal(file.size, 10);
    assert.equal(file.isFile, true);
  }
});

it('fast-xml-parser rejects unterminated stop-node tags without repeated scanning', () => {
  const { module: xml } = installedPackage('fast-xml-parser', '5.12.1', false);
  const parser = new xml.XMLParser({ stopNodes: ['stop'] });
  const start = performance.now();
  assert.throws(() => parser.parse('<stop>' + '<a '.repeat(30_000)), /Unexpected end/);
  assert.ok(performance.now() - start < 1000, 'Unterminated stop-node tags must not block for seconds');
  assert.deepEqual(parser.parse('<stop>literal <a /></stop>'), { stop: 'literal <a />' });
});

it('Hono applies CSRF protection to cross-origin hyperlink auditing requests', async () => {
  const { module: hono, require } = installedPackage('hono', '4.13.17', false);
  const { csrf } = require('hono/csrf');
  const app = new hono.Hono();
  app.use('*', csrf());
  app.post('/', (context: { text: (value: string) => Response }) => context.text('updated'));
  for (const origin of ['https://other.example', 'https://service.example']) {
    const response = await app.request('https://service.example/', {
      method: 'POST',
      headers: { 'Content-Type': 'text/ping', Origin: origin },
      body: 'PING',
    });
    assert.equal(response.status, origin === 'https://service.example' ? 200 : 403);
  }
});

it('deepmerge cannot poison a result through either input or nested placeholders', () => {
  const { root, require } = installedPackage('deepmerge', '4.3.1');
  for (const entry of ['dist/cjs.js', 'dist/umd.js']) {
    const merge = require(path.join(root, entry));
    const payload = JSON.parse('{"__proto__":{"isAdmin":true},"constructor":{"prototype":{"isAdmin":true}},"safe":1}');
    for (const target of [Object.create(null), payload, { session: null }, { session: undefined }]) {
      for (const result of [merge(target, payload), merge(payload, target), merge(target, { session: payload })]) {
        assert.equal(Object.getPrototypeOf(result), Object.prototype);
        assert.equal(result.isAdmin, undefined);
        if (result.session) {
          assert.equal(Object.getPrototypeOf(result.session), Object.prototype);
          assert.equal(result.session.isAdmin, undefined);
        }
      }
    }
    const symbol = Symbol('safe');
    assert.deepEqual(merge({ a: [1], nested: { x: 1 }, [symbol]: 1 }, { a: [2], nested: { y: 2 } }), {
      a: [1, 2],
      nested: { x: 1, y: 2 },
      [symbol]: 1,
    });
    assert.equal(Object.getOwnPropertyDescriptor(Object.prototype, 'isAdmin'), undefined);
  }
});

it('Joi multiple-email splitting is bounded and preserves separator behavior', () => {
  const { module: Joi } = installedPackage('joi', '17.13.9', false);
  const spaces = ' '.repeat(100_000);
  for (const separator of [undefined, ';', ', ']) {
    const schema = Joi.string().email({ multiple: true, separator });
    const start = performance.now();
    assert.equal(schema.validate(spaces).error.details[0].type, 'string.email');
    assert.ok(performance.now() - start < 1000, '100 KB of whitespace must not block for seconds');
  }
  assert.equal(Joi.string().email({ multiple: true }).validate('a@example.com , b@example.org').error, undefined);
  assert.equal(Joi.string().email({ multiple: true, separator: ';' }).validate('a@example.com ; b@example.org').error, undefined);
  assert.equal(Joi.string().email().validate('a@example.com').error, undefined);
});

it('minimatch bounds optimization expansion in CommonJS and ESM', async () => {
  const { root, manifest, module } = installedPackage('minimatch', '11.0.10', false);
  const esm = await import(pathToFileURL(path.resolve(root, manifest.exports['.'].import.default)).href);
  for (const { Minimatch } of [module, esm]) {
    const start = performance.now();
    assert.throws(() => new Minimatch(Array(30).fill('**/../a/b').join('/'), { optimizationLevel: 2, braceExpandMax: 64 }), RangeError);
    assert.ok(performance.now() - start < 1000, 'Pattern expansion must remain bounded');
    const small = new Minimatch('**/../a/b/**/../c/d', { optimizationLevel: 2 });
    assert.equal(small.match('../a/b/../c/d'), true);
    assert.equal(small.match('x/a/b/y/c/d'), true);
    const large = new Minimatch('{x,*}/{0..999}', { optimizationLevel: 2 });
    assert.equal(large.match('y/999'), true);
    assert.equal(large.match('.y/5'), false);
  }
});

it('minimatch does not let untrusted option prototypes poison other callers', async () => {
  const { root, manifest, module } = installedPackage('minimatch', '11.0.10', false);
  const esm = await import(pathToFileURL(path.resolve(root, manifest.exports['.'].import.default)).href);
  for (const { minimatch } of [module, esm]) {
    const options = JSON.parse('{"__proto__":{"nocase":true}}');
    const pattern = 'furn-matcher-cache.txt';
    minimatch('FURN-MATCHER-CACHE.TXT', pattern, options);
    assert.equal(minimatch('FURN-MATCHER-CACHE.TXT', pattern), false);
    assert.equal(minimatch('FURN-MATCHER-CACHE.TXT', pattern, { nocase: true }), true);
  }
});

it('css-what preserves escaped selector boundaries and rejects raw rule delimiters', async () => {
  const { module, require } = installedPackage('css-what', '8.1.0', false);
  const esm = await import(pathToFileURL(require.resolve('css-what')).href);
  for (const css of [module, esm]) {
    const selector = '.scope\\{\\} body';
    assert.equal(css.stringify(css.parse(selector)), selector);
    assert.throws(() => css.parse('.scope }body{color:red}x'));
  }
});

it('CommonJS selector consumers and SVGO work with the fixed ESM parser', () => {
  const circle = { type: 'tag', name: 'circle', attribs: { class: 'target' }, children: [], parent: null, prev: null, next: null };
  const { module: cssSelect } = installedPackage('css-select', '5.1.0', false);
  const { module: cheerioSelect } = installedPackage('cheerio-select', '2.1.0', false);
  assert.equal(cssSelect.is(circle, 'circle.target'), true);
  assert.equal(cssSelect.is(circle, 'circle.other'), false);
  assert.equal(cheerioSelect.is(circle, 'circle.target'), true);
  assert.equal(cheerioSelect.is(circle, 'circle.other'), false);
  const { module: svgo } = installedPackage('svgo', '3.3.5', false);
  const { data } = svgo.optimize(
    '<svg xmlns="http://www.w3.org/2000/svg"><style>.target {fill:red}.unused {fill:blue}</style><circle class="target" r="3"/></svg>',
    { plugins: ['inlineStyles', 'removeStyleElement'] },
  );
  assert.match(data, /style="fill:red"/);
  assert.doesNotMatch(data, /blue|<style|class=/);
});

it('Mongoose rejects unsupported top-level filter operators, including nested filters', () => {
  const { module: mongoose } = installedPackage('mongoose', '9.13.2', false);
  for (const filter of [{ $unexpectedOperator: 1 }, { $and: [{ $unexpectedOperator: 1 }] }]) {
    assert.throws(() => mongoose.sanitizeFilter(filter), /not allowed with sanitizeFilter/);
  }
  assert.deepEqual(mongoose.sanitizeFilter({ $and: [{ name: 'safe' }] }), { $and: [{ name: 'safe' }] });
});

it('Mongoose sanitizes projections before passing them to the collection', async () => {
  const { module: mongoose } = installedPackage('mongoose', '9.13.2', false);
  const instance = new mongoose.Mongoose();
  const model = instance.model(
    'FurnSecurityProjection',
    new instance.Schema({ name: String, hidden: { type: String, select: false } }, { bufferCommands: false }),
  );
  const projections: Record<string, unknown>[] = [];
  model.collection.findOne = async (_filter: unknown, options: { projection: Record<string, unknown> }) => {
    projections.push(options.projection);
    return null;
  };
  await model.findOne({ name: 'safe' }).sanitizeProjection(true).select('-name +hidden');
  await model
    .findOne({ name: 'safe' })
    .sanitizeProjection(true)
    .select({ name: { $concat: ['$hidden'] } });
  assert.deepEqual(projections, [{ name: 0, hidden: 0 }, { name: 1 }]);
});

it('minimatch 3 retains its callable API and has no affected optimization phase', () => {
  const { module: minimatch } = installedPackage('minimatch', '3.1.5', false);
  assert.equal(typeof minimatch, 'function');
  assert.equal(minimatch('src/test.ts', '**/*.ts'), true);
  assert.equal(minimatch.Minimatch.prototype.firstPhasePreProcess, undefined);
  assert.equal(minimatch.Minimatch.prototype.secondPhasePreProcess, undefined);
});

it('glob stops filesystem traversal after abort in CommonJS and ESM', async (t) => {
  const { root, manifest, require } = installedPackage('glob', '14.0.6');
  assert.equal(require.resolve('glob'), require.resolve('glob/raw'));
  assert.equal(manifest.exports['.'].import.default, manifest.exports['./raw'].import.default);
  const module = require('glob');
  const esm = await import(pathToFileURL(path.resolve(root, manifest.exports['.'].import.default)).href);
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-glob-security-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  for (let i = 0; i < 10; i++) {
    fs.mkdirSync(path.join(cwd, String(i), 'nested'), { recursive: true });
    fs.writeFileSync(path.join(cwd, String(i), 'nested', 'file'), '');
  }
  for (const glob of [module, esm]) {
    const controller = new AbortController();
    const reason = new Error('test abort');
    let reads = 0;
    const countedFs = {
      ...fs,
      readdir(...args: Parameters<typeof fs.readdir>) {
        if (++reads === 1) controller.abort(reason);
        return fs.readdir(...args);
      },
    };
    await assert.rejects(glob.glob('**', { cwd, signal: controller.signal, fs: countedFs }), reason);
    const readsAtReject = reads;
    await setTimeout(100);
    assert.equal(reads, readsAtReject);
    assert.equal(reads, 1);
    const syncController = new AbortController();
    let syncReads = 0;
    const syncFs = {
      ...fs,
      readdirSync(...args: Parameters<typeof fs.readdirSync>) {
        if (++syncReads === 1) syncController.abort(reason);
        return fs.readdirSync(...args);
      },
    };
    const abortedStream = glob.globStreamSync('**', { cwd, signal: syncController.signal, fs: syncFs });
    await new Promise<void>((resolve, reject) => {
      abortedStream.on('error', (error: unknown) => {
        if (error === reason) resolve();
        else reject(error);
      });

      it('macOS fsevents loads its prebuilt watcher without a node-gyp command', { skip: process.platform !== 'darwin' }, () => {
        const { module: fsevents, require } = installedPackage('fsevents', '2.3.3', false);
        assert.equal(typeof fsevents.watch, 'function');
        assert.throws(() => require.resolve('node-gyp/bin/node-gyp.js'), { code: 'MODULE_NOT_FOUND' });
      });

      abortedStream.on('end', () => reject(new Error('Aborted stream must emit an error')));
      abortedStream.resume();
    });
    assert.equal(syncReads, 1);
    const expected = new Set(glob.globSync('**', { cwd }));
    const stream = glob.globStream('**', { cwd });
    await setTimeout(50);
    const actual = [];
    for await (const entry of stream) actual.push(entry);
    assert.deepEqual(new Set(actual), expected);
  }
});

for (const version of ['6.0.10', '7.1.2']) {
  it(`published cross-spawn ${version} quotes Windows command paths with spaces`, () => {
    const { root, require } = installedPackage('cross-spawn', version, false);
    const escape = require(path.join(root, 'lib/util/escape.js'));
    const command = 'C:\\Program Files\\Example\\run.cmd';
    assert.equal(escape.command(command), `"${command}"`);
  });

  it(`published cross-spawn ${version} runs Windows command shims`, { skip: process.platform !== 'win32' }, (t) => {
    const { module: spawn } = installedPackage('cross-spawn', version, false);
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'furn spawn '));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    const shim = path.join(cwd, 'run.cmd');
    fs.writeFileSync(shim, '@echo off\r\necho fixture ready\r\n');
    const result = spawn.sync(shim, [], { encoding: 'utf8' });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), 'fixture ready');
  });
}
