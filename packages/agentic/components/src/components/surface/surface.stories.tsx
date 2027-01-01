import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import { useCurrentSurface } from '@fluentui-react-native/design';
import type { ThemeSurface } from '@fluentui-react-native/design';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';
import { StoryStatus } from '../../common/StoryStatus.story-helpers';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import { Button } from '../button/button';
import { Card } from '../card/card';
import { Text } from '../text/text';
import { ThemedRoot } from '../themed-root/themed-root';
import overview from './spec/overview.json';
import { Surface } from './surface';
import type { SurfaceProps } from './surface.types';

const regions: ThemeSurface[] = ['window', 'content', 'pane', 'sidebar', 'menu', 'popover', 'tooltip'];
const styles = StyleSheet.create({
  sample: { padding: 12, gap: 8 },
  rounded: { borderWidth: 1, borderColor: '#808080', borderRadius: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});

const meta: Meta<typeof Surface> = {
  title: 'Components/Surface',
  component: Surface,
  args: { value: 'content' },
  argTypes: { value: { control: 'select', options: regions }, card: { control: false } },
  parameters: { docs: { description: { component: 'A View with a theme-defined region background and contextual Card fill.' } } },
};
export default meta;
type Story = WdioStory<StoryObj<typeof Surface>>;

function Sample({ style, ...props }: SurfaceProps) {
  return (
    <Surface {...props} style={[styles.sample, style]}>
      <Text>Workspace</Text>
      <Card content={{ children: <Text>Project notes</Text> }} />
    </Surface>
  );
}

export const Default: Story = { render: (args) => <Sample {...args} testID="surface-default" /> };

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="surface"
      inventory={overview}
      examples={{
        default: <Sample />,
        ...Object.fromEntries(regions.map((region) => [region, <Sample key={region} value={region} />])),
        flex: <Sample value={{ flex: 'surfaceNeutralFarther' }} />,
        color: <Sample value={{ color: ['#edf5ff', '#162c42'] as const }} style={styles.rounded} />,
        dark: (
          <ThemedRoot appearance={{ colorScheme: 'dark' }} surface="window">
            <Sample value={{ color: ['#edf5ff', '#162c42'] as const }} style={styles.rounded} />
          </ThemedRoot>
        ),
        card: <Sample value="window" card={{ flex: 'surfaceNeutralNearer' }} />,
      }}
    />
  ),
};

export const CardFills: Story = {
  parameters: { docs: { description: { story: 'Compare the inherited, token-based and explicit Card fills on the same background.' } } },
  render: () => (
    <View style={styles.row}>
      <Sample value="window" />
      <Sample value="window" card={{ flex: 'surfaceNeutralNearer' }} />
      <Sample value="window" card={{ color: ['#dceeff', '#243752'] as const }} />
    </View>
  ),
};

function RegionAction({ changeRegion }: { changeRegion: () => void }) {
  const [presses, setPresses] = useState(0);
  const region = useCurrentSurface()?.value;
  const activate = () => {
    setPresses((count) => count + 1);
    changeRegion();
  };
  return (
    <View style={styles.sample}>
      <Button testID="surface-change" content="Change region" onPress={activate} onAccessibilityTap={activate} />
      <StoryStatus testID="surface-region">{`${region}: ${presses}`}</StoryStatus>
    </View>
  );
}

function RegionScene() {
  const [sidebar, setSidebar] = useState(false);
  return (
    <ThemedRoot surface="window" style={styles.sample}>
      <Surface value={sidebar ? 'sidebar' : 'content'} style={styles.sample}>
        <Card content={{ children: <RegionAction changeRegion={() => setSidebar((previous) => !previous)} /> }} />
      </Surface>
    </ThemedRoot>
  );
}

export const NativeStructure: Story = {
  render: () => <RegionScene />,
  parameters: { docs: { description: { story: 'A nested action retains its state when its containing region changes.' } } },
  wdio: [
    desktopIt(
      'SRF-001 SRF-003 keeps a nested Card action accessible and mounted across region changes',
      { requires: ['click'] },
      async ({ browser, expect }) => {
        const action = await browser.$('~surface-change');
        const status = await browser.$('~surface-region');
        expect(await action.getTagName()).toBe('button');
        expect(await action.getProperty('name')).toBe('Change region');
        await expect(status).toHaveText('content: 0');
        await action.click();
        await expect(status).toHaveText('sidebar: 1');
        await action.click();
        await expect(status).toHaveText('content: 2');
      },
    ),
  ],
};
