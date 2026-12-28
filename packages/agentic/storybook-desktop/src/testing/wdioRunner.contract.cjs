const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { inspect } = require('node:util');
const { createFixtureStoredManifest } = require('../driver/fixtures/storedManifest.cjs');
const { testBudget } = require('@fluentui-react-native/scripts/test-budget');

const controller = new AbortController();
process.once('disconnect', () => controller.abort(new Error('WDIO contract owner disconnected.')));

async function main() {
  const mode = process.argv[2];
  assert.ok(['protected', 'named', 'settlement', 'smoke', 'lanes'].includes(mode), 'Unknown inline WDIO contract mode.');
  const timingDirectory = process.env.FURN_JEST_TIMINGS_DIR;
  const timingFile = timingDirectory && path.join(timingDirectory, `wdio-${randomUUID()}.ndjson`);
  if (timingDirectory) fs.mkdirSync(timingDirectory, { recursive: true });
  const recordPhases = (cases) => {
    if (!timingFile) return;
    for (const { status, diagnostics } of cases) {
      const { navigationMs, workerStartupMs, workerBodyMs, workerMs, cleanupMs } = diagnostics?.phases ?? {};
      fs.appendFileSync(
        timingFile,
        `${JSON.stringify({ kind: 'wdio-case', mode, status, navigationMs, workerStartupMs, workerBodyMs, workerMs, cleanupMs })}\n`,
      );
    }
  };
  const packageRoot = path.resolve(__dirname, '..', '..');
  const projectRoot = path.resolve(packageRoot, '..', '..', '..', 'apps', 'storybook');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'furn-inline-wdio-'));
  const [
    { createDesktopStoryManifest },
    { runWdioStoryTests, WdioStoryTestRunError },
    { createDesktopDriverStoryHarness, createFakeStoryWindows, FakeDesktopHost, FakeStoryOrchestrator },
    { makeDesktopStorybookConfig },
    { DesktopRunReporter },
    { WdioExtractionCache },
    { DesktopAuthority },
    { createDesktopDriverClient },
    { createDesktopDriverServer },
    { NodeDesktopCommandRunner },
  ] = await Promise.all([
    import(pathToFileURL(path.join(packageRoot, 'lib/driver/storyManifest.js')).href),
    import(pathToFileURL(path.join(packageRoot, 'lib/testing/runWdioTests.js')).href),
    import('@fluentui-react-native/desktop-driver/testing'),
    import(pathToFileURL(path.join(packageRoot, 'lib/config/index.js')).href),
    import('@fluentui-react-native/desktop-test/reporting'),
    import(pathToFileURL(path.join(packageRoot, 'lib/testing/wdioExtractionCache.js')).href),
    import('@fluentui-react-native/desktop-driver/authority'),
    import('@fluentui-react-native/desktop-driver/client'),
    import('@fluentui-react-native/desktop-driver/server'),
    import('@fluentui-react-native/desktop-test/commands'),
  ]);
  const runStories = async (options, runner) => {
    let cases = [];
    try {
      cases = await runWdioStoryTests(
        {
          timeoutMs: testBudget(30_000),
          ...options,
          signal: options.signal ? AbortSignal.any([options.signal, controller.signal]) : controller.signal,
        },
        runner,
      );
      return cases;
    } catch (error) {
      if (error instanceof Error && error instanceof WdioStoryTestRunError && 'results' in error && Array.isArray(error.results)) {
        cases = error.results;
      }
      throw error;
    } finally {
      recordPhases(cases);
    }
  };
  fs.writeFileSync(
    path.join(root, 'fixture.stories.ts'),
    `
    import 'react-native-must-never-load-in-node';
    import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
    export default { title: 'Fixture/Button' };
    export const Pass = {
      tags: ['grouped', 'desktop-e2e'],
      parameters: { desktopDriver: { version: 1, tests: [{
        id: 'enabled', steps: [{ expect: { state: 'enabled', target: { testId: 'button-primary' }, value: true } }],
      }] } },
      wdio: async ({ browser, expect, desktop }) => {
      const { strictEqual } = await import('node:assert');
      const button = await browser.$('~button-primary');
      await expect(button).toBeEnabled();
      strictEqual(await button.getTagName(), 'button');
      await button.click();
      await desktop.expect({ state: 'focused', target: { testId: 'button-primary' }, value: true });
      strictEqual((await desktop.session.getCurrentStory()).storyId, 'fixture-button--pass');
    }};
    export const Protected = { wdio: {
      first: async ({ browser, expect }) => {
        expect(process.env.DESKTOP_WDIO_WORKER_TOKEN).toBeUndefined();
        await expect(await browser.$('~button-primary')).toBeEnabled();
      },
      second: async ({ desktop, expect }) => {
        expect(process.env.DESKTOP_WDIO_WORKER_TOKEN).toBeUndefined();
        expect((await desktop.session.getCurrentStory()).storyId).toBe('fixture-button--protected');
      },
    }};
    export const ProtectedFailure = { wdio: () => { throw new Error(process.env.FURN_TEST_SECRET_PROBE); }};
    export const ProtectedSkip = { wdio: ({ skip }) => { skip(process.env.FURN_TEST_SECRET_PROBE); }};
    export const Second = {
      tags: ['grouped', 'desktop-e2e'],
      parameters: { desktopDriver: { version: 1, tests: [{
        id: 'enabled', steps: [{ expect: { state: 'enabled', target: { testId: 'button-primary' }, value: true } }],
      }] } },
      wdio: async ({ desktop, expect }) => {
      expect((await desktop.session.getCurrentStory()).storyId).toBe('fixture-button--second');
    }};
    export const Skip = { wdio: ({ skip }) => { skip('Explicit capability reason'); }};
    export const Fail = { wdio: async () => {
      const { strictEqual } = await import('node:assert');
      strictEqual(1, 2, 'intentional inline assertion');
    }};
    export const Timeout = { wdio: async () => {
      await new Promise((resolve) => setTimeout(resolve, 10_000));
    }};
    export const Spin = { wdio: () => { while (true) {} }};
    export const Crash = { wdio: () => { process.exit(2); }};
    export const ExitZero = { wdio: () => { process.exit(0); }};
    export const NavigationFailure = { wdio: () => { throw new Error('must not execute without navigation'); }};
    export const Named = { wdio: {
      'mutates state': async ({ browser, desktop, expect, platform }) => {
        expect(platform).toBe(desktop.session.capabilities['furn:endpoint']);
        expect(['windows', 'win32', 'macos']).toContain(platform);
        if (platform === 'win32') expect(desktop.session.capabilities.platformName).toBe('windows');
        const button = await browser.$('~button-primary');
        expect(await button.getProperty('focused')).toBe(false);
        await button.click();
        expect(await button.getProperty('focused')).toBe(true);
      },
      'starts fresh': async ({ browser, desktop, expect, platform }) => {
        expect(platform).toBe(desktop.session.capabilities['furn:endpoint']);
        expect(await (await browser.$('~button-primary')).getProperty('focused')).toBe(false);
      },
    }};
    export const NamedFailures = { wdio: {
      'a b': () => { throw new Error('first named failure'); },
      'a-b': () => { throw new Error('second named failure'); },
      'recovers': async ({ browser, expect }) => {
        await expect(await browser.$('~button-primary')).toBeEnabled();
      },
    }};
    export const NamedTimeout = { wdio: {
      'times out': async () => { await new Promise((resolve) => setTimeout(resolve, 10_000)); },
      'runs afterward': async ({ browser, expect }) => {
        await expect(await browser.$('~button-primary')).toBeEnabled();
      },
    }};
    export const Lane = { tags: ['desktop-e2e'], wdio: [
      desktopIt('accessible only', { requires: ['accessibility-click'] }, async ({ browser, expect }) => {
        await expect(await browser.$('~button-primary')).toBeEnabled();
      }),
      desktopIt('either lane', async ({ browser, expect }) => {
        await expect(await browser.$('~button-primary')).toBeEnabled();
      }),
      desktopIt('physical only', { requires: ['physical-click'] }, async ({ browser, expect }) => {
        await expect(await browser.$('~button-primary')).toBeEnabled();
      }),
    ]};
    export const Receipts = { wdio: [
      desktopIt('declared click', { requires: ['click'] }, async ({ browser }) => {
        await (await browser.$('~button-primary')).click();
      }),
      desktopIt('undeclared click', async ({ browser }) => {
        await (await browser.$('~button-primary')).click();
      }),
      desktopIt('unused keyboard', { requires: ['keyboard'] }, async ({ browser, expect }) => {
        await expect(await browser.$('~button-primary')).toBeEnabled();
      }),
      // An alias hides the keyboard from the authoring check, so only the run-time policy and receipts can catch it.
      desktopIt('typing', { requires: ['click'] }, async ({ browser }) => {
        const driver = browser;
        await driver.keys(['Tab']);
      }),
    ]};
  `,
  );
  const storyPackage = { name: 'inline-fixture', root, manifest: { name: 'inline-fixture' }, storyPatterns: ['*.stories.ts'] };
  const manifest = await createDesktopStoryManifest({ projectRoot, getStoryPackages: () => [storyPackage] }, 'windows');
  const harness = await createDesktopDriverStoryHarness(manifest);
  const selections = [];
  const selectStory = harness.storyOrchestrator.selectStory.bind(harness.storyOrchestrator);
  harness.storyOrchestrator.selectStory = async (request) => {
    if (request.storyId === 'fixture-button--navigation-failure') {
      // This fixture rejects before touching the preview; an uncertain real render must remain quarantined.
      throw Object.assign(new Error('Navigation refused before dispatch'), { effect: 'none' });
    }
    selections.push(request.storyId);
    return selectStory(request);
  };
  const resetStory = harness.storyOrchestrator.resetStory.bind(harness.storyOrchestrator);
  harness.storyOrchestrator.resetStory = async (request) => {
    if ((await harness.storyOrchestrator.getCurrentStory())?.storyId !== request.storyId) {
      throw new Error('A preview-only reset cannot navigate to another story.');
    }
    return resetStory(request);
  };
  const config = {
    projectRoot: root,
    resolvePackage: (name) => ({ root: name === 'inline-fixture' ? root : packageRoot }),
  };
  const run = (story, overrides = {}) =>
    runStories({
      config,
      manifest,
      platform: 'windows',
      targetId: harness.target.id,
      url: harness.server.url,
      story: `fixture-button--${story}`,
      // Only the intentional timeout cases need a shorter budget than ordinary workers.
      ...(['timeout', 'spin', 'named-timeout'].includes(story) ? { timeoutMs: 2000 } : {}),
      ...overrides,
    });
  try {
    if (mode === 'protected') {
      const authority = new DesktopAuthority();
      const appConfig = makeDesktopStorybookConfig({
        projectRoot,
        storyPackages: [['.', { storyPatterns: ['src/announcements.stories.tsx'] }]],
      });
      const manifest = await createDesktopStoryManifest(
        {
          projectRoot,
          getStoryPackages: () => [storyPackage, ...appConfig.getStoryPackages('windows')],
        },
        'windows',
      );
      const windows = createFakeStoryWindows(manifest);
      windows[0] = {
        ...windows[0],
        elements: [
          ...windows[0].elements,
          {
            automationId: 'announcement-trigger',
            id: 'trigger',
            role: 'button',
            scope: 'preview',
            parentId: 'story-root',
            windowId: windows[0].id,
            rect: { x: 20, y: 20, width: 160, height: 30 },
          },
        ],
      };
      const cursor = randomUUID();
      let marks = 0;
      let reads = 0;
      /** @type {import('@fluentui-react-native/desktop-driver').DesktopHost['openAnnouncements']} */
      const openAnnouncements = async () => ({
        available: true,
        capture: {
          modes: ['latest'],
          mark: async () => {
            assert.ok(!protectedHost.actions.some((action) => action.elementId === 'trigger'));
            marks++;
            return { available: true, cursor };
          },
          read: async (_window, issued) => {
            assert.ok(issued === cursor && marks === 1);
            assert.ok(
              protectedHost.actions.some(
                (action) => action.type === 'click' && action.elementId === 'trigger' && action.mode === 'accessibility',
              ),
            );
            reads++;
            return { available: true, complete: false, truncation: 'sampled', phrases: ['Storybook signal'] };
          },
          close: async () => undefined,
        },
      });
      const protectedHost = Object.assign(new FakeDesktopHost({ storyRootTestId: 'story-root', windows }), { openAnnouncements });
      /** @type {import('@fluentui-react-native/desktop-driver').DesktopTarget} */
      const protectedTarget = {
        endpoint: 'windows',
        host: protectedHost,
        id: 'protected-windows',
        launchModes: ['attach'],
        platformName: 'windows',
        renderer: 'fabric',
        screenReader: { locale: 'en-US', profile: 'furn-fixture-speech-viewer-v1' },
        storyOrchestrator: new FakeStoryOrchestrator(manifest, protectedHost),
        storyRootTestId: 'story-root',
      };
      const protectedServer = await createDesktopDriverServer({ authority, targets: [protectedTarget] });
      const runnerGrant = authority.issue({
        label: 'wdio',
        readAnnouncements: true,
        targets: [protectedTarget.id],
        scopes: ['driver-control', 'declared-workload'],
      });
      const agentGrant = authority.issue({ label: 'agent', targets: [protectedTarget.id] });
      const protectedConnection = {
        client: createDesktopDriverClient({ grant: runnerGrant.token, url: protectedServer.url }),
        url: protectedServer.url,
      };
      const contender = createDesktopDriverClient({ grant: agentGrant.token, url: protectedServer.url });
      const capabilities = { alwaysMatch: { 'furn:target': protectedTarget.id, 'furn:launchMode': 'attach' } };
      const secrets = [runnerGrant.token, agentGrant.token];
      const checks = [];
      const tokenKeys = [];
      const protectedReport = new DesktopRunReporter({ artifactsRoot: path.join(root, 'protected-reports'), summary: false });
      for (const secret of secrets) protectedReport.addSecret(secret);
      const commandRunner = new NodeDesktopCommandRunner({ reporter: protectedReport });
      const observingRunner = {
        start(command) {
          if (command.category === 'worker') {
            const token = command.env.DESKTOP_WDIO_WORKER_TOKEN;
            assert.ok(token, 'The child grant must be passed through a private environment variable.');
            tokenKeys.push(token);
            const spec = fs.readFileSync(command.args.at(-1), 'utf8');
            for (const secret of [...secrets, cursor])
              assert.ok(!spec.includes(secret), 'Generated specs must not contain grants or native cursors.');
            protectedReport.emit({ kind: 'output', payload: { stream: 'stdout', text: `redaction probe ${token}` } });
            checks.push(
              contender.newSession(capabilities).then(
                () => {
                  throw new Error('The target was available while a worker held the reservation.');
                },
                (error) => assert.equal(error.data?.reason, 'target-busy'),
              ),
            );
          }
          return commandRunner.start(command);
        },
      };
      try {
        const protectedResults = await runStories(
          {
            config,
            manifest,
            platform: 'windows',
            targetId: protectedTarget.id,
            url: protectedServer.url,
            story: 'fixture-button--protected',
            report: protectedReport,
            runner: { connection: protectedConnection, addSecret: (secret) => secrets.push(secret) },
          },
          observingRunner,
        );
        await Promise.all(checks);
        assert.deepEqual(
          protectedResults.map(({ status }) => status),
          ['passed', 'passed'],
        );
        assert.equal(new Set(tokenKeys).size, 2, 'Each worker must receive a distinct grant.');
        const speech = await runStories(
          {
            config: { projectRoot: root, resolvePackage: (name) => appConfig.resolvePackage(name) },
            manifest,
            platform: 'windows',
            input: 'accessible',
            targetId: protectedTarget.id,
            url: protectedServer.url,
            story: 'desktop-announcements--tagged',
            report: protectedReport,
            runner: { connection: protectedConnection, addSecret: (secret) => secrets.push(secret) },
          },
          observingRunner,
        );
        await Promise.all(checks);
        assert.deepEqual(
          speech.map(({ status }) => status),
          ['passed'],
        );
        assert.equal(reads, 1);
        const session = await contender.newSession(capabilities);
        await assert.rejects(
          session.operation('announcements', { action: 'mark', mode: 'latest' }),
          (error) =>
            error instanceof Error &&
            'data' in error &&
            typeof error.data === 'object' &&
            error.data !== null &&
            'reason' in error.data &&
            error.data.reason === 'announcements-not-authorized',
        );
        assert.equal(marks, 1);
        await session.delete();
        await commandRunner.close();
        await protectedReport.finish();
        assertNoSecrets(protectedReport.root, [...secrets, cursor, 'Storybook signal']);

        const leakReport = new DesktopRunReporter({ artifactsRoot: path.join(root, 'redaction-reports'), summary: false });
        const leakCommands = new NodeDesktopCommandRunner({ reporter: leakReport });
        const diagnostics = [];
        const leakRunner = {
          start(command) {
            const token = command.env.DESKTOP_WDIO_WORKER_TOKEN;
            assert.ok(token);
            return leakCommands.start({ ...command, env: { ...command.env, FURN_TEST_SECRET_PROBE: token } });
          },
        };
        const protectedOptions = (story) => ({
          config,
          manifest,
          platform: 'windows',
          targetId: protectedTarget.id,
          url: protectedServer.url,
          story,
          report: leakReport,
          errorOutput: { write: (text) => diagnostics.push(String(text)) },
          runner: { connection: protectedConnection, addSecret: (secret) => secrets.push(secret) },
        });
        try {
          await assert.rejects(runStories(protectedOptions('fixture-button--protected-failure'), leakRunner), (error) => {
            for (const secret of secrets) assert.ok(!inspect(error, { depth: null }).includes(secret));
            return error instanceof WdioStoryTestRunError;
          });
          assertNoSecrets(leakReport.root, secrets);
          const skipped = await runStories({ ...protectedOptions('fixture-button--protected-skip'), optional: true }, leakRunner);
          assert.equal(skipped[0].skipReason, '[REDACTED]');
          await leakCommands.close();
          await leakReport.finish();
          for (const secret of secrets) assert.ok(!diagnostics.join('').includes(secret));
          assertNoSecrets(leakReport.root, secrets);
        } finally {
          await leakCommands.close();
        }

        const cancelReport = new DesktopRunReporter({ artifactsRoot: path.join(root, 'cancel-reports'), summary: false });
        const cancelCommands = new NodeDesktopCommandRunner({ reporter: cancelReport });
        const controller = new AbortController();
        const cancellation = Object.assign(new Error('cancel fixture'), { name: 'AbortError' });
        let workerStarted = () => undefined;
        const started = new Promise((resolve) => (workerStarted = () => resolve(undefined)));
        const cancelRunner = {
          start(command) {
            const running = cancelCommands.start(command);
            workerStarted();
            return running;
          },
        };
        try {
          const running = runStories(
            {
              config,
              manifest,
              platform: 'windows',
              targetId: protectedTarget.id,
              url: protectedServer.url,
              story: 'fixture-button--timeout',
              report: cancelReport,
              signal: controller.signal,
              runner: { connection: protectedConnection },
            },
            cancelRunner,
          );
          await Promise.race([
            started,
            running.then(() => {
              throw new Error('Contract completed without starting the worker.');
            }),
          ]);
          controller.abort(cancellation);
          await assert.rejects(running, (error) => error === cancellation);
          await cancelCommands.close();
          const cancelled = await cancelReport.finish();
          assert.ok(['cancelled', 'incomplete'].includes(cancelled.status), 'Cancellation must not become a test failure.');
          assert.ok(!cancelled.failures.some(({ kind }) => kind === 'cleanup'), 'Confirmed cancellation must release the runner.');
          const afterCancel = await contender.newSession(capabilities);
          await afterCancel.delete();
        } finally {
          await cancelCommands.close();
        }

        const fencedReport = new DesktopRunReporter({ artifactsRoot: path.join(root, 'fenced-reports'), summary: false });
        const fencedCommands = new NodeDesktopCommandRunner({ reporter: fencedReport });
        const uncertainRunner = {
          start(command) {
            const running = fencedCommands.start(command);
            return {
              ...running,
              stop: async (options) => {
                await running.stop(options);
                throw new Error('injected unconfirmed worker exit');
              },
            };
          },
        };
        try {
          await assert.rejects(
            runStories(
              {
                config,
                manifest,
                platform: 'windows',
                targetId: protectedTarget.id,
                url: protectedServer.url,
                story: 'fixture-button--protected',
                test: 'first',
                report: fencedReport,
                runner: { connection: protectedConnection },
              },
              uncertainRunner,
            ),
            (error) =>
              error instanceof Error &&
              error instanceof WdioStoryTestRunError &&
              'results' in error &&
              Array.isArray(error.results) &&
              error.results[0]?.error.includes('Could not confirm worker and session cleanup'),
          );
          await assert.rejects(
            contender.newSession(capabilities),
            (error) =>
              typeof error === 'object' &&
              error !== null &&
              'data' in error &&
              typeof error.data === 'object' &&
              error.data !== null &&
              'reason' in error.data &&
              error.data.reason === 'target-busy',
          );
          const fencedResult = await fencedReport.finish();
          assert.ok(
            fencedResult.failures.some(({ kind }) => kind === 'cleanup'),
            'Unconfirmed exit must report cleanup failure.',
          );
        } finally {
          await fencedCommands.close();
        }
      } finally {
        try {
          await commandRunner.close();
        } finally {
          await protectedServer.close();
        }
      }
      process.stdout.write('\nWDIO_PROTECTED_OK\n');
      return;
    }

    let result;
    if (mode === 'named') {
      const platforms = {};
      for (const platform of ['macos', 'windows', 'win32']) {
        const platformManifest = await createDesktopStoryManifest({ projectRoot, getStoryPackages: () => [storyPackage] }, platform);
        const platformHarness = await createDesktopDriverStoryHarness(platformManifest);
        try {
          const results = await runStories({
            config,
            manifest: platformManifest,
            platform,
            targetId: platformHarness.target.id,
            url: platformHarness.server.url,
            story: 'fixture-button--named',
          });
          platforms[platform] = results.map(({ testName, status }) => ({ testName, status }));
        } finally {
          await platformHarness.close();
        }
      }
      let namedFailureResults;
      try {
        await run('named-failures');
        throw new Error('Expected named failures.');
      } catch (error) {
        if (
          !(error instanceof Error) ||
          !(error instanceof WdioStoryTestRunError) ||
          !('results' in error) ||
          !Array.isArray(error.results)
        ) {
          throw error;
        }
        namedFailureResults = error.results;
      }
      if (namedFailureResults.map(({ status }) => status).join(',') !== 'failed,failed,passed') {
        throw new Error('Named test failure prevented independent cases from running.');
      }
      const evidencePaths = namedFailureResults.flatMap(({ artifacts }) => (artifacts ?? []).map(({ path }) => path));
      // Each failure captures a screenshot, page source, and tree.
      if (evidencePaths.length !== 6 || new Set(evidencePaths).size !== 6) {
        throw new Error('Named failure evidence collided.');
      }
      const filtered = await run('named', { test: '*fresh' });
      if (filtered.length !== 1 || filtered[0].testName !== 'starts fresh') throw new Error('Named test filtering failed.');
      const extractionCache = new WdioExtractionCache();
      await run('named', { test: '*fresh', extractionCache });
      const extractedReport = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/windows/wdio/run.json'), 'utf8'));
      assert.equal(extractedReport.diagnostics.sourceExtractions, 1);
      await run('pass', { extractionCache });
      const reusedReport = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/windows/wdio/run.json'), 'utf8'));
      assert.equal(reusedReport.diagnostics.sourceExtractions, 0);
      assert.equal(reusedReport.diagnostics.sourceCacheHits, 1);
      const selectionsBeforeMismatch = selections.length;
      await assert.rejects(
        run('pass', {
          extractionCache,
          manifest: {
            ...manifest,
            entries: manifest.entries.map((entry) =>
              entry.id === 'fixture-button--pass' ? { ...entry, wdio: { ...entry.wdio, digest: 'stale' } } : entry,
            ),
          },
        }),
        /Executable test source changed/,
      );
      assert.equal(selections.length, selectionsBeforeMismatch);
      result = {
        platforms,
        namedFailureResults: namedFailureResults.map(({ testName, status }) => ({ testName, status })),
      };
    }

    if (mode === 'settlement') {
      let namedTimeout;
      try {
        await run('named-timeout');
        throw new Error('Expected named timeout.');
      } catch (error) {
        if (
          !(error instanceof Error) ||
          !(error instanceof WdioStoryTestRunError) ||
          !('results' in error) ||
          !Array.isArray(error.results)
        )
          throw error;
        if (error.results.map(({ status }) => status).join(',') !== 'failed,passed') {
          throw new Error(`Named timeout recovery failed: ${JSON.stringify(error.results)}`, { cause: error });
        }
        namedTimeout = error.results.map(({ testName, status }) => ({ testName, status }));
      }
      const passed = await run('pass');
      assert.ok(passed[0].diagnostics.lifecycle.contextGeneration >= 1);
      assert.equal(Object.hasOwn(passed[0].diagnostics.lifecycle, 'mountGeneration'), false);
      assert.equal(passed[0].diagnostics.lifecycle.jsInitializations, 'not-observed');
      for (const phase of [
        'sessionAttachMs',
        'manifestMs',
        'policyMs',
        'navigationMs',
        'workerStartupMs',
        'workerBodyMs',
        'workerMs',
        'receiptsMs',
        'cleanupMs',
      ]) {
        assert.equal(typeof passed[0].diagnostics.phases[phase], 'number', `Missing phase ${phase}`);
        assert.ok(passed[0].diagnostics.phases[phase] >= 0);
      }
      let skipped;
      try {
        await run('skip');
        throw new Error('An all-skipped required cohort must not pass.');
      } catch (error) {
        if (
          !(error instanceof Error) ||
          !(error instanceof WdioStoryTestRunError) ||
          !('results' in error) ||
          !Array.isArray(error.results) ||
          error.results[0]?.status !== 'skipped'
        )
          throw error;
        skipped = error.results;
      }
      const skipReport = new DesktopRunReporter({ artifactsRoot: path.join(root, 'reports'), optional: true, summary: false });
      await run('skip', { optional: true, report: skipReport });
      const skipResult = await skipReport.finish();
      if (skipResult.status !== 'skipped' || skipResult.work.some(({ status }) => status !== 'skipped')) {
        throw new Error('A skipped callback was reported as passed selected work.');
      }
      const failures = [];
      for (const story of ['fail', 'timeout', 'spin', 'crash', 'exit-zero', 'stale', 'navigation-failure']) {
        let rejected = false;
        try {
          await run(
            story === 'stale' ? 'pass' : story,
            story === 'stale' ? { manifest: { ...manifest, platformManifestDigest: 'stale' } } : { reporter: 'dot' },
          );
        } catch (error) {
          rejected = true;
          if (!(error instanceof Error) || !error.message.includes('Executable wdio stories failed')) throw error;
          failures.push(story);
        }
        if (!rejected) throw new Error(`Expected ${story} to fail.`);
        const report = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/windows/wdio/run.json'), 'utf8'));
        if (report.tests[0].status !== 'failed') throw new Error(`${story} was not persisted as failed.`);
        if (story === 'navigation-failure') {
          assert.ok(report.tests[0].diagnostics.phases.navigationMs >= 0, 'Failed navigation retains its attempted duration.');
          assert.equal(Object.hasOwn(report.tests[0].diagnostics.phases, 'workerMs'), false, 'An unstarted phase has no duration.');
        }
        if (story === 'fail' && !report.tests[0].error.includes('intentional inline assertion')) {
          throw new Error('Compact reporter lost the worker assertion diagnostic.');
        }
        if (story === 'timeout' || story === 'spin') {
          assert.match(report.tests[0].error, /timeout|timed out|process deadline/i);
        }
      }
      const repeated = await run('pass');
      result = {
        passed: passed.map(({ storyId }) => storyId),
        skipped: skipped.filter(({ status }) => status === 'skipped').map(({ storyId }) => storyId),
        repeated: repeated.map(({ storyId }) => storyId),
        namedTimeout,
        failures,
      };
    }

    if (mode === 'smoke') {
      await selectStory({ requestId: 'wrong-page', runId: 'wrong-page', storyId: 'fixture-button--fail' });
      selections.length = 0;
      const grouped = await run('*', { tag: 'grouped' });
      const groupedSelections = [...selections];
      fs.writeFileSync(
        path.join(root, 'package.json'),
        JSON.stringify({ name: 'inline-fixture', exports: { './package.json': './package.json' } }),
      );
      fs.mkdirSync(path.join(root, 'node_modules/@fluentui-react-native'), { recursive: true });
      fs.symlinkSync(
        packageRoot,
        path.join(root, 'node_modules/@fluentui-react-native/storybook-desktop'),
        process.platform === 'win32' ? 'junction' : 'dir',
      );
      const smokeManifestPath = path.join(root, 'driver-manifest.json');
      fs.writeFileSync(
        smokeManifestPath,
        JSON.stringify({
          ...createFixtureStoredManifest(root, manifest),
          endpoint: 'windows',
          driverPort: Number(new URL(harness.server.url).port),
          targetId: harness.target.id,
          storyManifest: manifest,
          wdio: { tag: 'grouped', reporter: 'tap' },
        }),
      );
      await selectStory({ requestId: 'smoke-wrong-page', runId: 'smoke-wrong-page', storyId: 'fixture-button--fail' });
      selections.length = 0;
      const control = await runSmokeControl(NodeDesktopCommandRunner, packageRoot, root, smokeManifestPath);
      if (control.code !== 0) throw new Error(control.stderr || control.stdout || `Smoke control exited with ${control.code}.`);
      const reportRoot = path.join(root, 'artifacts', 'desktop');
      const runDirectory = fs.readdirSync(reportRoot)[0];
      const smokeReport = JSON.parse(fs.readFileSync(path.join(reportRoot, runDirectory, 'evidence/windows/static/run.json'), 'utf8'));
      const smoke = {
        plans: smokeReport.tests.map(({ storyId }) => storyId),
        callbacks: smokeReport.wdio.map(({ storyId }) => storyId),
        selections: [...selections],
        status: smokeReport.status,
      };
      const failureManifest = JSON.parse(fs.readFileSync(smokeManifestPath, 'utf8'));
      failureManifest.wdio = { story: 'fixture-button--fail', reporter: 'dot' };
      fs.writeFileSync(smokeManifestPath, JSON.stringify(failureManifest));
      const failedControl = await runSmokeControl(NodeDesktopCommandRunner, packageRoot, root, smokeManifestPath);
      const smokeFailureLogged =
        failedControl.code === 1 &&
        failedControl.stderr.includes('[storybook] FAIL smoke') &&
        failedControl.stderr.includes('fixture-button--fail') &&
        failedControl.stderr.includes('intentional inline assertion');
      if (!smokeFailureLogged) throw new Error(`Smoke control lost the callback failure: ${failedControl.stderr}`);
      result = {
        grouped: grouped.map(({ storyId }) => storyId),
        groupedSelections,
        smoke,
        smokeFailureLogged,
      };
    }

    let laneResult;
    if (mode === 'lanes') {
      const buttonConfig = makeDesktopStorybookConfig({ projectRoot, storyPackages: ['@fluentui-react-native/components'] });
      const buttonManifest = await createDesktopStoryManifest(buttonConfig, 'windows');
      const buttonWindows = createFakeStoryWindows(buttonManifest);
      buttonWindows[0] = {
        ...buttonWindows[0],
        elements: [
          ...buttonWindows[0].elements,
          {
            id: 'wdio-button',
            automationId: 'agentic-storybook-button',
            name: 'Button',
            role: 'button',
            scope: 'preview',
            parentId: 'story-root',
            windowId: buttonWindows[0].id,
            rect: { x: 10, y: 10, width: 120, height: 40 },
          },
        ],
      };
      const buttonHarness = await createDesktopDriverStoryHarness(buttonManifest, { windows: buttonWindows });
      let button;
      try {
        button = await runStories({
          config: { projectRoot: root, resolvePackage: (name) => buttonConfig.resolvePackage(name) },
          manifest: buttonManifest,
          platform: 'windows',
          targetId: buttonHarness.target.id,
          url: buttonHarness.server.url,
          story: 'components-button--default',
        });
      } finally {
        await buttonHarness.close();
      }
      const restrictedButtonHarness = await createDesktopDriverStoryHarness(buttonManifest, {
        windows: buttonWindows,
        features: { physicalClick: false },
      });
      let restrictedButton;
      try {
        restrictedButton = await runStories({
          config: { projectRoot: root, resolvePackage: (name) => buttonConfig.resolvePackage(name) },
          manifest: buttonManifest,
          platform: 'windows',
          targetId: restrictedButtonHarness.target.id,
          url: restrictedButtonHarness.server.url,
          story: 'components-button--default',
        });
      } finally {
        await restrictedButtonHarness.close();
      }
      const laneResults = (results) => results.map(({ testName, status }) => ({ testName, status }));
      // The driver enforces the lane's policy itself, so an accessible lane holds on a driver with physical input enabled.
      const unmaskedLane = laneResults(await run('lane', { input: 'accessible' }));
      // A driver that does not confirm the policy fails closed: it could neither hold the lane nor attribute its input.
      const unconfirmedProxy = await createUnconfirmingProxy(harness.server.url);
      const unconfirmedReport = new DesktopRunReporter({
        artifactsRoot: path.join(root, 'lane-reports'),
        lane: { input: 'accessible', source: 'option', policyEnforced: true },
        summary: false,
      });
      let unconfirmedLane;
      try {
        // eslint-disable-next-line @microsoft/sdl/no-insecure-url -- rejected request targets use loopback only
        for (const requestTarget of ['http://127.0.0.1:1/session', '//127.0.0.1:1/session']) {
          const status = await new Promise((resolve, reject) => {
            const request = http.request(
              { hostname: '127.0.0.1', port: new URL(unconfirmedProxy.url).port, path: requestTarget },
              (response) => {
                response.resume();
                resolve(response.statusCode);
              },
            );
            request.once('error', reject);
            request.end();
          });
          assert.equal(status, 400);
        }
        await run('lane', { input: 'accessible', report: unconfirmedReport, url: unconfirmedProxy.url });
        throw new Error('An accessible lane must not run against a driver that does not confirm its input policy.');
      } catch (error) {
        if (
          !(error instanceof Error) ||
          !(error instanceof WdioStoryTestRunError) ||
          !('results' in error) ||
          !Array.isArray(error.results)
        )
          throw error;
        unconfirmedLane = { results: laneResults(error.results), message: error.message };
      } finally {
        await unconfirmedProxy.close();
      }
      const unconfirmedLaneResult = await unconfirmedReport.finish();
      // Receipts hold every declared case to what it says, in compatibility mode as in a lane, and the report keeps them.
      const receiptResults = async (input) => {
        const report = new DesktopRunReporter({
          artifactsRoot: path.join(root, 'receipt-reports'),
          ...(input ? { lane: { input, source: 'option', policyEnforced: true } } : {}),
          summary: false,
        });
        let results;
        try {
          await run('receipts', { report, ...(input ? { input } : {}) });
          throw new Error('Expected undeclared input to fail.');
        } catch (error) {
          if (
            !(error instanceof Error) ||
            !(error instanceof WdioStoryTestRunError) ||
            !('results' in error) ||
            !Array.isArray(error.results)
          )
            throw error;
          results = error.results;
        }
        const reported = await report.finish();
        return results.map(({ testName, status, input: delivered, error }) => {
          assert.deepEqual(reported.tests.find(({ title }) => title.endsWith(` / ${testName}`))?.attempts[0].input, delivered);
          return { testName, status, input: delivered, ...(error ? { error } : {}) };
        });
      };
      const receipts = { compatibility: await receiptResults(), accessible: await receiptResults('accessible') };
      const maskedHarness = await createDesktopDriverStoryHarness(manifest, {
        features: { keyboard: false, physicalClick: false, wheel: false },
      });
      let accessibleLane;
      try {
        accessibleLane = laneResults(
          await run('lane', { input: 'accessible', targetId: maskedHarness.target.id, url: maskedHarness.server.url }),
        );
      } finally {
        await maskedHarness.close();
      }
      const physicalLane = laneResults(await run('lane', { input: 'physical' }));
      // Without a lane a declared physical case must not pin physical click: a host that masks it reports the case unsupported
      // rather than failing to create the session, as the skip it replaces did not fail.
      const unmaskedPhysicalHarness = await createDesktopDriverStoryHarness(manifest, { features: { physicalClick: false } });
      let compatibilityLane;
      try {
        compatibilityLane = laneResults(
          await run('lane', { targetId: unmaskedPhysicalHarness.target.id, url: unmaskedPhysicalHarness.server.url }),
        );
      } finally {
        await unmaskedPhysicalHarness.close();
      }
      laneResult = {
        button: button.map(({ testName, status }) => ({ testName, status })),
        restrictedButton: restrictedButton.map(({ testName, status }) => ({ testName, status })),
        lane: {
          accessible: accessibleLane,
          physical: physicalLane,
          compatibility: compatibilityLane,
          unmasked: unmaskedLane,
          unconfirmed: {
            ...unconfirmedLane,
            status: unconfirmedLaneResult.status,
            failed: unconfirmedLaneResult.counts.failed,
            excluded: unconfirmedLaneResult.selection?.excluded,
            reported: unconfirmedLaneResult.failures.map(({ error }) => error.message),
          },
        },
        receipts,
      };
    }
    process.stdout.write(
      '\nWDIO_RESULT ' +
        JSON.stringify({
          ...result,
          ...laneResult,
          attachedOnly: harness.host.actions
            .filter(({ type }) => type === 'close-application')
            .every(({ ownership }) => ownership === 'attached'),
          generatedFiles: fs.readdirSync(path.join(root, 'storybook-desktop.generated/wdio')),
        }),
    );
  } finally {
    await harness.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function assertNoSecrets(directory, secrets) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) assertNoSecrets(file, secrets);
    else {
      const contents = fs.readFileSync(file, 'utf8');
      for (const secret of secrets) assert.ok(!contents.includes(secret), `A protected grant leaked into ${file}.`);
    }
  }
}

