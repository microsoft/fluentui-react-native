import type { OfficeThemeConstants } from '../fluent/partialFluentThemeFromOfficePalette';
import type { OfficePaletteName } from './officePalettes';
import type { AliasColorTokens } from '../../fluent/types/Color.types';

export const officeContrastColors: Required<AliasColorTokens> | undefined = undefined;

export function officeSystemScheme(): 'light' | 'dark' | null {
  return null;
}

export interface OfficeHostSettings {
  hostThemeSetting?: string;
  colorScheme?: 'light' | 'dark';
  isHighContrast?: boolean;
}

export interface NativeOfficeModule {
  getConstants(): OfficeThemeConstants & {
    initialHostThemeSetting?: string;
    initialColorScheme?: 'light' | 'dark';
    initialIsHighContrast?: boolean;
  };
  getPalette(name: OfficePaletteName): unknown;
  subscribe(listener: (settings: OfficeHostSettings) => void): () => void;
}

export function getNativeOfficeModule(): NativeOfficeModule | undefined {
  return undefined;
}
