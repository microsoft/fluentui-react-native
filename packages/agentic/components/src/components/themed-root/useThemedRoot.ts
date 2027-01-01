import { useRootInputProps, useSurface } from '@fluentui-react-native/design';
import { useSlot } from '@fluentui-react-native/framework-base';
import { View } from 'react-native';
import type { ThemedRootState, ThemedRootViewProps } from './themed-root.types';

/** Run inside the scene's ThemeProvider and RootInputProvider. */
export function useThemedRoot_unstable({ surface, inheritedSurface, children, style, ...viewProps }: ThemedRootViewProps): ThemedRootState {
  const { isSceneRoot, inputProps } = useRootInputProps(viewProps);
  const paint = useSurface(surface ?? (isSceneRoot ? undefined : false));
  return {
    root: useSlot(View, { ...viewProps, ...inputProps }),
    children,
    userStyle: style,
    paint,
    scope: paint ?? inheritedSurface,
  };
}
