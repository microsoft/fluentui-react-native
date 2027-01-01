import type { ResolvedSurface } from '@fluentui-react-native/design';
import type { ViewProps } from 'react-native';

export function surfaceStyle(surface: ResolvedSurface | undefined, style: ViewProps['style']): ViewProps['style'] {
  return surface ? [{ backgroundColor: surface.backgroundColor }, style] : style;
}
