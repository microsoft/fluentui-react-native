import * as React from 'react';
import { View } from 'react-native';

import type { IViewProps } from '@fluentui-react-native/adapters';

import { useRootInputProps } from './useRootInputProps';

/**
 * Attaches a native popup/window to the existing scene's input controller,
 * without introducing another theme or modality context.
 */
export const RootInputBoundary = React.forwardRef<View, IViewProps>((props, ref) => {
  const { inputProps } = useRootInputProps(props, 'popup');
  return <View collapsable={false} {...props} {...inputProps} ref={ref} />;
});

RootInputBoundary.displayName = 'RootInputBoundary';
