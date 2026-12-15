/** Native-backed getters supplied by the renderer or host for its own capabilities. */
export interface DesktopFocusFeatureFlags {
  /** Enriched focus/blur events and the direct onDesktopFocusChange callback are available. */
  supportsDesktopFocusEvent?(): boolean;
  /** View refs support confirmed requestFocus(). */
  supportsViewRequestFocus?(): boolean;
  /** TextInput refs support confirmed requestFocus(). */
  supportsTextInputRequestFocus?(): boolean;
}

/** Whether the host advertises the complete desktop focus event contract. */
export function supportsDesktopFocusEvent(flags?: DesktopFocusFeatureFlags | null): boolean {
  return flags?.supportsDesktopFocusEvent?.() === true;
}

/** Whether the host advertises the base requestFocus() method for this kind of ref. */
export function supportsRequestFocus(flags: DesktopFocusFeatureFlags | null | undefined, target: 'view' | 'textInput'): boolean {
  return (target === 'view' ? flags?.supportsViewRequestFocus?.() : flags?.supportsTextInputRequestFocus?.()) === true;
}
