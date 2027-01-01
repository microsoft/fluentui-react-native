import type { SurfaceProps } from './surface.types';
import { useSurface_unstable } from './useSurface';
import { useSurfaceStyles_unstable } from './useSurfaceStyles';
import { renderSurface_unstable } from './renderSurface';

export const Surface = (props: SurfaceProps) => {
  const state = useSurface_unstable(props);
  useSurfaceStyles_unstable(state);
  return renderSurface_unstable(state);
};
Surface.displayName = 'Surface';
