import type { DesktopFocusState } from './types.ts';

/** Adapted from HTML FocusOptions. An explicit undefined is equivalent to omission. */
export interface FocusRequestOptions {
  /**
   * Prefer a visible (true) or hidden (false) focus indicator when focus moves.
   * Renderers may honor this, document native policy (macOS accepts both and
   * defers to AppKit), or fail with unsupported before mutation. Omit for
   * native policy. A focused receipt reports the actual recommendation.
   */
  readonly focusVisible?: boolean | undefined;
  /**
   * True must suppress request-caused scrolling or fail with unsupported before
   * moving focus. False or omission allows normal behavior, not a guaranteed scroll.
   */
  readonly preventScroll?: boolean | undefined;
  /** Finite positive integer budget in milliseconds; the renderer supplies a default. */
  readonly timeoutMs?: number | undefined;
}

export type FocusFailureReason =
  | 'not-mounted' // The original receiver is detached, replaced, or no longer in its original owner.
  | 'not-ready' // The receiver exists but native attachment or layout is not ready for focus.
  | 'not-focusable' // Native policy says the receiver is ineligible for focus.
  | 'host-blocked' // The system or host explicitly prevented the view focus attempt.
  | 'unsupported' // The renderer does not support the request or the specified option.
  | 'cancelled' // Cancellation stopped the request before it took effect.
  | 'superseded' // A newer request or native focus decision invalidated the pending request.
  | 'timed-out'; // The deadline prevented native mutation.

export type FocusIndeterminateReason =
  | 'transport-lost' // The renderer connection went away after dispatch with no known verdict.
  | 'acknowledgment-timeout' // No valid verdict arrived before the acknowledgment budget expired.
  | 'invalid-result'; // The returned result could not be validated after dispatch.

/** A known change caused by the request, independent of whether the target has focus afterward. */
export type FocusEffect =
  | 'none' // No focus or cue change.
  | 'focused' // The request newly established focus on its target.
  | 'changed'; // Something else changed, such as the cue on an already-focused target.

/** A focused result confirms the receiver's local focus, not window activation. */
export type FocusResult =
  | { readonly status: 'focused'; readonly effect: FocusEffect; readonly state: Extract<DesktopFocusState, { focused: true }> }
  | { readonly status: 'refused'; readonly effect: 'none' | 'changed' }
  | { readonly status: 'failed'; readonly effect: 'none'; readonly reason: FocusFailureReason }
  | { readonly status: 'indeterminate'; readonly effect?: never; readonly reason: FocusIndeterminateReason };

export interface FocusRequest {
  /** Renderer-assigned operation ID for diagnostics, not a view identifier. */
  readonly id: string;
  /** The sole terminal verdict, even if it is delivered after the view detaches. */
  readonly result: Promise<FocusResult>;
  /** Stops uncommitted work if cancellation wins. Safe to pass directly as effect cleanup. */
  readonly cancel: () => void;
}

/** Proposed imperative method on React Native View and TextInput refs, implemented by the renderer. */
export interface FocusRequestTarget {
  requestFocus(options?: FocusRequestOptions): FocusRequest;
}
