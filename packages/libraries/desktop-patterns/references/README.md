---
id: desktop-patterns.index
kind: index
owner_paths:
  - packages/libraries/desktop-patterns
---

# Desktop patterns references

All contracts are **proposed**. Requirement identifiers describe the intended
observable behavior, not currently shipped platform support.

| ID                                         | Document                                                 | Read when                                                                 |
| ------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------- |
| `desktop-patterns.package-design`          | [Package design](package-design.md)                      | Establishing scope, ownership, layering, or future exports                |
| `desktop-patterns.focus-observation`       | [Focus observation and visibility](focus-observation.md) | Implementing target state, event payloads, or focus-visible behavior      |
| `desktop-patterns.focus-requests`          | [Confirmed focus requests](focus-requests.md)            | Implementing asynchronous focus, readiness, cancellation, or outcomes     |
| `desktop-patterns.cross-window-focus`      | [Cross-window focus](cross-window-focus.md)              | Implementing owned-window transfer or guarded restoration                 |
| `desktop-patterns.platform-implementation` | [Platform implementation](platform-implementation.md)    | Mapping the contracts to a renderer and native host                       |
| `desktop-patterns.conformance`             | [Conformance and qualification](conformance.md)          | Authoring type/model/native tests or advertising a capability             |
| `desktop-patterns.research-and-decisions`  | [Research and decisions](research-and-decisions.md)      | Checking source provenance, rationale, alternatives, or reciprocal review |
| `desktop-patterns.remaining-work`          | [Implementation sequence](remaining-work.md)             | Choosing the next independently deliverable slice                         |

Read [package design](package-design.md) first. Observation is the foundation;
confirmed requests and cross-window focus are separately negotiated extensions.
Tests implement the contracts, not the other way around.
