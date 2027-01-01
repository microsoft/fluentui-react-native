/** @jsxImportSource @fluentui-react-native/framework-base */
import * as React from 'react';
import { PlatformColor, StyleSheet, Text } from 'react-native';
import type { View } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import { FlexThemeReference, ThemeProvider, useCardSurface, useThemeState } from '@fluentui-react-native/design';
import type { ThemeSurface } from '@fluentui-react-native/design';
import { getComponentTokens } from '@fluentui-react-native/design/styling';
import { defaultFlexTokens } from '@fluentui-react-native/design/testing';
import { render } from '../../common/renderWithTheme';
import { buttonTokenDefinition } from '../button/button.styles';
import { Card } from '../card/card';
import { ThemedRoot } from '../themed-root/themed-root';
import { Surface } from './surface';

describe('Surface', () => {
  it('SRF-001 forwards the native ref, props and children and keeps caller style last across region changes', async () => {
    const ref = React.createRef<View>();
    const onLayout = jest.fn();
    const component = await render(
      <Surface
        ref={ref}
        testID="region"
        value="content"
        card={{ color: 'red' }}
        tooltip="Details"
        onLayout={onLayout}
        style={[{ borderRadius: 12, borderWidth: 2 }, { backgroundColor: 'blue' }]}
      >
        <Text>Report</Text>
      </Surface>,
    );
    const root = component.getByTestId('region');
    const target = ref.current;
    expect(target).not.toBeNull();
    expect(component.getByText('Report')).toBeOnTheScreen();
    expect(root.props.tooltip).toBe('Details');
    expect(root.props).not.toHaveProperty('value');
    expect(root.props).not.toHaveProperty('card');
    expect(root.props.accessible).not.toBe(true);
    expect(root.props.focusable).not.toBe(true);
    expect(StyleSheet.flatten(root.props.style)).toEqual({ borderRadius: 12, borderWidth: 2, backgroundColor: 'blue' });
    await fireEvent(root, 'layout', { nativeEvent: { layout: { width: 80, height: 40, x: 0, y: 0 } } });
    expect(onLayout).toHaveBeenCalledTimes(1);
    await component.rerender(<Surface ref={ref} value="sidebar" />);
    expect(ref.current).toBe(target);
    await component.unmount();
    expect(ref.current).toBeNull();
  });

  it('SRF-002 paints stock roles, a direct token and a native color pair from the effective appearance', async () => {
    const roles: ThemeSurface[] = ['window', 'content', 'pane', 'sidebar', 'menu', 'popover', 'tooltip'];
    const opaque = PlatformColor('windowBackgroundColor');
    const theme = new FlexThemeReference({ appearance: { colorScheme: 'light' } });
    const component = await render(
      <ThemeProvider theme={theme}>
        {roles.map((role) => (
          <Surface key={role} value={role} testID={role} />
        ))}
        <Surface value={{ flex: 'surfaceNeutralFarther' }} testID="direct" />
        <Surface value={{ color: [opaque, 'black'] }} testID="pair" />
      </ThemeProvider>,
    );
    const fill = (id: string) => StyleSheet.flatten(component.getByTestId(id).props.style).backgroundColor;
    const colors = defaultFlexTokens.color;
    expect(fill('window')).toBe(colors.surfaceNeutralFar.rest);
    expect(fill('content')).toBe(colors.surfaceNeutralNear.rest);
    for (const role of roles.slice(2)) expect(fill(role)).toBe(colors.surfaceNeutralNearer.rest);
    expect(fill('direct')).toBe(colors.surfaceNeutralFarther.rest);
    expect(fill('pair')).toBe(opaque);
  });

  it('SRF-003 SRF-005 scopes Card policy to the painted region, independently of caller style', async () => {
    const theme = new FlexThemeReference({
      surfaces: {
        defaultSurface: 'sidebar',
        defaultCard: { color: 'gray' },
        regions: { sidebar: { background: { color: 'black' }, card: { color: 'blue' } } },
      },
    });
    const component = await render(
      <ThemedRoot theme={theme} surface="sidebar">
        <Card testID="root-card" />
        <Surface testID="default">
          <Surface value="sidebar" style={{ backgroundColor: 'red' }}>
            <Card testID="styled" />
          </Surface>
          <Surface value="sidebar" card={{ color: 'green' }}>
            <Card testID="local" />
          </Surface>
          <Surface value={{ color: 'white' }}>
            <Card testID="direct" />
          </Surface>
          <Card testID="sibling" />
        </Surface>
      </ThemedRoot>,
    );
    const fill = (id: string) => StyleSheet.flatten(component.getByTestId(id).props.style).backgroundColor;
    expect(fill('default')).toBe('black');
    expect(fill('root-card')).toBe('blue');
    expect(fill('styled')).toBe('blue');
    expect(fill('local')).toBe('green');
    expect(fill('direct')).toBe('gray');
    expect(fill('sibling')).toBe('blue');
  });

  it('SRF-004 shares the exact theme and compiled component cache, not the individual background', async () => {
    const theme = new FlexThemeReference({ surfaces: { defaultCard: { color: '#dedede' } } });
    function useValues() {
      const state = useThemeState();
      return { state, card: useCardSurface(state), compiled: getComponentTokens(state, buttonTokenDefinition) };
    }
    const observed = new Map<string, ReturnType<typeof useValues>>();
    function Probe({ id }: { id: string }) {
      observed.set(id, useValues());
      return null;
    }
    await render(
      <ThemeProvider theme={theme}>
        <Probe id="parent" />
        <Surface value="pane">
          <Probe id="pane" />
        </Surface>
        <Surface value="sidebar" card={{ color: 'red' }}>
          <Probe id="sidebar" />
        </Surface>
        <Surface value={{ color: 'blue' }}>
          <Probe id="direct" />
        </Surface>
      </ThemeProvider>,
    );
    const parent = observed.get('parent')!;
    for (const id of ['pane', 'sidebar', 'direct']) {
      const sibling = observed.get(id)!;
      expect(sibling.state).toBe(parent.state);
      expect(sibling.state.tokens).toBe(parent.state.tokens);
      expect(sibling.state.themeStyles).toBe(parent.state.themeStyles);
      expect(sibling.compiled).toBe(parent.compiled);
    }
    expect(observed.get('pane')!.card).toBe(parent.card);
    expect(observed.get('direct')!.card).toBe(parent.card);
    expect(observed.get('sidebar')!.card.rest).toBe('red');

    await act(async () => theme.updateSurfaces({ defaultCard: { color: 'green' } }));
    const next = observed.get('pane')!;
    expect(next.state).not.toBe(parent.state);
    expect(next.state.themeStyles).not.toBe(parent.state.themeStyles);
    expect(next.compiled).not.toBe(parent.compiled);
    expect(next.card.rest).toBe('green');
    expect(next.card).toBe(observed.get('direct')!.card);
  });
});
