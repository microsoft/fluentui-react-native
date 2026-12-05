/** Native recommendation for this focus tenure, independent of input modality and ring painting. */
export type FocusVisibility = 'visible' | 'hidden' | 'unknown';

/** State of the logical focus target, not of a bubbling handler's currentTarget. */
export type DesktopFocusState = Readonly<
  {
    /** Whether the target's own window or input island effectively receives keys. */
    windowActive: boolean | 'unknown';
  } & ({ focused: true; visibility: FocusVisibility } | { focused: false; visibility: 'hidden' })
>;
