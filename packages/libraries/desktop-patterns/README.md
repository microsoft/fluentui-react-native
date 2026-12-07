# Desktop patterns

`@fluentui-react-native/desktop-patterns` provides TypeScript contracts and
small helpers for desktop React Native. It targets React Native **0.81 and
later** and does not install a native module, a desktop fork, or a focus manager.

Start with the [focus user guide](src/focus/README.md) for
`DesktopFocusEvent`, the event payload guard, and the proposed imperative
`requestFocus()` method on React Native `View` and `TextInput` refs.
The guide covers custom focus cues, confirmed results and cancellation,
and how to handle hosts that only offer legacy focus APIs.

For behavioral contracts and platform implementation, see the
[reference index](references/README.md). Contributors should start with
[AGENTS.md](AGENTS.md).
