import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/** Project named callbacks from a finalized desktop-test receipt; render traversal is not a callback. */
export function selectCases(family, run) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(family), 'Expected an exact Storybook family, e.g. components-button');
  assert(run.schemaVersion === 1 && run.kind === 'tests' && run.terminal === true, 'Expected a finalized desktop-test tests/run.json');
  const cases = [];
  for (const test of run.tests) {
    const attempt = test.attempts.findLast((entry) => entry.status === test.status) ?? test.attempts.at(-1);
    const { story, test: name, endpoint } = attempt?.context ?? {};
    if (!name || !story?.startsWith(`${family}--`)) continue;
    cases.push({
      story,
      name,
      endpoint,
      status: test.status,
      flaky: test.flaky,
      attempts: test.attempts.length,
      receipts: attempt.input?.receipts,
      gap: attempt.gap,
      reason: attempt.reason,
    });
  }
  return {
    runId: run.runId,
    finishedAt: run.finishedAt,
    status: run.status,
    lane: run.lane,
    runExclusions: run.selection?.excluded,
    cases,
  };
}

if (import.meta.main) {
  const [family, ...files] = process.argv.slice(2);
  assert(files.length, 'Usage: readiness:cases <story-family> <terminal run.json> ...');
  for (const file of files) console.log(JSON.stringify(selectCases(family, JSON.parse(readFileSync(file, 'utf8')))));
}
