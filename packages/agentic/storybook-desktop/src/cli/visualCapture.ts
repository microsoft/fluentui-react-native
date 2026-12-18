import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { release } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';

import { ArtifactManager } from '@fluentui-react-native/desktop-driver/artifacts';
import type { DesktopSessionClient } from '@fluentui-react-native/desktop-driver/client';
import type { DesktopReportWriter } from '@fluentui-react-native/desktop-test/reporting';

export type CaptureTarget = { story: string; id: string; testID: string };
type Options = { platform: string; renderer: string; prefix: string; signal: AbortSignal };
type Session = Pick<DesktopSessionClient, 'check' | 'observe' | 'capture' | 'artifact' | 'getCurrentStory'>;

export function readCapturePlan(file: string): CaptureTarget[] {
  const targets: unknown = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(targets) || !targets.length || targets.length > 4096) throw new Error('Expected 1–4096 capture targets.');
  const used = new Set<string>();
  for (const target of targets) {
    if (
      !target ||
      Object.keys(target).sort().join() !== 'id,story,testID' ||
      ![target.story, target.id, target.testID].every((value) => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,160}$/.test(value))
    ) {
      throw new Error('Expected a static capture target with story, id and testID.');
    }
    for (const key of [`${target.story}:id:${target.id}`, `${target.story}:test:${target.testID}`]) {
      if (used.has(key)) throw new Error(`Duplicate capture target: ${key}`);
      used.add(key);
    }
  }
  return targets;
}

class CaptureFailure extends Error {
  readonly geometry?: object;
  constructor(status: string, geometry?: object) {
    super(status);
    this.geometry = geometry;
  }
}

async function readElement(session: Session, target: CaptureTarget, options: Options) {
  const signal = AbortSignal.any([options.signal, AbortSignal.timeout(15_000)]);
  const call = { signal };
  const marker = await session.getCurrentStory(call);
  if (!marker || marker.storyId !== target.story || !marker.runId) throw new CaptureFailure('stale');
  async function locate(automationId: string, within?: string) {
    const { result } = await session.check({ find: { automationId, within }, expect: { visible: true }, waitMs: 1500 }, call);
    if (result.status !== 'passed' || result.search?.outcome !== 'unique' || !result.ref || !result.window) {
      throw new CaptureFailure(
        result.search?.outcome === 'multiple' ? 'ambiguous' : result.search?.outcome === 'none' ? 'missing' : 'not-visible',
      );
    }
    return { ref: result.ref, window: result.window };
  }
  async function bounds(within: string) {
    const { result } = await session.observe({ within, view: 'all', facts: ['geometry'], format: 'nodes', budget: { maxDepth: 0 } }, call);
    const node = result.nodes?.[0];
    if (!node?.rect || node.depth !== 0 || node.rect.width <= 0 || node.rect.height <= 0) throw new CaptureFailure('unmeasurable');
    return node.rect;
  }
  const root = await locate(`${options.prefix}-story-root`);
  const subject = await locate(target.testID, root.ref);
  const measure = async () => {
    const frame = await bounds(root.ref);
    const rect = await bounds(subject.ref);
    if (
      rect.x < frame.x ||
      rect.y < frame.y ||
      rect.x + rect.width > frame.x + frame.width ||
      rect.y + rect.height > frame.y + frame.height
    )
      throw new CaptureFailure('clipped', { frame, rect });
    return rect;
  };
  const stableCapture = async () => {
    // Intrinsic content can reflow its neighbours after the first native layout.
    // Retry geometry only, never a changed story, window, or element identity.
    let rect = await measure();
    for (let attempt = 0; attempt < 6; attempt++) {
      await delay(80, undefined, call);
      const before = await measure();
      if (JSON.stringify(before) !== JSON.stringify(rect)) {
        rect = before;
        continue;
      }
      const { result: image } = await session.capture({ ref: subject.ref, image: true }, call);
      const after = await session.getCurrentStory(call);
      if (
        image.scope !== 'element' ||
        image.ref !== subject.ref ||
        image.window !== root.window ||
        subject.window !== root.window ||
        !after ||
        after.storyId !== marker.storyId ||
        after.runId !== marker.runId ||
        after.previewGeneration !== marker.previewGeneration ||
        after.connectionEpoch !== marker.connectionEpoch
      )
        throw new CaptureFailure('stale');
      const current = await measure();
      if (JSON.stringify(current) === JSON.stringify(rect)) return { rect, image };
      rect = current;
    }
    throw new CaptureFailure('unstable', { rect });
  };
  const { rect, image } = await stableCapture();
  const { scaleFactor, width, height, sha256, capturedAt } = image;
  // Observation rounds to logical units. Native crops round outwards to integral pixel boundaries.
  const tolerance = Math.ceil(scaleFactor / 2) + 1;
  if (
    !(scaleFactor > 0) ||
    Math.abs(width - rect.width * scaleFactor) > tolerance ||
    Math.abs(height - rect.height * scaleFactor) > tolerance
  )
    throw new CaptureFailure('clipped', { rect, width, height, scaleFactor });
  const chunks: Buffer[] = [];
  if (image.image) chunks.push(Buffer.from(image.image, 'base64'));
  else {
    let offset = 0;
    while (offset < image.bytes) {
      const { result } = await session.artifact({ artifact: image.artifact, offset }, call);
      const bytes = Buffer.from(result.data, 'base64');
      if (!bytes.length || result.offset !== offset || result.sha256 !== sha256) throw new CaptureFailure('invalid');
      chunks.push(bytes);
      offset += bytes.length;
    }
  }
  const png = Buffer.concat(chunks);
  if (
    png.length !== image.bytes ||
    png.length < 24 ||
    png.readUInt32BE(16) !== width ||
    png.readUInt32BE(20) !== height ||
    png.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
    createHash('sha256').update(png).digest('hex') !== sha256
  )
    throw new CaptureFailure('invalid');
  return { png, metadata: { scaleFactor, width, height, sha256, capturedAt, rect, previewGeneration: marker.previewGeneration } };
}

