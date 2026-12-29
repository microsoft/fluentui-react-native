# Using desktop focus

Import from `@fluentui-react-native/desktop-patterns/focus`. The package root
also exports these types and helpers. Use **`DesktopFocusEvent`** to
render live focus state. Use **`ref.requestFocus()`** on a `View` or `TextInput`
when you need to move focus and learn whether it worked. Neither requires the other.

The package ships types and small JavaScript helpers. The richer view event and
the ref method are proposed renderer features; installing this package or
using React Native 0.81+ doesn't make either available. Check each separately
on the host you run in.

## Check renderer support

Pass the renderer's public `DesktopFocusFeatureFlags` **value** to the helpers.
For example, in an app's `.macos.ts` adapter built against the proposed
[macOS implementation](https://github.com/microsoft/react-native-macos/pull/3243):

```ts
import { DesktopFocusFeatureFlags as flags } from 'react-native-macos';
import { supportsDesktopFocusEvent, supportsRequestFocus } from '@fluentui-react-native/desktop-patterns/focus';

export function readFocusSupport() {
  return {
    events: supportsDesktopFocusEvent(flags),
    view: supportsRequestFocus(flags, 'view'),
    textInput: supportsRequestFocus(flags, 'textInput'),
  };
}
```

The Fluent export of `DesktopFocusFeatureFlags` is a type, not a reader.
For a host without the public export, pass `undefined` instead. A missing
reader or getter means support is not advertised. Never import private RN
flags or infer support from the RN version.

- Use `supportsDesktopFocusEvent(flags)` before passing
  `onDesktopFocusChange`. Still use `isDesktopFocusEvent(event)` to narrow
  each focus or blur event before reading its desktop payload.
- Use `supportsRequestFocus(flags, 'view')` for `View` refs and
  `supportsRequestFocus(flags, 'textInput')` for `TextInput` refs. Check the
  mounted ref for the method before calling it. The flag does not promise
  support for particular request options or a successful result.

See the [flag contract](../../references/focus/flags.md) for renderer integration.

## Read focus state and render a cue

[`DesktopFocusEvent`](event.ts) adds `nativeEvent.desktopFocus` to a React
Native focus or blur event. Use `isDesktopFocusEvent()` to check for that
payload. The shared [`DesktopFocusState`](types.ts) answers three different
questions:

| Field          | What it tells you                                                                                                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `focused`      | The logical target itself owns focus in its window or input island. A focused descendant or an assistive-technology cursor does not count. A non-key window can retain its focused view. |
| `visibility`   | Native policy recommends a focus indicator (`'visible'`), recommends none (`'hidden'`), or the recommendation is indeterminate (`'unknown'`).                                            |
| `windowActive` | Keyboard input routes to the target's window or input island (`true`), routes elsewhere (`false`), or the host can't tell (`'unknown'`).                                                 |

`windowActive` describes keyboard routing, not local focus ownership or app
foreground state. On macOS it maps to the target's `NSWindow.isKeyWindow`:
a non-key window can retain its first responder. On Windows, two child
windows can share the active top-level window while only one receives keys.
An **input island** is an embedded region with its own keyboard routing.

`FocusVisibility` is the type of `desktopFocus.visibility`. It describes
the actual recommendation, not the `focusVisible` request preference, input
modality, who draws the indicator, or whether it was drawn.

For a custom focus indicator, derive a render state from the payload rather than the
last key or pointer event. This example returns `'fallback'` for an accessible
indicator when the native facts are incomplete, and `undefined` when the
event should not update the indicator.

```ts
import type { FocusEvent } from 'react-native';
import { isDesktopFocusEvent } from '@fluentui-react-native/desktop-patterns/focus';

function indicatorFor(event: FocusEvent, legacyTransition?: 'focus' | 'blur') {
  if (event.target !== event.currentTarget) return; // A child's event isn't self-focus.
  if (!isDesktopFocusEvent(event)) {
    if (legacyTransition === 'focus') return 'fallback';
    if (legacyTransition === 'blur') return 'none';
    return;
  }

  const { focused, visibility, windowActive } = event.nativeEvent.desktopFocus;
  if (!focused || visibility === 'hidden' || windowActive === false) return 'none';
  return visibility === 'visible' && windowActive === true ? 'active' : 'fallback';
}
```

In `onFocus` and `onBlur`, pass the corresponding legacy transition and apply
any returned indicator state. The proposed `onDesktopFocusChange` callback isn't a
stock `View` prop. On supporting renderers it receives the same
`DesktopFocusEvent` as a direct, non-bubbling event. Pass it to `indicatorFor`
without the legacy argument to seed the indicator and handle cue and activity
changes without blur/refocus. Copy the values you need during the callback;
don't retain the synthetic event. If the platform draws the indicator, don't draw
a second one.

## Request focus on a host ref

`requestFocus(options?)` is a proposed imperative method on React Native
`View` and `TextInput` refs. Use the actual focusable element, such as a
composite input's inner `TextInput`, not its layout wrapper. A
[`FocusRequestTarget`](request.ts) is a host instance with the method. It
attempts ordinary local view focus and returns a `FocusRequest` immediately:
`id` is diagnostic, `cancel()` can stop work that has not committed, and
`result` is the one terminal promise. Use `request.result.then(...)`, not
`requestFocus().then(...)`, so cleanup can cancel pending work via the handle.
No view tag, separate registration or native module is required.

The two options take their names from
[HTML FocusOptions](https://html.spec.whatwg.org/multipage/interaction.html#focusoptions):

- `focusVisible` is a preference for a visible (`true`) or hidden (`false`)
  focus indicator. Omit it for native policy. A renderer can honor the
  preference, document that native policy decides (macOS accepts both values
  and defers to AppKit), or reject an unsupported override with `failed` /
  `unsupported` before mutation. Required accessibility indicators take
  precedence. Read `state.visibility` on a focused receipt for the actual
  recommendation.
- `preventScroll: true` **requires** suppression of scrolling caused by the
  request, including in ancestor containers. Otherwise the request must fail
  with `unsupported` before moving focus or scrolling. Omission or `false`
  allows normal platform behavior; it doesn't guarantee a scroll.

An explicit `undefined` means omission for any option.
Neither option reapplies a cue or scrolls when the view already has focus.
`timeoutMs` sets a finite positive integer budget; the renderer supplies a
default. Invalid options throw synchronously. The request makes one attempt
on the current mount; it doesn't wait for a future mount or retry.

```tsx
import { useEffect, useLayoutEffect, useRef } from 'react';
import { TextInput } from 'react-native';
import { supportsRequestFocus } from '@fluentui-react-native/desktop-patterns/focus';
import type { DesktopFocusFeatureFlags, FocusRequestTarget, FocusResult } from '@fluentui-react-native/desktop-patterns/focus';

function SearchInput({
  shouldFocus,
  focusFlags,
  onFocusResult,
}: {
  shouldFocus: boolean;
  focusFlags?: DesktopFocusFeatureFlags | undefined;
  onFocusResult: (result: FocusResult) => void;
}) {
  const inputRef = useRef<TextInput & { requestFocus?: FocusRequestTarget['requestFocus'] | undefined }>(null);
  const canRequestFocus = supportsRequestFocus(focusFlags, 'textInput');
  const reportResult = useRef(onFocusResult);
  useLayoutEffect(() => {
    reportResult.current = onFocusResult;
  }, [onFocusResult]);

  useEffect(() => {
    if (!shouldFocus || !canRequestFocus) return;
    const input = inputRef.current;
    if (typeof input?.requestFocus !== 'function') return;
    const request = input.requestFocus();

    let active = true;
    void request.result.then((result) => {
      if (active && inputRef.current === input) reportResult.current(result);
    });
    return () => {
      active = false;
      request.cancel();
    };
  }, [shouldFocus, canRequestFocus]);

  return <TextInput ref={inputRef} />;
}
```

The example leaves both overrides out for portability. Only the ref shape
makes the method optional; `FocusRequestTarget` requires it. The effect depends on `shouldFocus` and
advertised support, not on the callback's identity. A mounted ref or a React effect
alone doesn't establish native readiness. For example, when a newly presented
container exposes a native ready callback, request focus after it signals
readiness instead of retrying on a timer. The capability and ref checks don't
add the method to an ordinary `TextInput`. On older hosts, call `ref.focus()`
only as an explicit fallback when no verdict is required. Cancellation cannot undo committed
focus. Ignore a late reply if the operation was disposed or the ref changed.

### Interpret the result

| `FocusResult.status` | How to use it                                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `focused`            | The view owned local focus at native commit. `effect: 'focused'` means it newly gained focus; `none` or `changed` means it already had focus.             |
| `refused`            | Native attempted focus but didn't grant it to this view. The effect can be `none` or `changed`; the attempt may have changed another responder.           |
| `failed`             | The request was prevented from taking effect. Read `reason` (a `FocusFailureReason`), such as `not-mounted`, `not-ready`, `host-blocked`, or `cancelled`. |
| `indeterminate`      | No reliable verdict arrived. Read the `FocusIndeterminateReason`; there is no effect claim. Don't retry automatically or assume nothing changed.          |

`FocusEffect` describes **what the request changed**, not whether the window
is active. Success can report `state.windowActive: false` or `'unknown'` when
local focus is verified. For example, an inactive AppKit window can change
its first responder without coming to the foreground. Setting a preferred
Tab stop alone is not focus, and this method does not explicitly activate
a window. A receipt describes the original operation, not current state.
`not-ready` means the target was live but not yet ready for native focus;
`not-mounted` means it was detached or replaced. Detaching after a native
`not-ready` verdict does not change it. Use view events for live rendering.

For platform requirements, implementation notes and qualification cases, see
the [focus references](../../references/focus/README.md).
