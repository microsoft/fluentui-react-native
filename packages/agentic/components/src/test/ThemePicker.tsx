import * as React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { themedStyleSheetFactory, useThemeState } from '@fluentui-react-native/design';
import type { ColorTone, OfficeThemeSource, ThemeAppearanceOptions, ThemePlugin } from '@fluentui-react-native/design';
import { commandPressProps } from '../components/button/commandPress';
import { withTriggerExpandActions } from '../common/triggerExpandActions';
import type { ExpandActionProps } from '../common/triggerExpandActions';

export type OfficeScheme = 'system' | 'Colorful' | 'Black' | 'DarkGray';

export interface OfficeStoryThemes {
  readonly theme: OfficeThemeSource;
  readonly cardTheme: OfficeThemeSource;
  readonly plugins: readonly ThemePlugin[];
}

export const OfficeStoryThemeContext = React.createContext<OfficeStoryThemes | undefined>(undefined);

export type ThemeSelection = {
  source: 'flex' | 'fluent' | 'office';
  colorScheme: 'light' | 'dark' | 'system';
  officeScheme?: OfficeScheme;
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

const sources = [
  { value: 'flex', label: 'Flex' },
  { value: 'fluent', label: 'Fluent' },
] as const;
const sourceAxis = themeAxis('source', 'source', 'Theme', sources);
const allSources = themeAxis('source', 'source', 'Theme', [...sources, { value: 'office', label: 'Office' }]);
const officeSchemes = [
  { value: 'Colorful', label: 'Colorful' },
  { value: 'Black', label: 'Black' },
  { value: 'DarkGray', label: 'DarkGray' },
] as const;
const fixedOfficeAxis = themeAxis('officeScheme', 'scheme', 'Scheme', officeSchemes);
const liveOfficeAxis = themeAxis('officeScheme', 'scheme', 'Scheme', [{ value: 'system', label: 'System' }, ...officeSchemes]);
const schemeAxis = themeAxis('colorScheme', 'scheme', 'Scheme', [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]);
const contrastAxis = themeAxis('contrast', 'contrast', 'Contrast', [
  { value: 'standard', label: 'Standard' },
  { value: 'highContrast', label: 'High' },
]);
const toneAxis = themeAxis('colorTone', 'tone', 'Tone', [
  { value: 'cool', label: 'Cool' },
  { value: 'warm', label: 'Warm' },
]);

/** Omit officeSystemAvailable to keep a two-source picker. False enables fixed Office previews only. */
export function useThemePicker(officeSystemAvailable?: boolean) {
  const [stored, setSelection] = React.useState<ThemeSelection>(defaultSelection);
  const selection = React.useMemo<ThemeSelection>(() => {
    if (officeSystemAvailable === undefined) {
      return stored.source === 'office' ? { ...stored, source: 'flex' } : stored;
    }
    if (stored.officeScheme === undefined || (!officeSystemAvailable && stored.officeScheme === 'system')) {
      return { ...stored, officeScheme: officeSystemAvailable ? 'system' : 'Colorful' };
    }
    return stored;
  }, [stored, officeSystemAvailable]);
  if (stored.officeScheme === 'system' && !officeSystemAvailable && selection !== stored) {
    setSelection(selection);
  }
  const appearance = React.useMemo<ThemeAppearanceOptions>(() => {
    const { source, colorScheme, contrast, colorTone } = selection;
    if (source === 'office') {
      return { colorScheme: 'system', contrast: 'system' };
    }
    return source === 'flex' ? { colorScheme, contrast, colorTone } : { colorScheme, contrast };
  }, [selection]);
  return { selection, onSelectionChange: setSelection, appearance, officeSystemAvailable };
}

export type ThemePickerProps = {
  selection: ThemeSelection;
  onSelectionChange: (selection: ThemeSelection) => void;
  officeSystemAvailable?: boolean;
  testID?: string;
};

export function ThemePicker({ selection, onSelectionChange, officeSystemAvailable, testID = 'theme' }: ThemePickerProps) {
  const styles = getStyles(useThemeState());
  const [openAxis, setOpenAxis] = React.useState<ThemeAxisKey>();
  const axes = [officeSystemAvailable === undefined ? sourceAxis : allSources];
  if (selection.source === 'office') {
    axes.push(officeSystemAvailable ? liveOfficeAxis : fixedOfficeAxis);
  } else {
    axes.push(schemeAxis, contrastAxis);
    if (selection.source === 'flex') {
      axes.push(toneAxis);
    }
  }
  React.useEffect(() => setOpenAxis(undefined), [selection.source, officeSystemAvailable]);

  const select = (key: ThemeAxisKey, value: string) => {
    if (selection[key] !== value) {
      onSelectionChange({ ...selection, [key]: value });
    }
    setOpenAxis(undefined);
  };

  return (
    <View accessibilityRole="toolbar" style={styles.header} testID={`${testID}-toolbar`}>
      {axes.map((axis) => (
        <ThemeAxisDropdown
          axis={axis}
          key={axis.id}
          open={openAxis === axis.key}
          styles={styles}
          testID={`${testID}-${axis.id}`}
          value={selection[axis.key] ?? axis.options[0].value}
          onSelect={(value) => select(axis.key, value)}
          setExpanded={(expanded) => setOpenAxis(expanded ? axis.key : undefined)}
        />
      ))}
      {selection.source === 'office' && (
        <Text style={styles.label} testID={`${testID}-origin`}>
          {selection.officeScheme === 'system' ? 'Office host' : 'Simulated'}
        </Text>
      )}
    </View>
  );
}

type ThemeAxisDropdownProps = {
  axis: ThemeAxis;
  open: boolean;
  styles: ReturnType<typeof getStyles>;
  testID: string;
  value: string;
  onSelect(value: string): void;
  setExpanded(expanded: boolean): void;
};

function ThemeAxisDropdown({ axis, open, styles, testID, value, onSelect, setExpanded }: ThemeAxisDropdownProps) {
  const selectedLabel = axis.options.find((option) => option.value === value)?.label ?? value;
  const trigger = React.useRef<View>(null);
  const actions = withTriggerExpandActions<ExpandActionProps>(
    Platform.OS === 'windows'
      ? {
          accessibilityActions: [{ name: 'expand' }, { name: 'collapse' }],
          onAccessibilityAction: ({ nativeEvent: { actionName } }) => {
            if (actionName === 'expand' || actionName === 'collapse') setExpanded(actionName === 'expand');
          },
        }
      : {},
    setExpanded,
  );

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{axis.label}</Text>
      <View>
        <Pressable
          ref={trigger}
          accessibilityLabel={axis.label}
          accessibilityRole="combobox"
          accessibilityState={{ disabled: false, expanded: open }}
          accessibilityValue={{ text: selectedLabel }}
          {...actions}
          {...commandPressProps(() => setExpanded(!open), false)}
          style={({ pressed }) => [styles.option, styles.trigger, pressed && styles.pressedOption]}
          testID={testID}
        >
          <Text style={styles.optionText}>{selectedLabel}</Text>
          <Text style={styles.chevron}>{open ? '\u25b4' : '\u25be'}</Text>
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
                  {...commandPressProps(() => {
                    trigger.current?.focus?.();
                    onSelect(option.value);
                  }, false)}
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
  }),
);
