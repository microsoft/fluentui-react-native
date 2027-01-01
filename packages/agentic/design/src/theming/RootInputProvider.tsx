import * as React from 'react';
import { RootContext } from './rootContext';
import { createRootInputController, RootInputContext } from './rootInputController';

/** Provide one input controller per scene without adding a native host. */
export function RootInputProvider({ children }: React.PropsWithChildren) {
  const parent = React.useContext(RootInputContext);
  const [local] = React.useState(() => parent?.controller ?? createRootInputController());
  const controller = parent?.controller ?? local;
  const isSceneRoot = !parent;
  const value = React.useMemo(() => ({ controller, isSceneRoot }), [controller, isSceneRoot]);
  return (
    <RootInputContext.Provider value={value}>
      <RootContext.Provider value={controller.settings}>{children}</RootContext.Provider>
    </RootInputContext.Provider>
  );
}
