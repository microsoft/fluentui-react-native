/** @jsxImportSource @fluentui-react-native/framework-base */
import { SurfaceScope } from '@fluentui-react-native/design';
import type { ThemedRootState } from './themed-root.types';

export function renderThemedRoot_unstable(state: ThemedRootState) {
  return (
    <state.root>
      <SurfaceScope value={state.scope}>{state.children}</SurfaceScope>
    </state.root>
  );
}
