import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import { useRootInputModality } from '@fluentui-react-native/design';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';
import { StoryStatus } from '../../common/StoryStatus.story-helpers';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import { Button } from '../button/button';
import { Card } from '../card/card';
import { Surface } from '../surface/surface';
import { Text } from '../text/text';
import overview from './spec/overview.json';
import { ThemedRoot } from './themed-root';

const meta: Meta<typeof ThemedRoot> = {
  title: 'Components/ThemedRoot',
  component: ThemedRoot,
  parameters: { docs: { description: { component: 'A scene View with inherited appearance, surface and input modality.' } } },
};
export default meta;
type Story = WdioStory<StoryObj<typeof ThemedRoot>>;

const styles = StyleSheet.create({
  sample: { padding: 12, gap: 8 },
  backdrop: { backgroundColor: '#c9ddf8' },
});

const content = <Card content={{ children: <Text>Project notes</Text> }} />;

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="themed-root"
      inventory={overview}
      examples={{
        light: (
          <ThemedRoot appearance={{ colorScheme: 'light' }} surface="window" style={styles.sample}>
            {content}
          </ThemedRoot>
        ),
        dark: (
          <ThemedRoot appearance={{ colorScheme: 'dark' }} surface="window" style={styles.sample}>
            {content}
          </ThemedRoot>
        ),
        nested: (
          <Surface value="sidebar" card={{ flex: 'surfaceNeutralNear' }}>
            <ThemedRoot style={styles.sample}>{content}</ThemedRoot>
          </Surface>
        ),
        transparent: (
          <View style={styles.backdrop}>
            <ThemedRoot appearance={{ colorScheme: 'light' }} surface={false} style={styles.sample}>
              {content}
            </ThemedRoot>
          </View>
        ),
      }}
    />
  ),
};

function SceneAction({ toggle }: { toggle: () => void }) {
  const [count, setCount] = useState(0);
  const modality = useRootInputModality();
  const onPress = () => {
    setCount((previous) => previous + 1);
    toggle();
  };
  return (
    <>
      <Button content="Change appearance" testID="themed-root-toggle" onPress={onPress} onAccessibilityTap={onPress} />
      <StoryStatus testID="themed-root-status">{`${modality}: ${count}`}</StoryStatus>
    </>
  );
}

function Scene() {
  const [dark, setDark] = useState(false);
  return (
    <ThemedRoot appearance={{ colorScheme: dark ? 'dark' : 'light' }} surface={dark ? 'window' : false} style={styles.sample}>
      <SceneAction toggle={() => setDark((previous) => !previous)} />
    </ThemedRoot>
  );
}

export const ChangeAppearance: Story = {
  render: () => <Scene />,
  wdio: [
    desktopIt(
      'THR-001 THR-003 preserves child state and scene input across paint changes',
      { requires: ['click'] },
      async ({ browser, expect }) => {
        const action = await browser.$('~themed-root-toggle');
        const status = await browser.$('~themed-root-status');
        expect(await action.getProperty('name')).toBe('Change appearance');
        await action.click();
        await expect(status).toHaveText('pointer: 1');
        await action.click();
        await expect(status).toHaveText('pointer: 2');
      },
    ),
  ],
};
