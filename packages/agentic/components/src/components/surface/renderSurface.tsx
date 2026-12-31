/** @jsxImportSource @fluentui-react-native/framework-base */
import { SurfaceScope } from '@fluentui-react-native/design';
import type { SurfaceState } from './surface.types';

export function renderSurface_unstable(state: SurfaceState) {
  return (
    <state.root>
      <SurfaceScope value={state.surface}>{state.children}</SurfaceScope>
    </state.root>
  );
}
