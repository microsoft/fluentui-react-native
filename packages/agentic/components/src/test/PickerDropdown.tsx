import { StyleSheet, View } from 'react-native';
import { useSurface } from '@fluentui-react-native/design';
import { Dropdown } from '../components/dropdown/dropdown';
import { Label } from '../components/label/label';
import { ListboxItem } from '../components/listbox-item/listbox-item';

export type PickerPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testID: string;
};

type PickerDropdownProps<Value extends string> = PickerPopupProps & {
  label: string;
  disabled?: boolean;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onSelect: (value: Value) => void;
};

export function PickerDropdown<Value extends string>({ label, disabled, options, value, onSelect, ...popup }: PickerDropdownProps<Value>) {
  const menu = useSurface('menu');
  return (
    <View style={styles.field}>
      <Label content={label} disabled={disabled} />
      <Dropdown
        {...popup}
        accessibilityLabel={label}
        disabled={disabled}
        size="small"
        style={styles.dropdown}
        listbox={{ testID: `${popup.testID}-menu`, style: { backgroundColor: menu.backgroundColor } }}
        selectedOptions={[value]}
        onSelectedOptionsChange={(_, data) => {
          const option = options.find((item) => item.value === data.value);
          if (option) onSelect(option.value);
        }}
      >
        {options.map((option) => (
          <ListboxItem key={option.value} value={option.value} content={option.label} testID={`${popup.testID}-${option.value}`} />
        ))}
      </Dropdown>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  dropdown: { width: 104, alignSelf: 'center' },
});
