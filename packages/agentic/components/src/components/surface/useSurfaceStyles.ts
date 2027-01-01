import { attachSlotProps } from '@fluentui-react-native/framework-base';
import { surfaceStyle } from '../../common/surfaceStyle';
import type { SurfaceState } from './surface.types';

export function useSurfaceStyles_unstable(state: SurfaceState) {
  attachSlotProps(state.root, { style: surfaceStyle(state.surface, state.userStyle) });
}