/** Forwards to a driver but drops the input policy from each new session, as a driver from before enforcement would. */
async function createUnconfirmingProxy(url) {
  const upstream = new URL(url);
  if (upstream.protocol !== 'http:' || upstream.hostname !== '127.0.0.1') {
    throw new Error('The test proxy requires a loopback HTTP driver.');
  }
  const server = http.createServer(async (request, response) => {
    if (!request.url?.startsWith('/') || request.url.startsWith('//')) {
      request.resume();
      response.writeHead(400);
      response.end();
      return;
    }
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = Buffer.concat(chunks);
    const reply = await new Promise((resolve, reject) => {
      const forwarded = http.request(
        {
          hostname: '127.0.0.1',
          port: upstream.port,
          path: request.url,
          method: request.method,
          headers: { 'content-type': 'application/json' },
        },
        resolve,
      );
      forwarded.once('error', reject);
      forwarded.end(body);
    });
    const replyChunks = [];
    for await (const chunk of reply) replyChunks.push(chunk);
    let text = Buffer.concat(replyChunks).toString('utf8');
    const status = reply.statusCode ?? 502;
    if (request.method === 'POST' && request.url === '/session' && status >= 200 && status < 300) {
      const created = JSON.parse(text);
      delete created.value.capabilities['furn:inputMode'];
      text = JSON.stringify(created);
    }
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(text);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(undefined)));
  const { port } = /** @type {import('node:net').AddressInfo} */ (server.address());
  return {
    // eslint-disable-next-line @microsoft/sdl/no-insecure-url -- test proxy only binds to loopback
    url: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve) => {
        server.closeAllConnections();
        server.close(resolve);
      }),
  };
}

async function runSmokeControl(NodeDesktopCommandRunner, packageRoot, cwd, manifestPath) {
  const stdout = [];
  const stderr = [];
  const runner = new NodeDesktopCommandRunner({
    logDirectory: path.join(cwd, 'control-commands'),
    output: { write: (text) => stdout.push(text) },
    errorOutput: { write: (text) => stderr.push(text) },
    verbose: true,
    shutdownTimeoutMs: testBudget(5_000),
  });
  try {
    const child = runner.start(
      {
        command: process.execPath,
        args: [path.join(packageRoot, 'config/storybook-control.cjs'), '--phase', 'tests'],
        cwd,
        env: { STORYBOOK_DRIVER_MANIFEST: manifestPath, STORYBOOK_SMOKE_MODE: 'stories-and-tests' },
      },
      { signal: controller.signal },
    );
    const code = await child.completed;
    return { code, stdout: stdout.join(''), stderr: stderr.join('') };
  } finally {
    await runner.close();
  }
}

main()
  .catch((error) => {
    process.stderr.write(inspect(error, { depth: 6 }) + '\n');
    process.exitCode = 1;
  })
  .finally(() => {
    if (process.connected) process.disconnect();
  });
