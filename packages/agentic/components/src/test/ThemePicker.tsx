import * as React from 'react';
import { StyleSheet } from 'react-native';

import { useThemeState } from '@fluentui-react-native/design';
import type { ColorTone, ThemeAppearanceOptions } from '@fluentui-react-native/design';
import { Surface } from '../components/surface/surface';
import { SurfacePicker } from './CustomizeSurface';
import type { CustomizeSurfaceProps } from './CustomizeSurface';
import { PickerDropdown } from './PickerDropdown';

export type ThemeSelection = {
  source: 'flex' | 'fluent';
  colorScheme: 'light' | 'dark' | 'system';
  contrast: 'standard' | 'highContrast';
  /** Flex palette and interaction tone. Legacy Fluent themes have no tone. */
  colorTone: ColorTone;
};

/** A deterministic default that does not depend on the host appearance. */
const defaultSelection: Readonly<ThemeSelection> = Object.freeze({
  source: 'flex',
  colorScheme: 'light',
  contrast: 'standard',
  colorTone: 'cool',
});

type ThemeAxis = {
  [Key in keyof ThemeSelection]: {
    key: Key;
    id: string;
    label: string;
    options: { value: ThemeSelection[Key]; label: string }[];
  };
}[keyof ThemeSelection];

const themeAxes: ThemeAxis[] = [
  {
    key: 'source',
    id: 'source',
    label: 'Theme',
    options: [
      { value: 'flex', label: 'Flex' },
      { value: 'fluent', label: 'Fluent' },
    ],
  },
  {
    key: 'colorScheme',
    id: 'scheme',
    label: 'Scheme',
    options: [
      { value: 'light', label: 'Light' },
      { value: 'dark', label: 'Dark' },
      { value: 'system', label: 'System' },
    ],
  },
  {
    key: 'contrast',
    id: 'contrast',
    label: 'Contrast',
    options: [
      { value: 'standard', label: 'Standard' },
      { value: 'highContrast', label: 'High' },
    ],
  },
  {
    key: 'colorTone',
    id: 'tone',
    label: 'Tone',
    options: [
      { value: 'cool', label: 'Cool' },
      { value: 'warm', label: 'Warm' },
    ],
  },
];

/** Remember the Flex tone while a Fluent source is selected, but don't apply it. */
export function useThemePicker() {
  const [selection, setSelection] = React.useState<ThemeSelection>(defaultSelection);
  const appearance = React.useMemo<ThemeAppearanceOptions>(() => {
    const { source, colorScheme, contrast, colorTone } = selection;
    return source === 'flex' ? { colorScheme, contrast, colorTone } : { colorScheme, contrast };
  }, [selection]);
  return { selection, onSelectionChange: setSelection, appearance };
}

export type ThemePickerProps = {
  selection: ThemeSelection;
  onSelectionChange: (selection: ThemeSelection) => void;
  /** Opt in to the desktop preview region and its native customization popup. */
  surface?: Omit<CustomizeSurfaceProps, 'testID'>;
  testID?: string;
};

export function ThemePicker({ selection, onSelectionChange, surface, testID = 'theme' }: ThemePickerProps) {
  const { tokens } = useThemeState();
  const [openAxis, setOpenAxis] = React.useState<string>();
  const popup = (id: string) => ({
    open: openAxis === id,
    onOpenChange: (open: boolean) => setOpenAxis((current) => (open ? id : current === id ? undefined : current)),
    testID: `${testID}-${id}`,
  });

  return (
    <Surface
      value="pane"
      accessibilityRole="toolbar"
      style={[styles.header, { borderBottomColor: tokens.color.strokeNeutralSubtle.rest }]}
      testID={`${testID}-toolbar`}
    >
      {themeAxes.map(({ key, id, label, options }) => {
        const disabled = key === 'colorTone' && selection.source !== 'flex';
        return (
          <PickerDropdown<ThemeSelection[keyof ThemeSelection]>
            key={key}
            {...popup(id)}
            label={label}
            options={options}
            disabled={disabled}
            value={disabled ? defaultSelection[key] : selection[key]}
            onSelect={(value) => onSelectionChange({ ...selection, [key]: value })}
          />
        );
      })}
      {surface && <SurfacePicker {...surface} {...popup('surface')} customizeID={`${testID}-customize`} />}
    </Surface>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});
