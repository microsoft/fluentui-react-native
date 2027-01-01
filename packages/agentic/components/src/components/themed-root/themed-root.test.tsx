import * as React from 'react';
import { Platform, StyleSheet } from 'react-native';
import type { View } from 'react-native';

import { act, render, screen } from '@testing-library/react-native';
import {
  FlexThemeReference,
  ThemeProvider,
  useCardSurface,
  useCurrentSurface,
  useRootSettings,
  useThemeState,
} from '@fluentui-react-native/design';
import type {
  ResolvedThemeAppearance,
  RootSettings,
  ThemeAppearanceSource,
  ThemeAppearanceSourceSnapshot,
  ThemeState,
} from '@fluentui-react-native/design';
import { flexToFluent, fluentToFlex } from '@fluentui-react-native/design/interop';
import { defaultFlexTokens, mockTheme } from '@fluentui-react-native/design/testing';
import { flexCoolTheme } from '@fluentui-react-native/design/themes';
import { ThemeContext, ThemeReference, useTheme } from '@fluentui-react-native/design/theming';
import type { Theme } from '@fluentui-react-native/design/theming';
import { ThemedRoot } from './themed-root';

function Probe({ roots, themes }: { roots?: RootSettings[]; themes?: ThemeState[] }) {
  const root = useRootSettings();
  const theme = useThemeState();
  roots?.push(root);
  themes?.push(theme);
  return null;
}

function FluentProbe({ themes }: { themes: Theme[] }) {
  themes.push(useTheme());
  return null;
}

