# Desktop patterns agent instructions

This directory owns a proposed platform-neutral desktop contract package, starting
with focus. It does not own native implementations or component policy.
Read the [user guide](README.md) and [reference index](references/README.md).

## Invariants

- Treat every API as proposed until its implementation and qualification gates
  have been met. Do not infer native support from TypeScript, exports, mocks, or
  another renderer's results.
- Keep target focus, focus-within, focus visibility, input modality, window
  activity, and assistive-technology focus distinct.
- Native adapters report authoritative state and correlated outcomes. Never
  fabricate focus success, substitute a delay for readiness, or silently turn
  unknown visibility into pointer focus.
- Keep native identity opaque and scoped to the endpoint, surface, window, and
  mount lifetime. Never expose OS handles or a process-global numeric-tag API.
- Default focus operations must not activate another application or an unrelated
  window. Cancellation is not rollback; stale work cannot move a replacement
  target.
- Preserve existing `ref.focus(): void` behavior during additive adoption. Do not
  remove FURN workarounds until their exact replacement has native evidence.
- Keep this package independent of React, React Native forks, Fluent themes,
  components, native-core, and production automation tools. Native behavior
  remains in platform implementations; component choices remain in consumers.
- Package references are the behavioral authority. Record rationale and rejected
  alternatives with the decision, and unresolved implementation work in
  [remaining work](references/remaining-work.md).
- Do not copy private source bodies, host internals, or raw review transcripts
  into this public package. Historical Office research is not current Office
  qualification.

## Working here

| Task                                                   | Read                                                                                            |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Change ownership, public entry points, or dependencies | [Package design](references/package-design.md)                                                  |
| Change event or focus-visible semantics                | [Focus observation](references/focus-observation.md)                                            |
| Change request settlement or cancellation              | [Focus requests](references/focus-requests.md)                                                  |
| Change window transfer or restoration                  | [Cross-window focus](references/cross-window-focus.md)                                          |
| Implement a native endpoint                            | [Platform implementation](references/platform-implementation.md), then the applicable contracts |
| Implement tests or claim support                       | [Conformance](references/conformance.md)                                                        |
| Revisit evidence or design decisions                   | [Research and decisions](references/research-and-decisions.md)                                  |

## Validation

For this documentation-only proposal, check formatting, links, reference metadata,
and consistency of types, requirements, and scenarios. No package-local scripts
exist yet; do not claim to have run them.

Before introducing a workspace, follow the package creation gate in
[remaining work](references/remaining-work.md), declare its scripts, and run those
scripts through the owning workspace. Native implementations need their own
builds, real focus/input evidence, and separate endpoint/renderer results.
Repository instruction changes also follow the root final-validation rules.
