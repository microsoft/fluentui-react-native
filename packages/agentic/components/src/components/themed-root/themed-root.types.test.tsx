import * as React from 'react';
import type { View } from 'react-native';

import type { InputModality, RootSettings } from '@fluentui-react-native/design';
import { ThemedRoot } from './themed-root';
import type { ThemedRootProps } from '../../index';

function acceptsViewProps(props: React.ComponentPropsWithRef<typeof View>) {
  return React.createElement(ThemedRoot, props);
}

function readOnlyRoot(root: RootSettings) {
  const modality: InputModality = root.inputModality;
  // @ts-expect-error Consumers may query, but not modify, scene state.
  root.inputModality = 'pointer';
  return modality;
}

const props: ThemedRootProps = {
  ref: React.createRef<View>(),
  surface: 'window',
  appearance: { colorScheme: 'system', contrast: 'highContrast' },
  onKeyDownCapture: (event) => {
    const key: string = event.nativeEvent.key;
    return key;
  },
  onStartShouldSetResponderCapture: () => false,
};
// @ts-expect-error Modality is limited to keyboard and pointer.
const invalidModality: InputModality = 'touch';
// @ts-expect-error ThemedRoot uses the structured appearance contract.
const invalidAppearance: ThemedRootProps = { appearance: 'dark' };
// @ts-expect-error Surface regions use the design contract.
const invalidSurface: ThemedRootProps = { surface: 'unknown' };

describe('ThemedRoot types', () => {
  it('accepts native View props and structured theme options', () => {
    expect(acceptsViewProps({ testID: 'view' }).type).toBe(ThemedRoot);
    expect(readOnlyRoot).toEqual(expect.any(Function));
    expect(props.appearance.colorScheme).toBe('system');
    expect(invalidModality).toBe('touch');
    expect(invalidAppearance.appearance).toBe('dark');
    expect(invalidSurface.surface).toBe('unknown');
  });
});
