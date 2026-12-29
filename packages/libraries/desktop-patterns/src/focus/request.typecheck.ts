import type { NativeMethods, TextInput, View } from 'react-native';
import type { DesktopFocusState, FocusRequest, FocusRequestTarget, FocusResult } from './index.ts';

type Assert<T extends true> = T;
type LegacyFocus = Pick<NativeMethods, 'focus'>;
type FocusedState = Extract<FocusResult, { status: 'focused' }>['state'];
type LocalFocus = { focused: true; windowActive: false | 'unknown'; visibility: 'visible' };
type Options = NonNullable<Parameters<FocusRequestTarget['requestFocus']>[0]>;

// Model the macOS declarations independently, without a fork dependency.
type RendererOptions = {
  readonly focusVisible?: boolean | undefined;
  readonly preventScroll?: boolean | undefined;
  readonly timeoutMs?: number | undefined;
};
type RendererRef<T> = T & { requestFocus?: ((options?: RendererOptions) => FocusRequest) | undefined };
type ConsumerRef<T> = T & { requestFocus?: FocusRequestTarget['requestFocus'] | undefined };

export type FocusRequestContract = [
  Assert<RendererRef<View> extends ConsumerRef<View> ? true : false>,
  Assert<RendererRef<TextInput> extends ConsumerRef<TextInput> ? true : false>,
  Assert<ConsumerRef<View> extends FocusRequestTarget ? false : true>,
  Assert<RendererOptions extends Options ? true : false>,
  Assert<Options extends RendererOptions ? true : false>,
  Assert<{ focusVisible: undefined; preventScroll: undefined; timeoutMs: undefined } extends Options ? true : false>,
  Assert<LegacyFocus extends FocusRequestTarget ? false : true>,
  Assert<FocusRequest extends PromiseLike<FocusResult> ? false : true>,
  Assert<{ timeoutMs: number } extends Options ? true : false>,
  Assert<{ focusVisible: boolean; preventScroll: boolean; timeoutMs: number } extends Options ? true : false>,
  Assert<{ focusVisible: 'visible'; timeoutMs: number } extends Options ? false : true>,
  Assert<{ preventScroll: 'true'; timeoutMs: number } extends Options ? false : true>,
  Assert<'visibility' extends keyof Options ? false : true>,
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
  Assert<{ status: 'indeterminate'; effect: undefined; reason: 'transport-lost' } extends FocusResult ? false : true>,
];
