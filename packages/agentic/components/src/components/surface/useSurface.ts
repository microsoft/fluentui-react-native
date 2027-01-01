import { useSurface } from '@fluentui-react-native/design';
import { useSlot } from '@fluentui-react-native/framework-base';
import { View } from 'react-native';
import type { SurfaceProps, SurfaceState } from './surface.types';

export function useSurface_unstable({ value, card, children, style, ...viewProps }: SurfaceProps): SurfaceState {
  return {
    root: useSlot(View, viewProps),
    surface: useSurface(value, card),
    children,
    userStyle: style,
  };
}
