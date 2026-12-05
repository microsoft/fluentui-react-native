# Using desktop focus

Import from `@fluentui-react-native/desktop-patterns/focus`. The package root
also exports these types and the event guard. Use **`DesktopFocusEvent`** to
render live focus state. Use **`ref.requestFocus()`** when you need to move
focus and learn whether it worked. Neither requires the other.

The package ships types and a runtime type guard. The richer view event and
the ref method are proposed renderer features; installing this package or
using React Native 0.81+ doesn't make either available. Check each separately
on the host you run in.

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

Use the ref for the real focusable element, not a layout wrapper. A
[`FocusRequestTarget`](request.ts) is a host ref with the proposed
`requestFocus(options?)` method. It attempts ordinary local view focus and
returns a `FocusRequest` immediately: `id` is diagnostic, `cancel()` can
stop work that has not committed, and `result` is the one terminal promise.
No view tag, separate registration or native module is required.

`FocusRequestOptions` defaults to native cue policy (`visibility: 'auto'`).
`'visible'` asks a supporting renderer to recommend a cue without simulating
keyboard input. An unsupported preference returns `failed` with reason
`unsupported` and doesn't move focus. If support is unknown and moving focus
matters more than the cue preference, use `auto`. `timeoutMs` sets a finite
positive integer budget; the renderer supplies a default. Invalid options
throw synchronously. The request makes one attempt on the current mount; it
doesn't wait for a future mount or retry.

```tsx
import { useEffect, useLayoutEffect, useRef } from 'react';
import { TextInput } from 'react-native';
import type { FocusRequestTarget, FocusResult } from '@fluentui-react-native/desktop-patterns/focus';

function SearchInput({ shouldFocus, onFocusResult }: { shouldFocus: boolean; onFocusResult: (result: FocusResult) => void }) {
  const inputRef = useRef<TextInput & Partial<FocusRequestTarget>>(null);
  const reportResult = useRef(onFocusResult);
  useLayoutEffect(() => {
    reportResult.current = onFocusResult;
  }, [onFocusResult]);

  useEffect(() => {
    if (!shouldFocus) return;
    const input = inputRef.current;
    const request = input?.requestFocus?.();
    if (!request) return;

    let active = true;
    void request.result.then((result) => {
      if (active && inputRef.current === input) reportResult.current(result);
    });
    return () => {
      active = false;
      request.cancel();
    };
  }, [shouldFocus]);

  return <TextInput ref={inputRef} />;
}
```

The effect runs when `shouldFocus` changes, not when the parent replaces its
callback. A mounted ref or a React effect alone doesn't establish native
readiness. For example, when a newly presented container exposes a native
ready callback, request focus after it signals readiness instead of retrying
on a timer. The optional call checks support; it doesn't add the method to an
ordinary `TextInput`. On older hosts, call `ref.focus()` only as an explicit
fallback when no verdict is required. Cancellation cannot undo committed
focus. Ignore a late reply if the operation was disposed or the ref changed.

### Interpret the result

| `FocusResult.status` | How to use it                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `focused`            | The view owned local focus at native commit. `effect: 'focused'` means it newly gained focus; `none` or `changed` means it already had focus. For example, `changed` can mean its cue changed. |
| `refused`            | Native attempted focus but didn't grant it to this view. The effect can be `none` or `changed`; the attempt may have changed another responder.                                                |
| `failed`             | The request was prevented from taking effect. Read `reason` (a `FocusFailureReason`), such as `not-mounted`, `not-ready`, `host-blocked`, or `cancelled`.                                      |
| `indeterminate`      | No reliable verdict arrived. Read the `FocusIndeterminateReason`; there is no effect claim. Don't retry automatically or assume nothing changed.                                               |

`FocusEffect` describes **what the request changed**, not whether the window
is active. Success can report `state.windowActive: false` or `'unknown'` when
local focus is verified. For example, an inactive AppKit window can change
its first responder without coming to the foreground. Setting a preferred
Tab stop alone is not focus, and this method does not explicitly activate
a window. A receipt describes the moment of commit; use view events for
live rendering.

For platform requirements, implementation notes and qualification cases, see
the [focus references](../../references/focus/README.md).
