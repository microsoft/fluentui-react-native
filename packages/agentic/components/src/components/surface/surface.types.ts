import type { CardSurface, ResolvedSurface, SurfaceValue } from '@fluentui-react-native/design';
import type { ComponentState, PropsWithRefOf, Slot } from '@fluentui-react-native/framework-base';
import type { View } from 'react-native';
import type { DesktopTooltipProps } from '../../common/desktopTooltipProps';

export type SurfaceSlots = { root: Slot<typeof View> };

export type SurfaceProps = Omit<PropsWithRefOf<typeof View>, 'value' | 'card'> &
  DesktopTooltipProps & {
    /** Region or direct background. Defaults to the theme's defaultSurface. */
    value?: SurfaceValue;
    /** Override the base fill of Cards in this region. */
    card?: CardSurface;
  };

export type SurfaceState = ComponentState<SurfaceSlots> & {
  surface: ResolvedSurface;
  children: SurfaceProps['children'];
  userStyle: SurfaceProps['style'];
};
