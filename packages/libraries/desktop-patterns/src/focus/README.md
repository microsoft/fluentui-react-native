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

Pass the actual renderer's or host's `DesktopFocusFeatureFlags` reader to
the helpers. The package does not read React Native's private flags itself.
A missing reader or getter means support is not advertised.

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
| `visibility`   | Native policy recommends a cue (`'visible'`), recommends none (`'hidden'`), or can't determine it (`'unknown'`). `FocusVisibility` is not input modality or proof that a ring was drawn. |
| `windowActive` | The target's own window or input island can receive keyboard input now (`true`), cannot (`false`), or the host can't tell (`'unknown'`). App foreground state alone cannot answer this.  |

For a custom ring, derive a render state from the payload rather than the
last key or pointer event. This example returns `'fallback'` for an accessible
indicator when the native facts are incomplete, and `undefined` when the
event should not update the ring.

```ts
import type { FocusEvent } from 'react-native';
import { isDesktopFocusEvent } from '@fluentui-react-native/desktop-patterns/focus';

function ringFor(event: FocusEvent, legacyTransition?: 'focus' | 'blur') {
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
any returned ring state. The proposed `onDesktopFocusChange` callback isn't a
stock `View` prop. On supporting renderers it receives the same
`DesktopFocusEvent` as a direct, non-bubbling event. Pass it to `ringFor`
without the legacy argument to seed the ring and handle cue and activity
changes without blur/refocus. Copy the values you need during the callback;
don't retain the synthetic event. If the platform draws the ring, don't draw
a second one.

## Request focus on a host ref

`requestFocus(options?)` is a proposed imperative method on React Native
`View` and `TextInput` refs. Use the actual focusable element, such as a
composite input's inner `TextInput`, not its layout wrapper. A
[`FocusRequestTarget`](request.ts) is a host instance with the method. It
attempts ordinary local view focus and returns a `FocusRequest` immediately:
`id` is diagnostic, `cancel()` can stop work that has not committed, and
`result` is the one terminal promise.
No view tag, separate registration or native module is required.

When the request moves focus, the two options work like
[HTML FocusOptions](https://html.spec.whatwg.org/multipage/interaction.html#focusoptions):

- `focusVisible: true` requests a cue; `false` suppresses the requested cue
  except when the system requires it for accessibility. Omit it to let the
  renderer decide. This isn't a way to simulate keyboard input.
- `preventScroll: true` keeps the focus change from scrolling the element
  into view. Omit it or pass `false` to allow normal scroll-into-view behavior.

An unsupported override returns `failed` with reason `unsupported` without
moving focus or scrolling. Leave overrides out when you only need focus.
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
  focusFlags?: DesktopFocusFeatureFlags;
  onFocusResult: (result: FocusResult) => void;
}) {
  const inputRef = useRef<TextInput & Partial<FocusRequestTarget>>(null);
  const canRequestFocus = supportsRequestFocus(focusFlags, 'textInput');
  const reportResult = useRef(onFocusResult);
  useLayoutEffect(() => {
    reportResult.current = onFocusResult;
  }, [onFocusResult]);

  useEffect(() => {
    if (!shouldFocus || !canRequestFocus) return;
    const input = inputRef.current;
    if (typeof input?.requestFocus !== 'function') return;
    const request = input.requestFocus({ focusVisible: true, preventScroll: true });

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

The example requests a cue without scrolling; use these overrides only
when the renderer supports them. The effect depends on `shouldFocus` and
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
a window. A receipt describes the moment of commit; use view events for
live rendering.

For platform requirements, implementation notes and qualification cases, see
the [focus references](../../references/focus/README.md).
