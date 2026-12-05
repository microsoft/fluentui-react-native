import type { FocusEvent } from 'react-native';
import { isDesktopFocusEvent, type DesktopFocusEvent } from './event.ts';
import type { DesktopFocusState } from './types.ts';

// Only the synthetic event envelope is mocked; the extension is deliberately untrusted.
function eventWith(nativeEvent: FocusEvent['nativeEvent'] & { desktopFocus?: unknown }): FocusEvent {
  return { nativeEvent } as FocusEvent;
}

function readState(event: FocusEvent): DesktopFocusState | undefined {
  return isDesktopFocusEvent(event) ? event.nativeEvent.desktopFocus : undefined;
}

it('preserves the RN focus event and exposes native state on the same target without inferring modality', () => {
  const legacy = eventWith({ target: 7 });
  for (const state of [
    { focused: true, visibility: 'visible', windowActive: false },
    { focused: true, visibility: 'unknown', windowActive: 'unknown' },
    { focused: true, visibility: 'hidden', windowActive: true },
    { focused: false, visibility: 'hidden', windowActive: true },
  ] satisfies DesktopFocusState[]) {
    const extended: DesktopFocusEvent = { ...legacy, nativeEvent: { ...legacy.nativeEvent, desktopFocus: state } };
    expect(readState(extended)).toBe(state);
  }
  expect(readState(legacy)).toBeUndefined();
});

it('rejects partial, malformed and contradictory payloads rather than guessing visibility', () => {
  // @ts-expect-error -- A target without self-focus cannot recommend a visible focus cue.
  const contradictory: DesktopFocusState = { focused: false, visibility: 'visible', windowActive: true };
  for (const desktopFocus of [
    null,
    {},
    false,
    { focused: true, visibility: 'visible' },
    { focused: true, visibility: 'keyboard', windowActive: true },
    contradictory,
  ]) {
    expect(readState(eventWith({ target: 7, desktopFocus }))).toBeUndefined();
  }
});
