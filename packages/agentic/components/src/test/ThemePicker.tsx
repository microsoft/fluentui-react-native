import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { themedStyleSheetFactory, useThemeState } from '@fluentui-react-native/design';
import type { ColorTone, ThemeAppearanceOptions } from '@fluentui-react-native/design';
import { commandPressProps } from '../components/button/commandPress';

export type ThemeSelection = {
  source: 'flex' | 'fluent';
  colorScheme: 'light' | 'dark' | 'system';
  contrast: 'standard' | 'highContrast';
  /** Flex palette and interaction tone. Legacy Fluent themes have no tone. */
  colorTone: ColorTone;
};

type ThemeAxisKey = keyof ThemeSelection;

type ThemeAxis = {
  readonly key: ThemeAxisKey;
  /** Stable test-ID segment for the axis and its options. */
  readonly id: string;
  readonly label: string;
  readonly options: readonly { readonly value: string; readonly label: string }[];
};

/** A deterministic default that does not depend on the host appearance. */
const defaultSelection: Readonly<ThemeSelection> = Object.freeze({
  source: 'flex',
  colorScheme: 'light',
  contrast: 'standard',
  colorTone: 'cool',
});

function themeAxis<Key extends ThemeAxisKey>(
  key: Key,
  id: string,
  label: string,
  options: readonly { value: ThemeSelection[Key]; label: string }[],
): ThemeAxis {
  return { key, id, label, options };
}

const themeAxes: readonly ThemeAxis[] = [
  themeAxis('source', 'source', 'Theme', [
    { value: 'flex', label: 'Flex' },
    { value: 'fluent', label: 'Fluent' },
  ]),
  themeAxis('colorScheme', 'scheme', 'Scheme', [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ]),
  themeAxis('contrast', 'contrast', 'Contrast', [
    { value: 'standard', label: 'Standard' },
    { value: 'highContrast', label: 'High' },
  ]),
  themeAxis('colorTone', 'tone', 'Tone', [
    { value: 'cool', label: 'Cool' },
    { value: 'warm', label: 'Warm' },
  ]),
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
  testID?: string;
};

export function ThemePicker({ selection, onSelectionChange, testID = 'theme' }: ThemePickerProps) {
  const styles = getStyles(useThemeState());
  const [openAxis, setOpenAxis] = React.useState<ThemeAxisKey>();

  const select = (key: ThemeAxisKey, value: string) => {
    if (selection[key] !== value) {
      onSelectionChange({ ...selection, [key]: value });
    }
    setOpenAxis(undefined);
  };

  return (
    <View accessibilityRole="toolbar" style={styles.header} testID={`${testID}-toolbar`}>
      {themeAxes.map((axis) => {
        const disabled = axis.key === 'colorTone' && selection.source !== 'flex';
        return (
          <ThemeAxisDropdown
            axis={axis}
            disabled={disabled}
            key={axis.key}
            open={!disabled && openAxis === axis.key}
            styles={styles}
            testID={`${testID}-${axis.id}`}
            value={disabled ? defaultSelection[axis.key] : selection[axis.key]}
            onSelect={(value) => select(axis.key, value)}
            onToggle={() => setOpenAxis((current) => (current === axis.key ? undefined : axis.key))}
          />
        );
      })}
    </View>
  );
}

type ThemeAxisDropdownProps = {
  axis: ThemeAxis;
  disabled: boolean;
  open: boolean;
  styles: ReturnType<typeof getStyles>;
  testID: string;
  value: string;
  onSelect(value: string): void;
  onToggle(): void;
};

function ThemeAxisDropdown({ axis, disabled, open, styles, testID, value, onSelect, onToggle }: ThemeAxisDropdownProps) {
  const selectedLabel = axis.options.find((option) => option.value === value)?.label ?? value;

  return (
    <View style={styles.field}>
      <Text style={[styles.label, disabled && styles.disabledText]}>{axis.label}</Text>
      <View>
        <Pressable
          accessibilityLabel={axis.label}
          accessibilityRole="combobox"
          accessibilityState={{ disabled, expanded: open }}
          accessibilityValue={{ text: selectedLabel }}
          disabled={disabled}
          {...commandPressProps(onToggle, disabled)}
          style={({ pressed }) => [styles.option, styles.trigger, pressed && styles.pressedOption, disabled && styles.disabledOption]}
          testID={testID}
        >
          <Text style={[styles.optionText, disabled && styles.disabledText]}>{selectedLabel}</Text>
          <Text style={[styles.chevron, disabled && styles.disabledText]}>{open ? '\u25b4' : '\u25be'}</Text>
        </Pressable>
        {open ? (
          <View accessibilityRole="list" style={styles.menu} testID={`${testID}-menu`}>
            {axis.options.map((option) => {
              const selected = option.value === value;
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  key={option.value}
                  {...commandPressProps(() => onSelect(option.value), false)}
                  style={({ pressed }) => [
                    styles.menuOption,
                    selected && styles.selectedOption,
                    pressed && (selected ? styles.pressedSelectedOption : styles.pressedMenuOption),
                  ]}
                  testID={`${testID}-${option.value}`}
                >
                  <Text style={[styles.optionText, selected && styles.selectedOptionText]}>{option.label}</Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const getStyles = themedStyleSheetFactory('ThemePicker', ({ tokens }) =>
  StyleSheet.create({
    header: {
      alignItems: 'flex-start',
      backgroundColor: tokens.color.backgroundNeutralSubtle.rest,
      borderBottomColor: tokens.color.strokeNeutralSubtle.rest,
      borderBottomWidth: 1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 16,
      minHeight: 44,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    field: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: 6,
    },
    label: {
      color: tokens.color.foregroundNeutralPrimary.rest,
      fontSize: 14,
      fontWeight: '600',
      paddingVertical: 5,
    },
    option: {
      backgroundColor: tokens.color.surfaceNeutralNearer.rest,
      borderColor: tokens.color.strokeNeutralLoud.rest,
      borderRadius: 4,
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    trigger: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
      justifyContent: 'space-between',
      minWidth: 96,
    },
    pressedOption: {
      backgroundColor: tokens.color.surfaceNeutralNearer.pressed,
      borderColor: tokens.color.strokeNeutralLoud.pressed,
    },
    disabledOption: {
      backgroundColor: tokens.color.backgroundNeutralDisabled.rest,
      borderColor: tokens.color.strokeNeutralDisabled.rest,
    },
    menu: {
      backgroundColor: tokens.color.surfaceNeutralNearer.rest,
      borderColor: tokens.color.strokeNeutralSubtle.rest,
      borderRadius: 4,
      borderWidth: 1,
      gap: 2,
      marginTop: 4,
      padding: 2,
    },
    menuOption: {
      backgroundColor: tokens.color.backgroundNeutralTransparent.rest,
      borderRadius: 3,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    pressedMenuOption: {
      backgroundColor: tokens.color.backgroundNeutralTransparent.pressed,
    },
    selectedOption: {
      backgroundColor: tokens.color.backgroundNeutralSoft.rest,
    },
    pressedSelectedOption: {
      backgroundColor: tokens.color.backgroundNeutralSoft.pressed,
    },
    optionText: {
      color: tokens.color.foregroundNeutralPrimary.rest,
      fontSize: 12,
    },
    chevron: {
      color: tokens.color.foregroundNeutralSecondary.rest,
      fontSize: 12,
    },
    selectedOptionText: {
      fontWeight: '600',
    },
    disabledText: {
      color: tokens.color.foregroundNeutralDisabled.rest,
    },
  }),
);
