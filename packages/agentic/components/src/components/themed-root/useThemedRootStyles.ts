import { attachSlotProps } from '@fluentui-react-native/framework-base';
import { surfaceStyle } from '../../common/surfaceStyle';
import type { ThemedRootState } from './themed-root.types';

export function useThemedRootStyles_unstable(state: ThemedRootState) {
  attachSlotProps(state.root, { style: surfaceStyle(state.paint, state.userStyle) });
}
