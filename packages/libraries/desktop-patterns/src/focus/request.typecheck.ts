import type { NativeMethods } from 'react-native';
import type { DesktopFocusState, FocusRequest, FocusRequestTarget, FocusResult } from './index.ts';

type Assert<T extends true> = T;
type LegacyFocus = Pick<NativeMethods, 'focus'>;
type FocusedState = Extract<FocusResult, { status: 'focused' }>['state'];
type LocalFocus = { focused: true; windowActive: false | 'unknown'; visibility: 'visible' };

export type FocusRequestContract = [
  Assert<LegacyFocus extends FocusRequestTarget ? false : true>,
  Assert<FocusRequest extends PromiseLike<FocusResult> ? false : true>,
  Assert<FocusedState extends DesktopFocusState & { focused: true } ? true : false>,
  Assert<DesktopFocusState['windowActive'] extends FocusedState['windowActive'] ? true : false>,
  Assert<
    { status: 'focused'; effect: 'focused'; state: { focused: false; visibility: 'hidden'; windowActive: true } } extends FocusResult
      ? false
      : true
  >,
  Assert<{ status: 'focused'; effect: 'focused'; state: LocalFocus } extends FocusResult ? true : false>,
  Assert<{ status: 'focused'; effect: 'none' | 'changed'; state: LocalFocus } extends FocusResult ? true : false>,
  Assert<{ status: 'refused'; effect: 'focused' } extends FocusResult ? false : true>,
  Assert<{ status: 'failed'; effect: 'none'; reason: 'cancelled' } extends FocusResult ? true : false>,
  Assert<{ status: 'failed'; effect: 'none'; reason: 'host-blocked' } extends FocusResult ? true : false>,
  Assert<{ status: 'failed'; effect: 'none'; reason: 'inactive-owner' } extends FocusResult ? false : true>,
  Assert<{ status: 'failed'; effect: 'none' } extends FocusResult ? false : true>,
  Assert<{ status: 'failed'; effect: 'none'; reason: 'transport-lost' } extends FocusResult ? false : true>,
  Assert<{ status: 'indeterminate'; effect: 'none'; reason: 'transport-lost' } extends FocusResult ? false : true>,
];
