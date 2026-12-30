---
id: desktop-patterns.package-design
kind: instruction-reference
owner_paths:
  - packages/libraries/desktop-patterns
---

# Package design

## Status and purpose

`@fluentui-react-native/desktop-patterns` provides shared desktop
semantics before implementations diverge further across the three React Native
desktop platforms. The namespace identifies the incubation repository, not a
dependency on Fluent styling or a claim of upstream acceptance.

The first family covers native focus state and visibility on view events, and
confirmed requests on a mounted view ref. Keyboard navigation, popup
presentation and restoration, selection, and modal isolation are not
features of these APIs.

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

## Package layout and dependencies

Keep one source and reference directory per pattern family. The
[event source](../src/focus/event.ts) and its [behavioral proposal](focus/event.md)
sit alongside the request contract. The event and request share
[state types](../src/focus/types.ts), and their tests live beside the source.
Use sibling family directories for future patterns. The family
[README](../src/focus/README.md) explains how to consume the API;
`references/` owns normative behavior, rationale, implementation and qualification.
TypeScript owns the declarations. The root and `/focus` export the focus
event, the [focus request types](focus/request.md), and side-effect-free
[support checks](focus/flags.md).
The request is an additive host-instance method, not a separate native module.

React Native is a peer, not a bundled runtime. Align-deps builds against the
repository's 0.81 development profile (with React and its types) and includes
the 0.81.0-and-later event API floor in the production peer range. This floor
describes the RN event envelope, not delivery of desktop fields. No desktop
fork, React hook, theme or registry is required by the helper. TypeScript emits
the JS and declarations into `lib/`; Metro's `react-native` condition selects
the same API in `src/`. Platform renderers own the host method, native command,
and completion transport. The TypeScript contract does not patch stock refs
or prescribe a wire format.

Forks can implement the semantics with their own native/TypeScript declarations
and use this package as a development-time conformance input. If a fork's published declarations import
these types, it must publish a resolvable dependency on this package: `import
type` erases JavaScript, not a consumer's `.d.ts` resolution requirement.
Never require runtime package-instance identity or `instanceof` across bundles,
and do not augment stock React Native props globally from this package.

A future `/testing` subpath needs demonstrated runner-neutral reuse by two
endpoints. Do not publish a fake focus backend as a production fallback.

## Compatibility

Installing new declarations cannot upgrade an old native binary. Read the
host's advertised support, verify the view payload and the ref method at use
time, and do not infer support from the platform name or RN version.
Existing `ref.focus(): void`, focus/blur
handlers, and native ring defaults remain compatible. The new method returns
a request handle, not a new return type for `focus()`.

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

The [implementation sequence](remaining-work.md) puts native view events
first, then confirmed focus requests.
