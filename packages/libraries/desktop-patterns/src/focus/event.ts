import type { FocusEvent } from 'react-native';
import type { DesktopFocusState } from './types.ts';

/** Additive to RN's FocusEvent (also used for blur); stock events need not contain desktopFocus. */
export type DesktopFocusEvent = FocusEvent & {
  readonly nativeEvent: { readonly desktopFocus: DesktopFocusState };
};

/** Checks the payload of this event, not the capabilities of the platform or window. */
export function isDesktopFocusEvent(event: FocusEvent): event is DesktopFocusEvent {
  const data = event.nativeEvent;
  if (!('desktopFocus' in data)) return false;
  const state = data.desktopFocus;
  if (typeof state !== 'object' || state === null || !('focused' in state) || !('visibility' in state) || !('windowActive' in state)) {
    return false;
  }
  return (
    (typeof state.windowActive === 'boolean' || state.windowActive === 'unknown') &&
    (state.focused === false
      ? state.visibility === 'hidden'
      : state.focused === true && (state.visibility === 'visible' || state.visibility === 'hidden' || state.visibility === 'unknown'))
  );
}
