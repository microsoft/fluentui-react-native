import * as React from 'react';
import { View } from 'react-native';

import type { IViewProps } from '@fluentui-react-native/adapters';

import { useThemeBoundary } from './context';
import { FlexThemeReference } from '../flex/flexThemeReference';
import { flexCoolTheme } from '../themes/flex/flexCoolTheme';
import { RootContext } from './rootContext';
import { createRootInputController, RootInputContext } from './rootInputController';
import { useRootInputProps } from './useRootInputProps';
import { ThemeProvider } from './ThemeProvider';
import type { ThemeProviderProps } from './ThemeProvider';
import { SurfaceScope, useCurrentSurface, useSurface } from './surface';
import type { ResolvedSurface, SurfaceValue } from '../types/surface.types';

export interface ThemedRootProps
  extends IViewProps, Pick<ThemeProviderProps, 'appearance' | 'appearanceSource' | 'fallbackAppearance' | 'plugins'> {
  /**
   * Inherits the nearest theme boundary when omitted, or uses the default Flex
   * theme when there is no boundary. An explicit theme starts a new appearance
   * configuration; input modality is still shared with the scene root.
   */
  theme?: ThemeProviderProps['theme'];
  /** Paint a region on the root View. Outer Flex roots paint the theme default unless disabled. */
  surface?: SurfaceValue | false;
}

const defaultTheme = new FlexThemeReference({ base: flexCoolTheme });

type RootViewProps = IViewProps & {
  rootRef: React.ForwardedRef<View>;
  surface?: SurfaceValue | false;
  inheritedSurface?: ResolvedSurface;
};

// Resolve below the new provider, keeping the same View mounted when painting is toggled.
function RootView({ rootRef, surface, inheritedSurface, children, style, ...viewProps }: RootViewProps) {
  const resolved = useSurface(surface);
  return (
    <SurfaceScope value={resolved ?? inheritedSurface}>
      <View {...viewProps} ref={rootRef} style={resolved ? [{ backgroundColor: resolved.backgroundColor }, style] : style}>
        {children}
      </View>
    </SurfaceScope>
  );
}

/**
 * A View that provides a theme and tracks input modality once per scene.
 */
export const ThemedRoot = React.forwardRef<View, ThemedRootProps>((props, ref) => {
  const { theme, plugins, appearance, appearanceSource, fallbackAppearance, surface, children, ...viewProps } = props;
  const parentTheme = useThemeBoundary();
  const parentSurface = useCurrentSurface();
  const parentController = React.useContext(RootInputContext);
  const [localController] = React.useState(createRootInputController);
  const controller = parentController ?? localController;
  const inheritedTheme = theme === undefined ? parentTheme : undefined;
  const source = theme ?? inheritedTheme?.source ?? defaultTheme;
  const paintDefault = !parentController && source.kind === 'flex';
  const resolvedFallback = React.useMemo(
    () => ({ ...inheritedTheme?.fallbackAppearance, ...fallbackAppearance }),
    [inheritedTheme?.fallbackAppearance, fallbackAppearance],
  );
  const trackingProps = useRootInputProps(viewProps, controller, !parentController);

  return (
    <ThemeProvider
      theme={source}
      plugins={plugins}
      appearance={{ ...inheritedTheme?.appearance.requested, ...appearance }}
      appearanceSource={appearanceSource ?? inheritedTheme?.appearanceSource}
      fallbackAppearance={resolvedFallback}
    >
      <RootInputContext.Provider value={controller}>
        <RootContext.Provider value={controller.settings}>
          <RootView
            {...viewProps}
            {...trackingProps}
            rootRef={ref}
            surface={surface ?? (paintDefault ? undefined : false)}
            inheritedSurface={theme === undefined ? parentSurface : undefined}
          >
            {children}
          </RootView>
        </RootContext.Provider>
      </RootInputContext.Provider>
    </ThemeProvider>
  );
});

ThemedRoot.displayName = 'ThemedRoot';
