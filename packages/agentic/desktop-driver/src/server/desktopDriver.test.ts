import { Buffer } from 'node:buffer';

import { createDesktopDriverClient } from '../client/DesktopDriverClient.js';
import type { FakeDesktopHost } from '../hosts/fake/FakeDesktopHost.js';
import { webElementIdentifier } from '../protocol/constants.js';
import { HostWebDriverError } from '../protocol/errors.js';
import { assertDesktopExpectation, runDesktopStoryTests } from '../runner/StoryTestRunner.js';
import { createDesktopDriverTestHarness } from '../testing/protocolHarness.js';
import type { DesktopStoryManifest, StoryOrchestrator, StoryReadyResult } from '../storybook.js';

describe('Desktop Driver W3C remote end', () => {
  test('reads a specified live window without activation or changing the selected window', async () => {
    const harness = await createDesktopDriverTestHarness({
      windows: [
        { id: 'main', title: 'Main', elements: [] },
        {
          id: 'menu',
          title: '',
          elements: [
            {
              id: 'menu-root',
              role: 'menu',
              scope: 'secondary-window',
              windowId: 'menu',
              rect: { x: 0, y: 0, width: 100, height: 100 },
            },
          ],
        },
      ],
    });
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      const actions = [...harness.host.actions];
      const tree = await session.getWindowTree('menu');
      expect(tree).toEqual([expect.objectContaining({ role: 'menu' })]);
      expect(await session.getWindowHandle()).toBe('main');
      expect(harness.host.actions).toEqual(actions);
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('refuses unlisted and closed windows before trying to inspect their trees', async () => {
    const harness = await createDesktopDriverTestHarness();
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      const tree = jest.spyOn(harness.host, 'tree');
      const [window] = await session.getWindowHandles();
      for (const handle of ['unlisted', window]) {
        if (handle === window) await harness.host.closeWindow(window);
        await expect(session.getWindowTree(handle)).rejects.toMatchObject({
          code: 'no such window',
        });
      }
      expect(tree).not.toHaveBeenCalled();
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test.each([
    undefined,
    { supported: false as const, reason: 'Not exposed.' },
    { supported: true as const, value: '' },
    { supported: true as const, value: 'Accessible hint' },
  ])('preserves native help text without inventing missing values: %j', async (helpText) => {
    const harness = await createDesktopDriverTestHarness();
    const snapshot = harness.host.snapshot.bind(harness.host);
    harness.host.snapshot = async (id) => ({ ...(await snapshot(id)), helpText });
    try {
      const session = await createDesktopDriverClient({ url: harness.server.url }).newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      const element = await session.findElement('accessibility id', 'button-primary');
      if (helpText?.supported) expect(await element.getProperty('helpText')).toBe(helpText.value);
      else await expect(element.getProperty('helpText')).rejects.toMatchObject({ code: 'unsupported operation' });
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test.each([true, false, undefined])('preserves required-form state %s without inventing unsupported values', async (required) => {
    const harness = await createDesktopDriverTestHarness({
      windows: [
        {
          id: 'main',
          title: 'Required-state fixture',
          elements: [
            {
              id: 'field',
              automationId: 'field',
              role: 'checkbox',
              scope: 'application',
              windowId: 'main',
              rect: { x: 0, y: 0, width: 100, height: 40 },
              required,
            },
          ],
        },
      ],
    });
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      const element = await session.findElement('accessibility id', 'field');
      const tree = await session.getTree();
      if (required === undefined) {
        await expect(element.getProperty('required')).rejects.toMatchObject({ code: 'unsupported operation' });
        expect(tree[0].states).not.toHaveProperty('required');
      } else {
        expect(await element.getProperty('required')).toBe(required);
        expect(tree[0].states.required).toBe(required);
        await assertDesktopExpectation(session, { state: 'required', target: { testId: 'field' }, value: required });
      }
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('serves status and a complete fake-host session through raw HTTP', async () => {
    const harness = await createDesktopDriverTestHarness();
    try {
      const status = await getJson(`${harness.server.url}/status`);
      expect(status.value).toMatchObject({ ready: true });

      const created = await getJson(`${harness.server.url}/session`, {
        method: 'POST',
        body: JSON.stringify({
          capabilities: {
            alwaysMatch: {
              browserName: 'furn-native-desktop',
              platformName: 'windows',
              'furn:target': harness.target.id,
              'furn:clickMode': 'physical',
            },
          },
        }),
      });
      const sessionId = created.value.sessionId as string;
      expect(created.value.capabilities).toMatchObject({
        browserName: 'furn-native-desktop',
        platformName: 'windows',
        'furn:clickMode': 'physical',
        'furn:endpoint': 'windows',
      });

      const found = await getJson(`${harness.server.url}/session/${sessionId}/element`, {
        method: 'POST',
        body: JSON.stringify({ using: 'accessibility id', value: 'button-primary' }),
      });
      const elementId = found.value[webElementIdentifier] as string;
      expect(elementId).toEqual(expect.any(String));

      await getJson(`${harness.server.url}/session/${sessionId}/element/${elementId}/click`, {
        method: 'POST',
        body: '{}',
      });
      expect(harness.host.actions).toContainEqual({ type: 'click', elementId: 'button', mode: 'physical' });

      const screenshot = await getJson(`${harness.server.url}/session/${sessionId}/screenshot`);
      expect(
        Buffer.from(screenshot.value as string, 'base64')
          .subarray(1, 4)
          .toString(),
      ).toBe('PNG');

      const source = await getJson(`${harness.server.url}/session/${sessionId}/source`);
      expect(source.value).toContain('id="button-primary"');

      const malformedActions = await getJson(`${harness.server.url}/session/${sessionId}/actions`, {
        method: 'POST',
        body: JSON.stringify({
          actions: [{ id: 'invalid', type: 'not-a-source', actions: [{ type: 'not-an-action' }] }],
        }),
        expectStatus: 400,
      });
      expect(malformedActions.value).toMatchObject({ error: 'invalid argument' });

      const shadow = await getJson(`${harness.server.url}/session/${sessionId}/element/${elementId}/shadow`, {
        expectStatus: 500,
      });
      expect(shadow.value).toMatchObject({ error: 'unsupported operation' });

      const unsupported = await getJson(`${harness.server.url}/session/${sessionId}/url`, { expectStatus: 500 });
      expect(unsupported.value).toMatchObject({ error: 'unsupported operation' });

      await getJson(`${harness.server.url}/session/${sessionId}`, { method: 'DELETE' });
      expect(harness.host.actions).toContainEqual(expect.objectContaining({ type: 'release-actions' }));
    } finally {
      await harness.close();
    }
  });

  test('uses stable WebDriver element IDs and reports stale references', async () => {
    const harness = await createDesktopDriverTestHarness();
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      const first = await session.findElement('accessibility id', 'button-primary');
      const second = await session.findElement('accessibility id', 'button-primary');
      expect(second.id).toBe(first.id);

      harness.host.removeElement('button');
      await expect(first.getText()).rejects.toMatchObject({ code: 'stale element reference' });
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('rejects duplicate capabilities and concurrent sessions per target', async () => {
    const harness = await createDesktopDriverTestHarness({ launchDelayMs: 50 });
    try {
      const duplicate = await getJson(`${harness.server.url}/session`, {
        method: 'POST',
        body: JSON.stringify({
          capabilities: {
            alwaysMatch: { platformName: 'windows' },
            firstMatch: [{ platformName: 'windows' }],
          },
        }),
        expectStatus: 400,
      });
      expect(duplicate.value).toMatchObject({ error: 'invalid argument' });

      const client = createDesktopDriverClient({ url: harness.server.url });
      const capabilities = { alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id } };
      const [first, second] = await Promise.allSettled([client.newSession(capabilities), client.newSession(capabilities)]);
      expect([first.status, second.status].sort()).toEqual(['fulfilled', 'rejected']);
      const session = first.status === 'fulfilled' ? first.value : second.status === 'fulfilled' ? second.value : undefined;
      expect(session).toBeDefined();
      if (!session) {
        throw new Error('Expected one concurrent session request to succeed.');
      }
      expect(harness.host.actions.filter(({ type }) => type === 'launch')).toHaveLength(1);
      await expect(client.newSession(capabilities)).rejects.toMatchObject({ code: 'session not created' });
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('reports native launch failures as session not created', async () => {
    const harness = await createDesktopDriverTestHarness();
    jest.spyOn(harness.host, 'launch').mockRejectedValue(
      new HostWebDriverError('invalid argument', 'The native launch descriptor was rejected.', {
        operation: 'launch',
      }),
    );
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      await expect(
        client.newSession({
          alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
        }),
      ).rejects.toMatchObject({
        code: 'session not created',
        data: { operation: 'launch' },
        message: 'The native launch descriptor was rejected.',
      });
    } finally {
      await harness.close();
    }
  });

  test('reports native probe failures as session not created', async () => {
    const harness = await createDesktopDriverTestHarness();
    jest.spyOn(harness.host, 'probe').mockRejectedValue(
      new HostWebDriverError('unable to capture screen', 'The native helper could not initialize.', {
        operation: 'probe',
      }),
    );
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      await expect(
        client.newSession({
          alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
        }),
      ).rejects.toMatchObject({
        code: 'session not created',
        data: { operation: 'probe' },
        message: 'The native helper could not initialize.',
      });
    } finally {
      await harness.close();
    }
  });

  test.each([
    ['furn:clickMode', 'not-a-click-mode'],
    ['furn:inputMode', 'strict'],
    ['furn:launchMode', 'not-a-launch-mode'],
    ['furn:inputmode', 'accessible'],
    ['furn:features', {}],
    ['furn:target', 7],
    ['furn:endpoint', ''],
    ['furn:renderer', false],
  ])('rejects invalid %s before probing the target', async (capability, value) => {
    const harness = await createDesktopDriverTestHarness();
    const probe = jest.spyOn(harness.host, 'probe');
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      await expect(
        client.newSession({
          alwaysMatch: {
            platformName: 'windows',
            'furn:target': harness.target.id,
            [capability]: value,
          },
        }),
      ).rejects.toMatchObject({ code: 'invalid argument' });
      expect(probe).not.toHaveBeenCalled();
    } finally {
      await harness.close();
    }
  });

  test('returns the launch mode the session was created with', async () => {
    const harness = await createDesktopDriverTestHarness();
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({ alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id } });
      expect(session.capabilities['furn:launchMode']).toBe('launch');
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('waits for in-flight session creation before server cleanup', async () => {
    const harness = await createDesktopDriverTestHarness();
    const entered = Promise.withResolvers<void>();
    const settle = Promise.withResolvers<void>();
    const launch = harness.host.launch.bind(harness.host);
    jest.spyOn(harness.host, 'launch').mockImplementationOnce(async (target, signal) => {
      entered.resolve();
      await settle.promise;
      return launch(target, signal);
    });
    const client = createDesktopDriverClient({ url: harness.server.url });
    const creating = client.newSession({
      alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
    });

    try {
      await expect(Promise.race([entered.promise, creating])).resolves.toBeUndefined();
      const closing = harness.server.close();
      settle.resolve();
      await expect(creating).rejects.toMatchObject({ code: 'session not created' });
      await closing;
      expect(harness.host.actions).toContainEqual(expect.objectContaining({ type: 'release-actions' }));
      expect(harness.host.actions).toContainEqual(expect.objectContaining({ type: 'dispose' }));
      expect(harness.host.actions).not.toContainEqual(expect.objectContaining({ type: 'close-application' }));
    } finally {
      settle.resolve();
      await creating.catch(() => undefined);
      await harness.close();
    }
  });

  test('retries host cleanup after the listener has already closed', async () => {
    const harness = await createDesktopDriverTestHarness();
    const dispose = jest.spyOn(harness.host, 'dispose').mockRejectedValueOnce(new Error('first cleanup failed')).mockResolvedValueOnce();
    try {
      await expect(harness.server.close()).rejects.toThrow('Desktop Driver cleanup failed.');
      await expect(harness.server.close()).resolves.toBeUndefined();
      expect(dispose).toHaveBeenCalledTimes(2);
    } finally {
      await harness.server.close();
    }
  });

  test('serializes release behind a timed-out native action and drains the host operation', async () => {
    const harness = await createDesktopDriverTestHarness();
    const { promise: actionAborted, resolve: markAborted } = Promise.withResolvers<boolean>();
    const { promise: settlementAllowed, resolve: allowSettlement } = Promise.withResolvers<void>();
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });

      const { desktopTimeouts, lease } = harness.server.sessions.get(session.id);
      const originalDeadline = desktopTimeouts.nativeCommand;
      const performActions = harness.host.performActions.bind(harness.host);
      const releaseActions = harness.host.releaseActions.bind(harness.host);
      let actionSettled = false;
      const releaseOrder: boolean[] = [];
      harness.host.injectFault('performActions', { mode: 'hang', effect: 'none' });
      jest.spyOn(harness.host, 'performActions').mockImplementationOnce(async (actions, signal) => {
        // The driver has captured the short deadline for this action. Cleanup uses the normal budget.
        desktopTimeouts.nativeCommand = originalDeadline;
        if (!signal) throw new Error('Expected the driver to supply an action signal.');
        try {
          await performActions(actions, signal);
        } catch (error) {
          markAborted(signal.aborted);
          await settlementAllowed;
          actionSettled = true;
          throw error;
        }
      });
      const release = jest.spyOn(harness.host, 'releaseActions').mockImplementation((signal) => {
        releaseOrder.push(actionSettled);
        return releaseActions(signal);
      });

      desktopTimeouts.nativeCommand = 10;
      try {
        const performing = session.performActions([{ id: 'key', type: 'key', actions: [{ type: 'keyDown', value: 'A' }] }]);
        await expect(Promise.race([actionAborted, performing])).resolves.toBe(true);

        const { promise: releaseQueued, resolve: markQueued } = Promise.withResolvers<void>();
        const runCommand = harness.server.sessions.runCommand.bind(harness.server.sessions);
        jest.spyOn(harness.server.sessions, 'runCommand').mockImplementationOnce((id, operation) => {
          const result = runCommand(id, operation);
          markQueued();
          return result;
        });
        const releasing = session.releaseActions();
        await Promise.race([releaseQueued, releasing]);
        expect(release).not.toHaveBeenCalled();

        allowSettlement();
        await expect(performing).rejects.toMatchObject({ code: 'timeout', message: 'Performing input actions exceeded 10ms.' });
        await expect(releasing).resolves.toBeNull();
        expect(releaseOrder).toEqual([true, true]);
        expect(harness.host.actions.some(({ type }) => type === 'actions')).toBe(false);
        await expect(session.delete()).resolves.toBeNull();
        expect(releaseOrder).toEqual([true, true, true]);
        expect(harness.host.actions.at(-1)).toEqual({ type: 'close-application', lease: lease.id, ownership: 'launched' });
      } finally {
        desktopTimeouts.nativeCommand = originalDeadline;
      }
    } finally {
      allowSettlement();
      await harness.close();
    }
  });

  test('keeps a target reserved until application teardown completes', async () => {
    const harness = await createDesktopDriverTestHarness();
    const entered = Promise.withResolvers<void>();
    const settle = Promise.withResolvers<void>();
    const closeApplication = harness.host.closeApplication.bind(harness.host);
    jest.spyOn(harness.host, 'closeApplication').mockImplementationOnce(async (lease, signal) => {
      entered.resolve();
      await settle.promise;
      await closeApplication(lease, signal);
    });
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const capabilities = { alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id } };
      const session = await client.newSession(capabilities);
      const deleting = session.delete();
      try {
        await expect(Promise.race([entered.promise.then(() => 'closing'), deleting])).resolves.toBe('closing');
        await expect(client.newSession(capabilities)).rejects.toMatchObject({ code: 'session not created' });
      } finally {
        settle.resolve();
        await deleting;
      }
      const replacement = await client.newSession(capabilities);
      await replacement.delete();
    } finally {
      await harness.close();
    }
  });

  test('supports the typed client for elements, text entry, actions, and screenshots', async () => {
    const harness = await createDesktopDriverTestHarness({ endpoint: 'macos', platformName: 'macos' });
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: {
          platformName: 'macos',
          'furn:target': harness.target.id,
          'furn:clickMode': 'accessibility',
        },
      });
      const input = await session.findElement('accessibility id', 'input-name');
      await input.sendKeys('Ada');
      expect(await input.getText()).toBe('Ada');
      await input.clear();
      expect(await input.getText()).toBe('');
      await session.performActions([{ id: 'keyboard', type: 'key', actions: [{ type: 'keyDown', value: '\uE004' }] }]);
      await session.releaseActions();
      expect(await session.takeScreenshot()).toEqual(expect.any(String));
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('serves the native window-event timeline only for targets that record it', async () => {
    const harness = await createDesktopDriverTestHarness({ endpoint: 'macos', platformName: 'macos', features: { windowEvents: true } });
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({ alwaysMatch: { platformName: 'macos', 'furn:target': harness.target.id } });
      expect(session.recordsWindowEvents()).toBe(true);
      const [windowId] = await session.getWindowHandles();
      const published: unknown[] = [];
      const unsubscribe = harness.host.subscribe((event) => published.push(event));
      await harness.host.closeWindow(windowId);
      unsubscribe();
      expect(published).toEqual([]);
      const log = await session.getWindowEvents();
      expect(log).toMatchObject({ observing: true, source: 'fake' });
      expect(log.events).toEqual([expect.objectContaining({ notification: 'window-closed', sequence: 1, windowId })]);
      await session.delete();
    } finally {
      await harness.close();
    }

    const unsupported = await createDesktopDriverTestHarness({ endpoint: 'macos', platformName: 'macos' });
    try {
      const client = createDesktopDriverClient({ url: unsupported.server.url });
      const session = await client.newSession({ alwaysMatch: { platformName: 'macos', 'furn:target': unsupported.target.id } });
      expect(session.recordsWindowEvents()).toBe(false);
      await expect(session.getWindowEvents()).rejects.toMatchObject({ code: 'unsupported operation' });
      await session.delete();
    } finally {
      await unsupported.close();
    }
  });

  test('lists published accessibility actions only for hosts that provide them', async () => {
    const element = (id: string, accessibilityActions?: readonly string[]) => ({
      id,
      automationId: id,
      role: 'checkbox',
      scope: 'application' as const,
      windowId: 'main',
      rect: { x: 0, y: 0, width: 100, height: 40 },
      accessibilityActions,
    });
    const windows = [{ id: 'main', title: 'Action fixture', elements: [element('toggle', ['Toggle', 'AXPress']), element('plain', [])] }];
    const options = { endpoint: 'macos', platformName: 'macos', windows } as const;

    const supported = await createDesktopDriverTestHarness({ ...options, features: { accessibilityActions: true } });
    try {
      const session = await createDesktopDriverClient({ url: supported.server.url }).newSession({
        alwaysMatch: { platformName: 'macos', 'furn:target': supported.target.id },
      });
      const toggle = await session.findElement('accessibility id', 'toggle');
      expect(await toggle.getProperty('accessibilityActions')).toEqual(['Toggle', 'AXPress']);
      expect(await toggle.getAttribute('accessibilityActions')).toEqual(['Toggle', 'AXPress']);
      expect(await (await session.findElement('accessibility id', 'plain')).getProperty('accessibilityActions')).toEqual([]);
      await session.delete();
    } finally {
      await supported.close();
    }

    const withoutFeature = await createDesktopDriverTestHarness(options);
    const withoutMethod = await createDesktopDriverTestHarness({ ...options, features: { accessibilityActions: true } });
    Object.assign(withoutMethod.host, { accessibilityActions: undefined });
    for (const harness of [withoutFeature, withoutMethod]) {
      try {
        const session = await createDesktopDriverClient({ url: harness.server.url }).newSession({
          alwaysMatch: { platformName: 'macos', 'furn:target': harness.target.id },
        });
        const toggle = await session.findElement('accessibility id', 'toggle');
        await expect(toggle.getProperty('accessibilityActions')).rejects.toMatchObject({ code: 'unsupported operation' });
        await session.delete();
      } finally {
        await harness.close();
      }
    }
  });

  test('routes Storybook commands and invalidates only preview element references', async () => {
    const manifest: DesktopStoryManifest = {
      endpoint: 'windows',
      entries: [
        {
          id: 'components-button--default',
          name: 'Default',
          packageName: '@fluentui-react-native/components',
          sourcePath: 'src/components/button/button.stories.tsx',
          tags: ['story'],
          title: 'Components/Button',
        },
      ],
      platformManifestDigest: 'platform',
      portablePlanDigest: 'portable',
      schemaVersion: 1,
    };
    let currentStory: StoryReadyResult | null = null;
    const hostRef: { current?: FakeDesktopHost } = {};
    const orchestrator: StoryOrchestrator = {
      async getManifest() {
        return manifest;
      },
      async getCurrentStory() {
        return currentStory;
      },
      async selectStory(request) {
        currentStory = { previewGeneration: 1, runId: request.runId, storyId: request.storyId };
        hostRef.current?.setElementName('story-root', JSON.stringify(currentStory));
        return currentStory;
      },
      async resetStory(request) {
        currentStory = { previewGeneration: 2, runId: request.runId, storyId: request.storyId };
        hostRef.current?.setElementName('story-root', JSON.stringify(currentStory));
        return currentStory;
      },
    };
    const harness = await createDesktopDriverTestHarness({}, orchestrator);
    hostRef.current = harness.host;
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      const previewBefore = await session.findElement('accessibility id', 'button-primary');
      const chromeBefore = await session.findElement('accessibility id', 'app-root');
      const elementOriginActions = [
        {
          id: 'wheel',
          type: 'wheel' as const,
          actions: [
            {
              type: 'scroll',
              deltaX: 0,
              deltaY: 100,
              origin: { [webElementIdentifier]: previewBefore.id },
              x: 0,
              y: 0,
            },
          ],
        },
      ];
      await session.performActions(elementOriginActions);
      expect(harness.host.actions).toContainEqual({
        type: 'actions',
        actions: [
          expect.objectContaining({
            actions: [expect.objectContaining({ origin: { elementId: 'button' } })],
          }),
        ],
      });

      await expect(session.getStoryManifest()).resolves.toEqual(manifest);
      await expect(session.selectStory('components-button--default', 'run-1')).resolves.toMatchObject({
        previewGeneration: 1,
        runId: 'run-1',
      });
      await expect(previewBefore.getText()).rejects.toMatchObject({ code: 'stale element reference' });
      await expect(session.performActions(elementOriginActions)).rejects.toMatchObject({ code: 'stale element reference' });
      await expect(chromeBefore.getTagName()).resolves.toBe('application');

      const previewAfter = await session.findElement('accessibility id', 'button-primary');
      expect(previewAfter.id).not.toBe(previewBefore.id);
      const runnerManifest: DesktopStoryManifest = {
        ...manifest,
        entries: [
          {
            ...manifest.entries[0],
            tests: {
              version: 1,
              tests: [
                {
                  id: 'clicks-button',
                  steps: [
                    { action: 'wait', target: { testId: 'button-primary' }, timeoutMs: 100 },
                    { action: 'click', target: { testId: 'button-primary' } },
                  ],
                },
              ],
            },
          },
        ],
      };
      await expect(
        runDesktopStoryTests({
          endpoint: 'windows',
          manifest: runnerManifest,
          platformName: 'windows',
          selection: { test: 'clicks-button' },
          session,
          targetId: harness.target.id,
        }),
      ).resolves.toMatchObject({ status: 'passed' });
      expect(harness.host.actions).toContainEqual({ type: 'click', elementId: 'button', mode: 'physical' });
      await expect(session.resetStory('components-button--default', 'run-2')).resolves.toMatchObject({
        previewGeneration: 2,
        runId: 'run-2',
      });
      await expect(previewAfter.getText()).rejects.toMatchObject({ code: 'stale element reference' });
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  test('invalidates preview references before a reset whose marker verification fails', async () => {
    const manifest: DesktopStoryManifest = {
      endpoint: 'windows',
      entries: [
        {
          id: 'components-button--default',
          name: 'Default',
          packageName: '@fluentui-react-native/components',
          sourcePath: 'button.stories.tsx',
          tags: ['story'],
          title: 'Components/Button',
        },
      ],
      platformManifestDigest: 'platform',
      portablePlanDigest: 'portable',
      schemaVersion: 1,
    };
    const hostRef: { current?: FakeDesktopHost } = {};
    const orchestrator: StoryOrchestrator = {
      async getCurrentStory() {
        return null;
      },
      async getManifest() {
        return manifest;
      },
      async resetStory(request) {
        hostRef.current?.resetPreview();
        return { previewGeneration: 1, runId: request.runId, storyId: request.storyId };
      },
      async selectStory(request) {
        return { previewGeneration: 1, runId: request.runId, storyId: request.storyId };
      },
    };
    const harness = await createDesktopDriverTestHarness({}, orchestrator);
    hostRef.current = harness.host;
    try {
      const client = createDesktopDriverClient({ url: harness.server.url });
      const session = await client.newSession({
        alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
      });
      harness.server.sessions.get(session.id).desktopTimeouts.storyRender = 20;
      const preview = await session.findElement('accessibility id', 'button-primary');

      await expect(session.resetStory('components-button--default', 'failed-run')).rejects.toMatchObject({
        code: 'timeout',
      });
      await expect(preview.getText()).rejects.toMatchObject({ code: 'stale element reference' });
      await session.delete();
    } finally {
      await harness.close();
    }
  });

  describe('timeouts', () => {
    async function withSession(
      run: (
        session: Awaited<ReturnType<ReturnType<typeof createDesktopDriverClient>['newSession']>>,
        host: FakeDesktopHost,
      ) => Promise<void>,
    ) {
      const harness = await createDesktopDriverTestHarness();
      try {
        const session = await createDesktopDriverClient({ url: harness.server.url }).newSession({
          alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
        });
        await run(session, harness.host);
        await session.delete().catch((error: { code?: string }) => {
          if (error.code !== 'invalid session id') {
            throw error;
          }
        });
      } finally {
        await harness.close();
      }
    }

    test('applies nothing when any one value is invalid', async () => {
      await withSession(async (session) => {
        const before = await session.getTimeouts();
        await expect(session.setTimeouts({ implicit: 5, pageLoad: -1 })).rejects.toMatchObject({ code: 'invalid argument' });
        await expect(session.setTimeouts({ implicit: 5, script: 1.5 })).rejects.toMatchObject({ code: 'invalid argument' });
        expect(await session.getTimeouts()).toEqual(before);
      });
    });

    test.each([1e300, Number.MAX_SAFE_INTEGER + 2, 0.5, '5', true])('rejects the timeout %j', async (value) => {
      await withSession(async (session) => {
        await expect(session.setTimeouts({ implicit: value as number })).rejects.toMatchObject({ code: 'invalid argument' });
      });
    });

    test('accepts a null script timeout and keeps the others', async () => {
      await withSession(async (session) => {
        await session.setTimeouts({ implicit: 7, script: null });
        expect(await session.getTimeouts()).toMatchObject({ implicit: 7, script: null });
      });
    });

    test('ends an implicit wait as soon as the session is deleted', async () => {
      await withSession(async (session, host) => {
        await session.setTimeouts({ implicit: 60_000 });
        const retrying = Promise.withResolvers<void>();
        const find = host.find.bind(host);
        jest
          .spyOn(host, 'find')
          .mockImplementationOnce(find)
          .mockImplementationOnce((...args) => {
            retrying.resolve();
            return find(...args);
          });
        const search = session.findElement('accessibility id', 'never-present');
        const settled = search.then(
          () => 'found',
          (error: { code?: string }) => error.code,
        );
        await expect(Promise.race([retrying.promise, settled])).resolves.toBeUndefined();
        await session.delete();

        expect(await settled).toBe('unknown error');
      });
    });
  });

  describe('routing', () => {
    test('answers an unknown driver-control route with unknown command', async () => {
      const harness = await createDesktopDriverTestHarness();
      try {
        const session = await createDesktopDriverClient({ url: harness.server.url }).newSession({
          alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
        });
        const body = await getJson(`${harness.server.url}/session/${session.id}/furn/nonexistent`, { expectStatus: 404 });
        expect(body.value.error).toBe('unknown command');
        await session.delete();
      } finally {
        await harness.close();
      }
    });

    test('answers /window/new with the documented unsupported operation', async () => {
      const harness = await createDesktopDriverTestHarness();
      try {
        const session = await createDesktopDriverClient({ url: harness.server.url }).newSession({
          alwaysMatch: { platformName: 'windows', 'furn:target': harness.target.id },
        });
        const body = await getJson(`${harness.server.url}/session/${session.id}/window/new`, {
          body: JSON.stringify({ type: 'tab' }),
          expectStatus: 500,
          method: 'POST',
        });
        expect(body.value.error).toBe('unsupported operation');
        await session.delete();
      } finally {
        await harness.close();
      }
    });
  });
});

type GetJsonOptions = RequestInit & {
  expectStatus?: number;
};

async function getJson(url: string, options: GetJsonOptions = {}): Promise<Record<string, any>> {
  const { expectStatus = 200, ...init } = options;
  const response = await fetch(url, {
    ...init,
    headers: init.body ? { 'Content-Type': 'application/json', ...init.headers } : init.headers,
  });
  expect(response.status).toBe(expectStatus);
  return response.json() as Promise<Record<string, any>>;
}
