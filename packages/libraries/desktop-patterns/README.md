# Desktop patterns

**Design proposal, not an implemented or published package.** This directory plans
`@fluentui-react-native/desktop-patterns`: portable desktop interaction contracts
for implementation in React Native macOS, React Native Windows, and React Native
Win32. Focus is the first contract family.

The deliverable is types, behavioral specifications, conformance requirements,
and implementation instructions. It is not a Fluent component library, native
focus manager, React hook library, or desktop automation driver.

The central distinction is **focus visibility is an observable target state, not
another name for the last keyboard or pointer input**. Window-local input policy
can contribute to that state without becoming a requirement for every component
to reconstruct it.

Start with the [reference index](references/README.md). Implementers should read
[AGENTS.md](AGENTS.md), then the relevant contract and platform obligations.
The [implementation sequence](references/remaining-work.md) separates the first
useful focus-observation slice from confirmed asynchronous requests and guarded
cross-window restoration.

There is deliberately no package manifest, runtime entry point, native code, or
executable test suite yet. TypeScript in the references specifies proposed API
shapes; it does not declare support in any installed React Native version.
No native endpoint has been qualified against these proposed contracts.
