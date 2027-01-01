import * as React from 'react';
import { StyleSheet, View } from 'react-native';
import type { SurfaceFlexTokenKeys, ThemeSurface } from '@fluentui-react-native/design';
import { parseColorValue } from '@fluentui-react-native/design/color-lib';

import { Button } from '../components/button/button';
import { commandPressProps } from '../components/button/commandPress';
import { Input } from '../components/input/input';
import { Popover } from '../components/popover/popover';
import { RadioGroup } from '../components/radio-group/radio-group';
import { Surface } from '../components/surface/surface';
import { Text } from '../components/text/text';
import { PickerDropdown } from './PickerDropdown';
import type { PickerPopupProps } from './PickerDropdown';

type SurfaceFill = SurfaceFlexTokenKeys | { color: string };

export type SurfaceSelection = {
  region: ThemeSurface;
  background?: SurfaceFill;
  card?: SurfaceFill;
};

const regions: { value: ThemeSurface; label: string }[] = [
  { value: 'content', label: 'Content' },
  { value: 'sidebar', label: 'Sidebar' },
  { value: 'pane', label: 'Pane' },
  { value: 'window', label: 'Window' },
  { value: 'menu', label: 'Menu' },
  { value: 'popover', label: 'Popover' },
  { value: 'tooltip', label: 'Tooltip' },
];

export function SurfacePicker({
  selection,
  onSelectionChange,
  customizeID,
  ...popup
}: CustomizeSurfaceProps & PickerPopupProps & { customizeID: string }) {
  return (
    <View style={styles.picker}>
      <PickerDropdown
        {...popup}
        label="Surface"
        options={regions}
        value={selection.region}
        onSelect={(region) => onSelectionChange({ region })}
      />
      <CustomizeSurface selection={selection} onSelectionChange={onSelectionChange} testID={customizeID} />
    </View>
  );
}

export type CustomizeSurfaceProps = {
  selection: SurfaceSelection;
  onSelectionChange: (selection: SurfaceSelection) => void;
  testID?: string;
};

const fills: readonly { value: SurfaceFlexTokenKeys | 'default'; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'surfaceNeutralFarther', label: 'Farther' },
  { value: 'surfaceNeutralFar', label: 'Far' },
  { value: 'surfaceNeutralNear', label: 'Near' },
  { value: 'surfaceNeutralNearer', label: 'Nearer' },
  { value: 'surfaceNeutralTranslucent', label: 'Translucent' },
];

function hexColor(input: string) {
  const value = input.trim();
  const color = value.startsWith('#') ? value : `#${value}`;
  return parseColorValue(color).status === 'resolved' ? color : undefined;
}

export function CustomizeSurface({ selection, onSelectionChange, testID = 'customize-surface' }: CustomizeSurfaceProps) {
  const [open, setOpen] = React.useState(false);
  const [drafts, setDrafts] = React.useState<{ background?: string; card?: string }>({});
  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setDrafts({});
  };
  const reset = () => {
    setDrafts({});
    onSelectionChange({ region: selection.region });
  };
  const invalid = Object.values(drafts).some((draft) => draft && !hexColor(draft));
  return (
    <Popover
      open={open}
      onOpenChange={changeOpen}
      align="end"
      trigger={{ content: 'Customize', testID }}
      surface={{ accessibilityLabel: 'Customize surface', testID: `${testID}-popup`, style: styles.popup }}
    >
      <Surface value="popover" style={styles.body}>
        <Text style={styles.heading}>Customize {selection.region}</Text>
        <View style={styles.columns}>
          {(['background', 'card'] as const).map((field) => {
            const label = field === 'background' ? 'Surface' : 'Card';
            const selected = selection[field];
            const draft = drafts[field] ?? (typeof selected === 'object' ? selected.color : '');
            return (
              <View key={field} style={styles.column}>
                <RadioGroup
                  label={label}
                  options={fills.map((fill) => ({ ...fill, testID: `${testID}-${field}-${fill.value}` }))}
                  value={typeof selected === 'object' ? null : (selected ?? 'default')}
                  onValueChange={(value) => {
                    const fill = fills.find((option) => option.value === value)?.value;
                    setDrafts({ ...drafts, [field]: undefined });
                    onSelectionChange({ ...selection, [field]: fill === 'default' ? undefined : fill });
                  }}
                />
                <Input
                  accessibilityLabel={`${label} hex color`}
                  placeholder="#RRGGBB"
                  value={draft}
                  error={!!draft && !hexColor(draft)}
                  textInput={{ testID: `${testID}-${field}-hex`, autoCapitalize: 'none', autoCorrect: false }}
                  onChangeText={(text) => {
                    setDrafts({ ...drafts, [field]: text });
                    const color = hexColor(text);
                    if (color || !text) onSelectionChange({ ...selection, [field]: color ? { color } : undefined });
                  }}
                />
              </View>
            );
          })}
        </View>
        {invalid && <Text accessibilityRole="alert">Enter 3, 4, 6 or 8 hex digits.</Text>}
        <View style={styles.actions}>
          <Button content="Reset" testID={`${testID}-reset`} {...commandPressProps(reset, false)} />
          <Button content="Done" testID={`${testID}-done`} disabled={invalid} {...commandPressProps(() => changeOpen(false), invalid)} />
        </View>
      </Surface>
    </Popover>
  );
}

const styles = StyleSheet.create({
  picker: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  popup: { padding: 0, overflow: 'hidden' },
  body: { gap: 16, padding: 16 },
  heading: { fontSize: 16, fontWeight: '600' },
  columns: { flexDirection: 'row', gap: 24 },
  column: { width: 150, gap: 8 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
});
