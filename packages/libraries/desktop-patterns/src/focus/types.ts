/** Native focus indicator recommendation, independent of input modality and who draws it. */
export type FocusVisibility = 'visible' | 'hidden' | 'unknown';

/** State of the logical focus target, not of a bubbling handler's currentTarget. */
export type DesktopFocusState = Readonly<
  {
    /**
     * Whether keys route to the target's window or independently routed input region.
     * This is NSWindow.isKeyWindow on macOS, not app activation, Windows top-level
     * activation, or the target's local focus ownership.
     */
    windowActive: boolean | 'unknown';
  } & ({ focused: true; visibility: FocusVisibility } | { focused: false; visibility: 'hidden' })
>;
