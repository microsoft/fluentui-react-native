---
id: desktop-patterns.focus
kind: index
owner_paths:
  - packages/libraries/desktop-patterns/src/focus
---

# Focus references

Start with the [focus user guide](../../src/focus/README.md) for imports,
examples, and compatibility. The [public `/focus` entry point](../../src/focus/index.ts)
has two behavioral contracts:

- [`DesktopFocusEvent`](event.md) defines the native focus payload,
  recommendation, and update semantics.
- [`FocusRequest`](request.md) defines native confirmation, cancellation
  and result guarantees for an explicit attempt on a host ref.

The view event and ref method each require renderer support. Use the
[support flags](flags.md) to advertise them independently. Importing the
package does not install either one.

For native work, read the [platform implementation guide](platform-implementation.md)
and [conformance cases](conformance.md). The [research and decisions](research-and-decisions.md)
explain why the contracts separate native visibility, window activity, and input modality.
