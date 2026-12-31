import { attachSlotProps } from '@fluentui-react-native/framework-base';
import type { SurfaceState } from './surface.types';

export function useSurfaceStyles_unstable(state: SurfaceState) {
  attachSlotProps(state.root, { style: [{ backgroundColor: state.surface.backgroundColor }, state.userStyle] });
}
