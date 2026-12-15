import { supportsDesktopFocusEvent, supportsRequestFocus } from './index.ts';
import type { DesktopFocusFeatureFlags } from './index.ts';

it.each([undefined, null, {}])('treats a missing flag source or getter as unsupported (%p)', (flags) => {
  expect(supportsDesktopFocusEvent(flags)).toBe(false);
  expect(supportsRequestFocus(flags, 'view')).toBe(false);
  expect(supportsRequestFocus(flags, 'textInput')).toBe(false);
});

it('advertises the event independently of the ref methods', () => {
  const flags: DesktopFocusFeatureFlags = { supportsDesktopFocusEvent: () => true };

  expect(supportsDesktopFocusEvent(flags)).toBe(true);
  expect(supportsRequestFocus(flags, 'view')).toBe(false);
  expect(supportsRequestFocus(flags, 'textInput')).toBe(false);
});

it.each([
  ['view', { supportsViewRequestFocus: () => true }, 'textInput'],
  ['textInput', { supportsTextInputRequestFocus: () => true }, 'view'],
] as const)('checks only the request flag for %s', (supported, flags, unsupported) => {
  expect(supportsRequestFocus(flags, supported)).toBe(true);
  expect(supportsRequestFocus(flags, unsupported)).toBe(false);
  expect(supportsDesktopFocusEvent(flags)).toBe(false);
});

it('does not reuse a positive result for a different renderer or host', () => {
  const enabled = { supportsDesktopFocusEvent: () => true, supportsViewRequestFocus: () => true };
  const disabled = { supportsDesktopFocusEvent: () => false, supportsViewRequestFocus: () => false };

  expect(supportsDesktopFocusEvent(enabled)).toBe(true);
  expect(supportsDesktopFocusEvent(disabled)).toBe(false);
  expect(supportsRequestFocus(enabled, 'view')).toBe(true);
  expect(supportsRequestFocus(disabled, 'view')).toBe(false);
});
