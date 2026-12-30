import { fireEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { render } from '../../common/renderWithTheme';
import { TagPicker } from './tag-picker';

const options = [
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
];
describe('TagPicker', () => {
  it('lets the wrapped trigger shrink within a narrow picker instead of sizing to the selected labels', async () => {
    const tree = await render(
      <TagPicker
        accessibilityLabel="Labels"
        options={options}
        defaultSelectedValues={['blue', 'green']}
        formatRemoveLabel={(option) => `Remove ${option.label}`}
        style={{ width: 100 }}
      />,
    );
    const trigger = tree.getByRole('combobox', { name: 'Labels' });
    const style = StyleSheet.flatten(trigger.parent?.props.style);
    expect(style).toMatchObject({ flexGrow: 1, flexShrink: 1 });
    expect(style.minWidth ?? 0).toBeLessThanOrEqual(100);
  });

  it('keeps removal distinct from option selection and preserves a rejected controlled selection', async () => {
    const change = jest.fn();
    const tree = await render(
      <TagPicker
        options={options}
        accessibilityLabel="Labels"
        selectedValues={['blue', 'green']}
        placeholder="Choose labels"
        formatRemoveLabel={(option) => `Remove ${option.label}`}
        onSelectionChange={change}
      />,
    );
    const remove = tree.getByRole('button', { name: 'Remove Blue' });
    await fireEvent.press(remove);
    expect(change.mock.calls).toEqual([[['green'], { value: 'blue', reason: 'remove' }]]);
    expect(tree.getByRole('button', { name: 'Remove Blue' })).toBeOnTheScreen();
    expect(tree.getByRole('button', { name: 'Remove Green' })).toBeOnTheScreen();
  });
});
