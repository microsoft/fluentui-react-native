---
id: desktop-patterns.index
kind: index
owner_paths:
  - packages/libraries/desktop-patterns
---

# Desktop patterns references

The package exports the focus event and request types, the payload guard,
and capability check helpers.
Delivery by a renderer is **proposed**, not a claim of platform support.
For usage and examples, start with the [focus user guide](../src/focus/README.md).

## Package

| ID                                | Document                                     | Read when                                                |
| --------------------------------- | -------------------------------------------- | -------------------------------------------------------- |
| `desktop-patterns.package-design` | [Package design](package-design.md)          | Establishing scope, ownership, layout, or public exports |
| `desktop-patterns.remaining-work` | [Implementation sequence](remaining-work.md) | Choosing the next independently deliverable slice        |

## Focus

| ID                                         | Document                                                    | Read when                                                                 |
| ------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| `desktop-patterns.focus`                   | [Focus references](focus/README.md)                         | Finding the behavioral contracts or implementation guidance               |
| `desktop-patterns.desktop-focus-event`     | [DesktopFocusEvent](focus/event.md)                         | Defining focus payloads, cue semantics, or native delivery                |
| `desktop-patterns.focus-requests`          | [Confirmed focus on a view ref](focus/request.md)           | Implementing imperative focus, cancellation, or outcomes                  |
| `desktop-patterns.focus-flags`             | [Focus support flags](focus/flags.md)                       | Advertising support through ReactNativeFeatureFlags or a host adapter     |
| `desktop-patterns.platform-implementation` | [Platform implementation](focus/platform-implementation.md) | Mapping the contracts to a renderer and native host                       |
| `desktop-patterns.conformance`             | [Conformance and qualification](focus/conformance.md)       | Authoring type/model/native tests or advertising a capability             |
| `desktop-patterns.research-and-decisions`  | [Research and decisions](focus/research-and-decisions.md)   | Checking source provenance, rationale, alternatives, or reciprocal review |
