# Desktop patterns agent instructions

This workspace publishes desktop contract types and small portable helpers,
starting with focus. It does not own native implementations or component policy.
Start at the [package README](README.md). Use the [focus user guide](src/focus/README.md)
for public API usage and the [reference index](references/README.md) for
behavioral contracts and implementation work.

## Invariants

- Treat every API as proposed until its implementation and qualification gates
  have been met. Do not infer native support from TypeScript, exports, mocks, or
  another renderer's results.
- Keep target focus, focus visibility, input modality, window
  activity, and assistive-technology focus distinct.
- Native adapters report authoritative state and correlated outcomes. Never
  fabricate focus success, substitute a delay for readiness, or silently turn
  unknown visibility into pointer focus.
- Keep native identity opaque and scoped to the endpoint, surface, window, and
  mount lifetime. Never expose OS handles or a process-global numeric-tag API.
- Requests are bound to a live host ref and do not explicitly activate a window
  or application. Do not require window activity to confirm local focus.
  Cancellation is not rollback; stale work cannot move a replacement target.
- Preserve existing `ref.focus(): void` behavior during additive adoption. Do not
  remove FURN workarounds until their exact replacement has native evidence.
- Mirror `src/<family>/<api>.ts` in `references/<family>/<api>.md`. Keep each
  API's tests beside its source and share family types in `types.ts`.
  Only explicit package exports are public.
- Keep consumer examples and compatibility advice in `src/<family>/README.md`.
  Link to them from the references; keep normative behavior, platform
  requirements, and qualification in `references/<family>/`.
- Use core React Native peer types only. Do not import fork-specific types,
  add React hooks, or depend on Fluent themes, components, native-core, or
  automation packages. A helper may read an event; it may not invent native state.
- Package references are the behavioral authority. Record rationale and rejected
  alternatives with the decision, and unresolved implementation work in
  [remaining work](references/remaining-work.md).
- Do not copy private source bodies, host internals, or raw review transcripts
  into this public package. Historical Office research is not current Office
  qualification.

## Working here

| Task                                                   | Read                                                                                                  |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Consume the focus APIs or change their usage examples  | [Focus user guide](src/focus/README.md)                                                               |
| Change ownership, public entry points, or dependencies | [Package design](references/package-design.md)                                                        |
| Change the public RN event or its narrowing helper     | [DesktopFocusEvent proposal](references/focus/event.md)                                               |
| Change view requests, cancellation, or results         | [Confirmed focus requests](references/focus/request.md)                                               |
| Advertise renderer or host support                     | [Focus support flags](references/focus/flags.md)                                                      |
| Implement a native endpoint                            | [Platform implementation](references/focus/platform-implementation.md), then the applicable contracts |
| Implement tests or claim support                       | [Conformance](references/focus/conformance.md)                                                        |
| Revisit evidence or design decisions                   | [Research and decisions](references/focus/research-and-decisions.md)                                  |

## Validation

For source changes, run `yarn format`, `yarn build`, `yarn lint`, and `yarn test`
from this workspace. Check documentation links and use `yarn pack --dry-run`
to verify that guides, references, source, JavaScript and declarations ship
together. Keep dev and peer dependencies aligned (`yarn rnx-align-deps` from
the repository root); add a changeset for published changes. Follow the root
final validation rules. Type and helper tests do not qualify native behavior:
use separate evidence per endpoint as described in [conformance](references/focus/conformance.md).
