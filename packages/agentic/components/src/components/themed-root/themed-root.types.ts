import type { ResolvedSurface, RootInputViewProps, RootThemeOptions, SurfaceValue } from '@fluentui-react-native/design';
import type { ComponentState, PropsWithRefOf, Slot } from '@fluentui-react-native/framework-base';
import type { View } from 'react-native';

export type ThemedRootSlots = { root: Slot<typeof View> };

export type ThemedRootProps = RootInputViewProps &
  RootThemeOptions & {
    ref?: PropsWithRefOf<typeof View>['ref'];
    /** Outer Flex roots paint the theme default. Set false to leave the View unpainted. */
    surface?: SurfaceValue | false;
  };

export type ThemedRootViewProps = Omit<ThemedRootProps, keyof RootThemeOptions> & {
  inheritedSurface?: ResolvedSurface;
};

export type ThemedRootState = ComponentState<ThemedRootSlots> & {
  children: ThemedRootProps['children'];
  userStyle: ThemedRootProps['style'];
  paint?: ResolvedSurface;
  scope?: ResolvedSurface;
};