function createAppearanceSource(initial: ThemeAppearanceSourceSnapshot = {}) {
  let snapshot = initial;
  const listeners = new Set<() => void>();
  return {
    source: {
      getSnapshot: () => snapshot,
      subscribe: (listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    } satisfies ThemeAppearanceSource,
    update(next: ThemeAppearanceSourceSnapshot) {
      snapshot = next;
      listeners.forEach((listener) => listener());
    },
    listeners,
  };
}

const keyEvent = {
  nativeEvent: { key: 'Tab', altKey: false, ctrlKey: false, metaKey: false, shiftKey: false },
  preventDefault: jest.fn(),
  stopPropagation: jest.fn(),
};
const pointerEvent = { nativeEvent: { pointerType: 'mouse' } };
const touchEvent = { nativeEvent: { touches: [{}] } };

describe('ThemedRoot', () => {
  function view(testID = 'root') {
    return screen.getByTestId(testID);
  }

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('provides default Flex tokens and forwards View props, children, and the ref', async () => {
    const roots: RootSettings[] = [];
    const themes: ThemeState[] = [];
    const ref = React.createRef<View>();
    const style = { flex: 1 };
    const onLayout = jest.fn();
    await render(
      <ThemedRoot ref={ref} testID="root" style={style} accessibilityLabel="Scene" onLayout={onLayout}>
        <Probe roots={roots} themes={themes} />
      </ThemedRoot>,
    );

    expect(themes[0].tokens).toEqual(defaultFlexTokens);
    expect(roots[0].inputModality).toBe('pointer');
    expect(StyleSheet.flatten(view().props.style)).toEqual({ ...style, backgroundColor: themes[0].tokens.color.surfaceNeutralFar.rest });
    expect(view().props.accessibilityLabel).toBe('Scene');
    expect(view().props.onLayout).toBe(onLayout);
    expect(view().props.theme).toBeUndefined();
    expect(view().props.appearance).toBeUndefined();
    expect(ref.current).not.toBeNull();
  });

  it('paints inside the provider, preserves caller styles and updates a mounted root without remounting', async () => {
    const theme = new FlexThemeReference({
      surfaces: { defaultSurface: 'pane', regions: { pane: { background: { color: ['white', 'black'] as const } } } },
    });
    const ref = React.createRef<View>();
    const nestedRef = React.createRef<View>();
    await render(
      <ThemedRoot ref={ref} testID="root" theme={theme} appearance={{ colorScheme: 'dark' }}>
        <ThemedRoot ref={nestedRef} testID="nested" />
        <ThemedRoot testID="explicit" surface={{ color: 'green' }} style={{ backgroundColor: 'red' }} />
      </ThemedRoot>,
    );
    const target = ref.current;
    const nestedTarget = nestedRef.current;
    expect(nestedTarget).not.toBeNull();
    expect(StyleSheet.flatten(view().props.style).backgroundColor).toBe('black');
    expect(view('nested').props.style).toBeUndefined();
    expect(StyleSheet.flatten(view('explicit').props.style).backgroundColor).toBe('red');
    expect(view('explicit').props).not.toHaveProperty('surface');
    await act(() => theme.updateSurfaces({ defaultSurface: { color: 'blue' } }));
    expect(StyleSheet.flatten(view().props.style).backgroundColor).toBe('blue');
    const style = { flex: 1 };
    await screen.rerender(
      <ThemedRoot ref={ref} testID="root" theme={theme} appearance={{ colorScheme: 'light' }} style={style} surface={false}>
        <ThemedRoot ref={nestedRef} testID="nested" />
      </ThemedRoot>,
    );
    expect(view().props.style).toBe(style);
    expect(ref.current).toBe(target);
    expect(nestedRef.current).toBe(nestedTarget);
  });

  it('does not request Flex tokens from a legacy root unless the requested background needs them', async () => {
    const theme = new ThemeReference(mockTheme);
    await render(
      <ThemedRoot testID="root" theme={theme}>
        <ThemedRoot testID="literal" surface={{ color: 'green' }} />
      </ThemedRoot>,
    );
    expect(view().props.style).toBeUndefined();
    expect(StyleSheet.flatten(view('literal').props.style).backgroundColor).toBe('green');
    await expect(screen.rerender(<ThemedRoot theme={theme} surface="content" />)).rejects.toThrow(/fluentToFlex/);
  });

  it('reselects inherited Card colors by appearance and resets scopes at explicit or raw theme boundaries', async () => {
    const theme = new FlexThemeReference({
      surfaces: { defaultCard: { color: 'red' }, regions: { window: { card: { color: ['white', 'black'] as const } } } },
    });
    const seen: unknown[] = [];
    function CardProbe() {
      const region = useCurrentSurface();
      const card = useCardSurface(useThemeState());
      seen.push([region?.value, card.rest]);
      return null;
    }
    await render(
      <ThemedRoot theme={theme} appearance={{ colorScheme: 'light' }} plugins={[fluentToFlex]}>
        <CardProbe />
        <ThemedRoot appearance={{ colorScheme: 'dark' }}>
          <CardProbe />
        </ThemedRoot>
        <ThemeProvider theme={theme}>
          <CardProbe />
        </ThemeProvider>
        <ThemeContext.Provider value={mockTheme}>
          <CardProbe />
        </ThemeContext.Provider>
      </ThemedRoot>,
    );
    expect(seen.slice(0, 3)).toEqual([
      ['window', 'white'],
      ['window', 'black'],
      [undefined, 'red'],
    ]);
    expect(seen[3]).toEqual([undefined, expect.anything()]);
  });

  it('tracks keyboard, pointer, and touch input without rerendering consumers', async () => {
    const roots: RootSettings[] = [];
    const themes: ThemeState[] = [];
    await render(
      <ThemedRoot testID="root">
        <Probe roots={roots} themes={themes} />
      </ThemedRoot>,
    );
    const root = roots[0];
    await act(() => view().props.onKeyDownCapture(keyEvent));
    expect(root.inputModality).toBe('keyboard');
    await act(() => view().props.onPointerDownCapture(pointerEvent));
    expect(root.inputModality).toBe('pointer');
    await act(() => view().props.onKeyDown(keyEvent));
    expect(root.inputModality).toBe('keyboard');
    await act(() => expect(view().props.onStartShouldSetResponderCapture(touchEvent)).toBe(false));
    expect(root.inputModality).toBe('pointer');
    expect(roots).toEqual([root]);
    expect(themes).toHaveLength(1);
    expect(keyEvent.preventDefault).not.toHaveBeenCalled();
    expect(keyEvent.stopPropagation).not.toHaveBeenCalled();
  });

  it('uses the cool palette when no theme is specified, even with a warm tone request', async () => {
    const themes: ThemeState[] = [];
    await render(
      <ThemedRoot appearance={{ colorScheme: 'dark', colorTone: 'warm' }}>
        <Probe themes={themes} />
      </ThemedRoot>,
    );

    const state = themes[0];
    expect(state.appearance.colorTone).toBe('warm');
    expect(state.tokens).toEqual(new FlexThemeReference({ base: flexCoolTheme }).resolveFlexTokens(state.appearance));
  });

  it('updates modality before invoking caller handlers and preserves responder ownership', async () => {
    const roots: RootSettings[] = [];
    const onKeyDown = jest.fn(() => expect(roots[0].inputModality).toBe('keyboard'));
    const onKeyDownCapture = jest.fn(() => expect(roots[0].inputModality).toBe('keyboard'));
    const onPointerDownCapture = jest.fn(() => expect(roots[0].inputModality).toBe('pointer'));
    const onStartShouldSetResponderCapture = jest.fn(() => {
      expect(roots[0].inputModality).toBe('pointer');
      return true;
    });
    await render(
      <ThemedRoot
        testID="root"
        onKeyDown={onKeyDown}
        onKeyDownCapture={onKeyDownCapture}
        onPointerDownCapture={onPointerDownCapture}
        onStartShouldSetResponderCapture={onStartShouldSetResponderCapture}
      >
        <Probe roots={roots} />
      </ThemedRoot>,
    );
    await act(() => {
      view().props.onKeyDownCapture(keyEvent);
      view().props.onKeyDown(keyEvent);
      view().props.onPointerDownCapture(pointerEvent);
      view().props.onKeyDownCapture(keyEvent);
      expect(view().props.onStartShouldSetResponderCapture(touchEvent)).toBe(true);
    });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onKeyDown).toHaveBeenCalledWith(keyEvent);
    expect(onKeyDownCapture).toHaveBeenCalledTimes(2);
    expect(onKeyDownCapture).toHaveBeenCalledWith(keyEvent);
    expect(onPointerDownCapture).toHaveBeenCalledTimes(1);
    expect(onPointerDownCapture).toHaveBeenCalledWith(pointerEvent);
    expect(onStartShouldSetResponderCapture).toHaveBeenCalledTimes(1);
    expect(onStartShouldSetResponderCapture).toHaveBeenCalledWith(touchEvent);
  });

  it('preserves the live context and handler identities across appearance changes', async () => {
    const roots: RootSettings[] = [];
    await render(
      <ThemedRoot testID="root">
        <Probe roots={roots} />
      </ThemedRoot>,
    );
    const handlers = view().props;
    await act(() => handlers.onKeyDownCapture(keyEvent));
    await screen.rerender(
      <ThemedRoot testID="root" appearance={{ colorScheme: 'dark' }}>
        <Probe roots={roots} />
      </ThemedRoot>,
    );
    expect(roots.length).toBeGreaterThan(1);
    expect(roots.every((root) => root === roots[0])).toBe(true);
    expect(roots[0].inputModality).toBe('keyboard');
    expect(view().props.onKeyDownCapture).toBe(handlers.onKeyDownCapture);
    expect(view().props.onPointerDownCapture).toBe(handlers.onPointerDownCapture);
  });

  it('shares modality through nested roots even when a nested root replaces the theme', async () => {
    const roots: RootSettings[] = [];
    const nestedRoots: RootSettings[] = [];
    const onKeyDown = jest.fn();
    const onKeyDownCapture = jest.fn();
    const onPointerDownCapture = jest.fn();
    const onStartShouldSetResponderCapture = jest.fn(() => false);
    await render(
      <ThemedRoot testID="root">
        <Probe roots={roots} />
        <ThemedRoot testID="plain">
          <ThemedRoot
            testID="nested"
            theme={new FlexThemeReference()}
            onKeyDown={onKeyDown}
            onKeyDownCapture={onKeyDownCapture}
            onPointerDownCapture={onPointerDownCapture}
            onStartShouldSetResponderCapture={onStartShouldSetResponderCapture}
          >
            <Probe roots={nestedRoots} />
          </ThemedRoot>
        </ThemedRoot>
      </ThemedRoot>,
    );
    expect(nestedRoots[0]).toBe(roots[0]);
    for (const event of ['onKeyDown', 'onKeyDownCapture', 'onPointerDownCapture', 'onStartShouldSetResponderCapture']) {
      expect(view('plain').props[event]).toBeUndefined();
    }
    expect(view('nested').props.onKeyDown).toBe(onKeyDown);
    expect(view('nested').props.onKeyDownCapture).toBe(onKeyDownCapture);
    expect(view('nested').props.onPointerDownCapture).toBe(onPointerDownCapture);
    expect(view('nested').props.onStartShouldSetResponderCapture).toBe(onStartShouldSetResponderCapture);
    await act(() => view().props.onKeyDownCapture(keyEvent));
    expect(nestedRoots[0].inputModality).toBe('keyboard');
    expect(nestedRoots).toHaveLength(1);
  });

  it('isolates independent scene roots', async () => {
    const first: RootSettings[] = [];
    const second: RootSettings[] = [];
    await render(
      <>
        <ThemedRoot testID="root">
          <Probe roots={first} />
        </ThemedRoot>
        <ThemedRoot testID="second">
          <Probe roots={second} />
        </ThemedRoot>
      </>,
    );
    await act(() => view().props.onKeyDownCapture(keyEvent));
    expect(first[0]).not.toBe(second[0]);
    expect(first[0].inputModality).toBe('keyboard');
    expect(second[0].inputModality).toBe('pointer');
  });

  it.each(['macos', 'windows', 'win32', 'web', 'ios', 'android'])('uses supported event surfaces on %s', async (platform) => {
    // win32 is a runtime platform supported by adapters, but is absent from core RN's OS union.
    jest.replaceProperty(Platform, 'OS', platform as typeof Platform.OS);
    await render(<ThemedRoot testID="root" />);
    expect(view().props.onPointerDownCapture).toEqual(expect.any(Function));
    expect(view().props.onStartShouldSetResponderCapture).toEqual(expect.any(Function));
    if (platform === 'ios' || platform === 'android') {
      expect(view().props.onKeyDown).toBeUndefined();
      expect(view().props.onKeyDownCapture).toBeUndefined();
    } else {
      expect(view().props.onKeyDown).toEqual(expect.any(Function));
      expect(view().props.onKeyDownCapture).toEqual(expect.any(Function));
    }
  });

  it('inherits a ThemeProvider source and overrides only requested appearance fields', async () => {
    const parentThemes: ThemeState[] = [];
    const nestedThemes: ThemeState[] = [];
    const theme = new FlexThemeReference({
      base: ({ colorScheme }) => ({ color: { backgroundBrandHeavy: colorScheme === 'dark' ? '#111111' : '#eeeeee' } }),
    });
    await render(
      <ThemeProvider theme={theme} appearance={{ colorScheme: 'dark', contrast: 'highContrast' }}>
        <ThemedRoot testID="root">
          <Probe themes={parentThemes} />
          <ThemedRoot appearance={{ interfaceLevel: 'elevated' }}>
            <Probe themes={nestedThemes} />
          </ThemedRoot>
        </ThemedRoot>
      </ThemeProvider>,
    );
    expect(nestedThemes[0].tokens.color.backgroundBrandHeavy.rest).toBe('#111111');
    expect(nestedThemes[0].appearance).toEqual({
      colorScheme: 'dark',
      contrast: 'highContrast',
      interfaceLevel: 'elevated',
      colorTone: 'cool',
    });
    expect(parentThemes[0].appearance.interfaceLevel).toBe('base');
    await act(() => theme.update({ spacing: { componentBase100: 21 } }));
    expect(nestedThemes[nestedThemes.length - 1].tokens.spacing.componentBase100).toBe(21);
  });

  it('inherits live appearance sources and merges fallback fields from provider boundaries', async () => {
    const appearance = createAppearanceSource();
    const themes: ThemeState[] = [];
    await render(
      <ThemeProvider
        theme={new FlexThemeReference()}
        appearanceSource={appearance.source}
        fallbackAppearance={{ colorScheme: 'dark', contrast: 'highContrast' }}
      >
        <ThemedRoot fallbackAppearance={{ interfaceLevel: 'elevated' }}>
          <ThemedRoot>
            <Probe themes={themes} />
          </ThemedRoot>
        </ThemedRoot>
      </ThemeProvider>,
    );
    expect(themes[0].appearance).toEqual({ colorScheme: 'dark', contrast: 'highContrast', interfaceLevel: 'elevated', colorTone: 'cool' });
    await act(() => appearance.update({ colorScheme: 'light', contrast: 'standard' }));
    expect(themes[themes.length - 1].appearance).toEqual({
      colorScheme: 'light',
      contrast: 'standard',
      interfaceLevel: 'elevated',
      colorTone: 'cool',
    });
    await screen.unmount();
    expect(appearance.listeners.size).toBe(0);
  });

  it('inherits an explicit color tone through nested roots', async () => {
    const outer: ThemeState[] = [];
    const inherited: ThemeState[] = [];
    const overridden: ThemeState[] = [];
    await render(
      <ThemeProvider theme={new FlexThemeReference()} appearance={{ colorTone: 'warm' }}>
        <ThemedRoot>
          <Probe themes={outer} />
          <ThemedRoot appearance={{ colorScheme: 'dark' }}>
            <Probe themes={inherited} />
            <ThemedRoot appearance={{ colorTone: 'cool' }}>
              <Probe themes={overridden} />
            </ThemedRoot>
          </ThemedRoot>
        </ThemedRoot>
      </ThemeProvider>,
    );
    expect(outer[0].appearance.colorTone).toBe('warm');
    expect(inherited[0].appearance).toMatchObject({ colorScheme: 'dark', colorTone: 'warm' });
    expect(overridden[0].appearance).toMatchObject({ colorScheme: 'dark', colorTone: 'cool' });
  });

  it('resolves tone from the provider, then the source, then the fallback, then cool', async () => {
    const fromProvider: ThemeState[] = [];
    const fromSource: ThemeState[] = [];
    const fromFallback: ThemeState[] = [];
    const fromRootFallback: ThemeState[] = [];
    const fromDefault: ThemeState[] = [];
    const sourceWarm = new FlexThemeReference({ appearance: { colorTone: 'warm' }, fallbackAppearance: { colorTone: 'cool' } });
    const fallbackWarm = new FlexThemeReference({ fallbackAppearance: { colorTone: 'warm' } });
    await render(
      <>
        <ThemeProvider theme={sourceWarm} appearance={{ colorTone: 'cool' }}>
          <ThemedRoot>
            <Probe themes={fromProvider} />
          </ThemedRoot>
        </ThemeProvider>
        <ThemeProvider theme={sourceWarm}>
          <ThemedRoot>
            <Probe themes={fromSource} />
          </ThemedRoot>
        </ThemeProvider>
        <ThemeProvider theme={fallbackWarm}>
          <ThemedRoot>
            <Probe themes={fromFallback} />
          </ThemedRoot>
        </ThemeProvider>
        <ThemedRoot theme={new FlexThemeReference()} fallbackAppearance={{ colorTone: 'warm' }}>
          <ThemedRoot>
            <Probe themes={fromRootFallback} />
          </ThemedRoot>
        </ThemedRoot>
        <ThemeProvider theme={new FlexThemeReference()}>
          <ThemedRoot>
            <Probe themes={fromDefault} />
          </ThemedRoot>
        </ThemeProvider>
      </>,
    );
    expect(fromProvider[0].appearance.colorTone).toBe('cool');
    expect(fromSource[0].appearance.colorTone).toBe('warm');
    expect(fromFallback[0].appearance.colorTone).toBe('warm');
    expect(fromRootFallback[0].appearance.colorTone).toBe('warm');
    expect(fromDefault[0].appearance.colorTone).toBe('cool');
  });

  it('can opt an inherited fixed appearance back into the inherited system source', async () => {
    const appearance = createAppearanceSource({ colorScheme: 'light' });
    const themes: ThemeState[] = [];
    await render(
      <ThemedRoot appearance={{ colorScheme: 'dark' }} appearanceSource={appearance.source}>
        <ThemedRoot appearance={{ colorScheme: 'system' }}>
          <Probe themes={themes} />
        </ThemedRoot>
      </ThemedRoot>,
    );
    expect(themes[0].appearance.colorScheme).toBe('light');
    await act(() => appearance.update({ colorScheme: 'dark' }));
    expect(themes[themes.length - 1].appearance.colorScheme).toBe('dark');
  });

  it('propagates source fallback changes when the source is invalidated', async () => {
    const fallback: Partial<ResolvedThemeAppearance> = { colorScheme: 'dark' };
    const theme = new FlexThemeReference({
      appearanceSource: createAppearanceSource().source,
      fallbackAppearance: fallback,
    });
    const themes: ThemeState[] = [];
    await render(
      <ThemedRoot theme={theme}>
        <ThemedRoot>
          <Probe themes={themes} />
        </ThemedRoot>
      </ThemedRoot>,
    );
    expect(themes[0].appearance.colorScheme).toBe('dark');
    await act(() => {
      fallback.colorScheme = 'light';
      theme.invalidate();
    });
    expect(themes[themes.length - 1].appearance.colorScheme).toBe('light');
  });

  it('lets a nested root replace the appearance source without replacing the theme', async () => {
    const outer = createAppearanceSource({ colorScheme: 'dark' });
    const inner = createAppearanceSource({ colorScheme: 'light' });
    const themes: ThemeState[] = [];
    await render(
      <ThemedRoot theme={new FlexThemeReference({ base: { spacing: { componentBase100: 23 } } })} appearanceSource={outer.source}>
        <ThemedRoot appearanceSource={inner.source}>
          <Probe themes={themes} />
        </ThemedRoot>
      </ThemedRoot>,
    );
    expect(themes[0].appearance.colorScheme).toBe('light');
    expect(themes[0].tokens.spacing.componentBase100).toBe(23);
    await act(() => inner.update({ colorScheme: 'dark' }));
    expect(themes[themes.length - 1].appearance.colorScheme).toBe('dark');
  });

  it('uses an explicit theme configuration rather than inheriting appearance overrides', async () => {
    const themes: ThemeState[] = [];
    await render(
      <ThemedRoot appearance={{ colorScheme: 'dark', contrast: 'highContrast' }}>
        <ThemedRoot
          theme={
            new FlexThemeReference({
              base: { spacing: { componentBase100: 25 } },
              appearance: { colorScheme: 'light', contrast: 'standard' },
            })
          }
        >
          <Probe themes={themes} />
        </ThemedRoot>
      </ThemedRoot>,
    );
    expect(themes[0].appearance.colorScheme).toBe('light');
    expect(themes[0].appearance.contrast).toBe('standard');
    expect(themes[0].tokens.spacing.componentBase100).toBe(25);
  });

  it('inherits the nearest raw legacy theme rather than a more distant source', async () => {
    const themes: ThemeState[] = [];
    const legacyTheme = {
      ...mockTheme,
      colors: { ...mockTheme.colors, neutralBackground2: '#123456' },
      host: { ...mockTheme.host, appearance: 'dark' as const },
    };
    await render(
      <ThemedRoot appearance={{ colorTone: 'warm' }} plugins={[fluentToFlex]}>
        <ThemeContext.Provider value={legacyTheme}>
          <ThemedRoot>
            <Probe themes={themes} />
          </ThemedRoot>
        </ThemeContext.Provider>
      </ThemedRoot>,
    );
    expect(themes[0].tokens.color.backgroundNeutralSubtle.rest).toBe('#123456');
    expect(themes[0].appearance.colorScheme).toBe('dark');
    expect(themes[0].appearance.colorTone).toBe('cool');
  });

  it('inherits plugins across explicit sources, overriding only the matching route and isolating caches', async () => {
    const fluent = new ThemeReference(mockTheme);
    const flex = new FlexThemeReference();
    const states: ThemeState[] = [];
    const themes: Theme[] = [];
    const custom = { ...fluentToFlex, convert: jest.fn(() => defaultFlexTokens) };
    const reverse = { ...flexToFluent, convert: jest.fn(() => mockTheme) };
    await render(
      <ThemedRoot theme={fluent} plugins={[fluentToFlex, flexToFluent]} testID="root">
        <Probe themes={states} />
        <ThemeProvider theme={fluent} plugins={[custom]}>
          <Probe themes={states} />
          <ThemedRoot plugins={[custom]}>
            <Probe themes={states} />
          </ThemedRoot>
          <ThemeProvider theme={flex}>
            <FluentProbe themes={themes} />
          </ThemeProvider>
        </ThemeProvider>
        <ThemeProvider theme={flex} plugins={[reverse]}>
          <FluentProbe themes={themes} />
        </ThemeProvider>
        <Probe themes={states} />
      </ThemedRoot>,
    );
    expect(view().props).not.toHaveProperty('plugins');
    expect(custom.convert).toHaveBeenCalledTimes(1);
    expect(states[1].tokens).toBe(defaultFlexTokens);
    expect(states[1].themeStyles).not.toBe(states[0].themeStyles);
    expect(states[2]).toBe(states[1]);
    expect(states[3]).toBe(states[0]);
    expect(themes[0]).not.toBe(mockTheme);
    expect(themes[1]).toBe(mockTheme);
  });

  it('uses an explicitly registered Fluent projection for Office unless an exact route is supplied', async () => {
    const theme = new ThemeReference(new ThemeReference({ family: 'office', base: mockTheme }));
    const states: ThemeState[] = [];
    const custom = { from: 'office', to: 'flex', convert: jest.fn(() => defaultFlexTokens) } as const;
    await render(
      <ThemedRoot theme={theme} plugins={[fluentToFlex]}>
        <Probe themes={states} />
        <ThemedRoot plugins={[custom]}>
          <Probe themes={states} />
        </ThemedRoot>
      </ThemedRoot>,
    );
    expect(states[0].isFluentFallback).toBe(true);
    expect(states[0].tokens).not.toBe(defaultFlexTokens);
    expect(states[1].tokens).toBe(defaultFlexTokens);
  });

  it('requires a registered adapter only for cross-model reads, even after caching a conversion', async () => {
    const theme = new ThemeReference(mockTheme);
    const scene = (clear: boolean) => (
      <ThemedRoot theme={theme} plugins={[fluentToFlex]}>
        <ThemedRoot plugins={clear ? [] : undefined}>
          <Probe />
        </ThemedRoot>
      </ThemedRoot>
    );
    await render(scene(false));
    await expect(screen.rerender(scene(true))).rejects.toThrow(/fluentToFlex.*design\/interop/);
  });

  it('does not silently return a default Fluent theme under a Flex root', async () => {
    await expect(
      render(
        <ThemedRoot>
          <FluentProbe themes={[]} />
        </ThemedRoot>,
      ),
    ).rejects.toThrow(/flexToFluent.*design\/interop/);
  });

  it('rejects ambiguous registrations on the same boundary', async () => {
    await expect(render(<ThemedRoot plugins={[fluentToFlex, { ...fluentToFlex }]} />)).rejects.toThrow('Duplicate theme plugin');
  });

  it('reports a missing scene root instead of returning an untracked modality', async () => {
    await expect(render(<Probe />)).rejects.toThrow('useRootSettings must be used within a ThemedRoot or RootInputProvider.');
  });
});