export function captureVariations(
  targets: CaptureTarget[],
  reporter: Pick<DesktopReportWriter, 'runId' | 'root' | 'emit'>,
  options: Options,
) {
  const artifacts = new ArtifactManager(reporter.root);
  const rows = targets.map((target) => ({ ...target, status: 'not-run' }));
  const write = () =>
    artifacts.writeMetadata('capture', {
      schemaVersion: 1,
      runId: reporter.runId,
      platform: options.platform,
      renderer: options.renderer,
      arch: process.arch,
      os: release(),
      rows,
    });
  write();
  reporter.emit({ kind: 'artifact', payload: { path: 'capture.json', description: 'Native element capture results' } });
  return {
    async collect(story: string, session: Session) {
      for (const row of rows.filter((item) => item.story === story)) {
        try {
          const { png, metadata } = await readElement(session, row, options);
          const { path } = artifacts.writeScreenshot('visual', metadata.sha256, png.toString('base64'));
          Object.assign(row, metadata, { path, status: 'captured' });
        } catch (error) {
          options.signal.throwIfAborted();
          const failure = error as { code?: string; data?: { reason?: string } };
          if (error instanceof CaptureFailure) Object.assign(row, error.geometry);
          row.status =
            error instanceof CaptureFailure
              ? error.message
              : failure.data?.reason === 'content-denied'
                ? 'denied'
                : failure.code === 'unsupported operation'
                  ? 'unsupported'
                  : 'failed';
        }
      }
      write();
    },
    finish() {
      const missing = rows.filter((row) => row.status !== 'captured');
      if (missing.length) {
        const samples = missing.slice(0, 5).map(({ story, id, status }) => `${story}/${id}: ${status}`);
        throw new Error(`Incomplete capture: ${missing.length} of ${rows.length} variations; ${samples.join(', ')}. See capture.json.`);
      }
    },
  };
}
