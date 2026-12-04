---
id: desktop-patterns.package-design
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Package design

## Status and purpose

This is a documentation-only design for
`packages/libraries/desktop-patterns`, with proposed npm identity
`@fluentui-react-native/desktop-patterns`. It establishes shared desktop
semantics before implementations diverge further across the three React Native
desktop platforms. The namespace identifies the incubation repository, not a
dependency on Fluent styling or a claim of upstream acceptance.

The first family covers observing focus and its visibility, confirmed focus
requests, and narrowly scoped owned-window transfer/restoration. Keyboard
navigation, popup presentation, selection, and modal isolation are adjacent
contracts, not implicit features of this family.

## Ownership

| Layer                                | Owns                                                                                                   | Does not own                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Desktop patterns                     | Type vocabulary, event/state semantics, requirements, conformance cases, agent instructions            | Native registrations, renderer internals, theme or component policy |
| React Native/platform implementation | Live target resolution, native focus state, event production, request arbitration and window authority | Fluent roles, selection, popup dismissal policy                     |
| Application/Office host              | Authorized roots/windows, provider availability, embedding and activation restrictions                 | A different meaning of advertised contract outcomes                 |
| FURN framework-base                  | React refs, subscriptions, handler composition and compatibility adapters                              | Guessing successful native focus                                    |
| FURN design/components               | Styling, ring renderer, owner-specific entry/restoration and selection                                 | Inferring portable visibility solely from captured keys/pointers    |
| Test runner                          | Driving fixtures and recording native evidence                                                         | Production focus authority or automatic support claims              |

An application or platform can implement these contracts without depending on
the rest of FURN. Production code must not depend on desktop-driver,
desktop-test, Storybook, or a test-only conformance harness.

Native-core can prototype a demonstrated gap, but the long-term implementation
belongs in the React Native platform/renderer or its authorized host. This
proposal does not relocate existing native-core code.

## Package shape after approval

The first executable workspace should contain only:

```text
desktop-patterns/
  AGENTS.md
  README.md
  package.json
  tsconfig.json
  src/
    focus.ts
    focus.types.test.ts
  testing/
    scenarios/
    model/
  references/
```

The proposed public subpath is
`@fluentui-react-native/desktop-patterns/focus`. It exports named types only:
no React hooks, side effects, platform imports, global registries, or native
feature detection. No root runtime facade is needed. A later
`@fluentui-react-native/desktop-patterns/testing` subpath may expose a small
runner-neutral test protocol if at least two platform implementations can use
it. Do not publish a fake backend as a production focus fallback.

Keep the initial package free of runtime dependencies and React/React Native
peer requirements. A TypeScript-only contract must not force three conflicting
fork type universes into one compilation. Host refs, native commands, and
codegen-compatible wire structures are projected by platform-owned adapters;
the logical interfaces here are not directly a React Native codegen schema.

Forks can implement the semantics with their own native/TypeScript declarations
and use this package as a development-time conformance input. An adapter can
normalize those declarations to the branded logical types after validating
native authority. Alternatively, if a fork's published declarations import
these types, it must publish a resolvable dependency on this package: `import
type` erases JavaScript, not a consumer's `.d.ts` resolution requirement.
Never require runtime package-instance identity or `instanceof` across bundles,
and do not augment stock React Native props globally from this package.

Use explicit named type exports, not wildcard barrels. Include the Markdown
contracts and instructions in the eventual tarball. Add the root TypeScript
project reference, workspace validation, package-guidance registration,
publishing checks, and changeset only when creating the actual workspace.

## Compatibility and protocol evolution

Semver versions the package. A negotiated focus protocol version identifies
native agreement; installing new declarations cannot upgrade an old native
binary. Capabilities are scoped to a concrete endpoint/session and invalidated
with its lifetime. A platform name or React Native version is not a capability.

Start protocol version 1 only when the first slice is implemented. Breaking
event ordering, identity, terminal outcomes, or visibility semantics requires a
protocol change, not a silent adapter heuristic. Add optional extensions
independently rather than advertising one broad `supportsDesktopFocus` flag.
The concrete handshake is specified with the
[focus contracts](focus-requests.md#capability-negotiation); observation-only
endpoints do not need to implement requests.

Existing `ref.focus(): void`, existing focus/blur handlers, and native ring
defaults remain compatible. Rich observations can be an additive event payload
or an adapter subscription. Promise-returning requests are a new operation,
not a changed return type for legacy `focus()`.

## Explicit non-goals

- A process-wide focus manager or arbitrary access to another application's
  windows, native handles, or accessibility tree.
- A mandatory keyboard-versus-pointer policy, DOM/CSS emulation, Fluent ring
  geometry, or mandatory React provider.
- A complete FocusZone, spatial/tab navigation engine, popup API, modal
  accessibility isolation, or active-descendant abstraction.
- Moving assistive-technology focus under the keyboard-focus contract.
- Standardizing Office runtime sharing, bundles, feature identity, or service
  injection.
- Claiming mobile/TV support from desktop evidence. The vocabulary should allow
  later adoption, but those endpoints require their own design and qualification.

The [implementation sequence](remaining-work.md) is deliberately gated so
observation and focus visibility can ship before cross-window services.
