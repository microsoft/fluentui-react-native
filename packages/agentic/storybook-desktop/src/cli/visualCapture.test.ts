import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { captureVariations, readCapturePlan } from './visualCapture.js';

const target = { story: 'components-button--overview', id: 'primary', testID: 'button-primary' };
const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAADUlEQVQImWP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==',
  'base64',
);
const sha256 = createHash('sha256').update(png).digest('hex');
let root: string;
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'storybook-capture-'));
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

test('rejects ambiguous, dynamic or empty plans before any app work', () => {
  const file = path.join(root, 'plan.json');
  for (const plan of [[], [target, target], [{ ...target, unknown: true }], [{ ...target, testID: '../root' }]]) {
    fs.writeFileSync(file, JSON.stringify(plan));
    expect(() => readCapturePlan(file)).toThrow();
  }
});

test.each(['captured', 'ambiguous', 'clipped', 'stale', 'invalid', 'denied', 'reflow', 'unstable'])(
  'records %s without substituting a window capture',
  async (status) => {
    const reporter = { root, runId: 'one', emit: jest.fn() };
    const batch = captureVariations([target], reporter, {
      platform: 'macos',
      renderer: 'fabric',
      prefix: 'fixture',
      signal: new AbortController().signal,
    });
    let generation = 0;
    let measurements = 0;
    const session = {
      getCurrentStory: async () => ({ storyId: target.story, runId: 'story', previewGeneration: status === 'stale' ? ++generation : 1 }),
      check: async ({ find }: { find: { automationId: string } }) => ({
        result: {
          ref: find.automationId,
          window: 'w',
          status: 'passed',
          search: { outcome: status === 'ambiguous' ? 'multiple' : 'unique' },
        },
      }),
      observe: async ({ within }: { within: string }) => {
        const cell = within === target.testID;
        if (cell) measurements++;
        const x =
          status === 'clipped'
            ? 4
            : status === 'unstable'
              ? measurements % 2
              : status === 'reflow'
                ? Math.min(2, Math.floor(measurements / 2))
                : 0;
        return { result: { nodes: [{ depth: 0, rect: { x: cell ? x : 0, y: 0, width: cell ? 1 : 4, height: 1 } }] } };
      },
      capture: jest.fn(async () => {
        if (status === 'denied') throw Object.assign(new Error('denied'), { data: { reason: 'content-denied' } });
        return {
          result: {
            ref: target.testID,
            window: 'w',
            scope: 'element',
            width: 1,
            height: 1,
            bytes: png.length,
            sha256,
            scaleFactor: 1,
            artifact: 'a1',
          },
        };
      }),
      artifact: async ({ offset }: { offset: number }) => ({
        result: {
          offset,
          sha256,
          data: png
            .subarray(offset, offset + 24)
            .toString('base64')
            .replace(/^./, status === 'invalid' ? '!' : '$&'),
        },
      }),
    };
    await batch.collect(target.story, session as unknown as Parameters<typeof batch.collect>[1]);
    const row = JSON.parse(fs.readFileSync(path.join(root, 'capture.json'), 'utf8')).rows[0];
    expect(row.status).toBe(status === 'reflow' ? 'captured' : status);
    if (status === 'ambiguous' || status === 'clipped' || status === 'unstable') expect(session.capture).not.toHaveBeenCalled();
    else expect(session.capture).toHaveBeenCalledWith({ ref: target.testID, image: true }, expect.anything());
    if (status === 'stale') expect(session.capture).toHaveBeenCalledTimes(1);
    if (status === 'reflow') {
      expect(session.capture).toHaveBeenCalledTimes(2);
      expect(row.rect.x).toBe(2);
    }
    if (row.status === 'captured') {
      batch.finish();
      expect(fs.readFileSync(path.join(root, row.path))).toEqual(png);
    } else {
      expect(() => batch.finish()).toThrow('Incomplete capture');
      expect(row.path).toBeUndefined();
    }
  },
);
