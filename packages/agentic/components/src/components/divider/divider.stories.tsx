/** @jsxImportSource @fluentui-react-native/framework-base */
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../text/text';

import type { Meta, StoryObj } from '@storybook/react-native';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';

import { Divider } from './divider';
import type { DividerLayout } from './divider.types';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import overview from './spec/overview.json';

type StoryGroupProps = {
  children: ReactNode;
  label: string;
};

const StoryGroup = ({ children, label }: StoryGroupProps) => (
  <View style={styles.group}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.stack}>{children}</View>
  </View>
);

const starIcon = { fontSource: { codepoint: 0x2605, fontFamily: 'Arial' } } as const;

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  args: {
    layout: 'center',
    showContent: true,
    vertical: false,
  },
  argTypes: {
    layout: { control: 'select', options: ['center', 'start', 'end'] satisfies DividerLayout[] },
    showContent: { control: 'boolean' },
    vertical: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Divider separates content groups with a non-interactive separator line and optional icon-and-label content. Use it for section boundaries that need explicit visual reinforcement.',
      },
    },
  },
};

export default meta;

type Story = WdioStory<StoryObj<typeof Divider>>;

export const NativeSemantics: Story = {
  render: () => (
    <View style={styles.nativeFrame}>
      <Divider testID="divider-native-section" label="Details" accessibilityLabel="End of details" />
    </View>
  ),
  wdio: [
    desktopIt('DIV-005 exposes the caller-named native separator within its constrained container', async ({ browser, expect }) => {
      const originalWindow = await browser.getWindowRect();
      try {
        // The small native startup window can leave no preview height above the addons panel.
        await browser.setWindowRect(0, 0, Math.max(originalWindow.width, 1024), Math.max(originalWindow.height, 768));
        const divider = await browser.$('~divider-native-section');
        await expect(divider).toExist();
        expect(await divider.getTagName()).toBe('separator');
        expect(await divider.getProperty('name')).toBe('End of details');
        await browser.waitUntil(async () => (await browser.getElementRect(await divider.elementId)).height > 0);
        const bounds = await browser.getElementRect(await divider.elementId);
        expect(bounds.width).toBeGreaterThan(0);
        expect(bounds.width).toBeLessThanOrEqual(241);
        expect(bounds.height).toBeGreaterThan(0);
      } finally {
        await browser.setWindowRect(originalWindow.x, originalWindow.y, originalWindow.width, originalWindow.height);
      }
    }),
  ],
};

export const Default: Story = {
  args: {
    label: 'Text',
  },
};

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="divider"
      inventory={overview}
      examples={{
        center: (
          <View style={{ width: 170 }}>
            <Divider label="Details" />
          </View>
        ),
        start: (
          <View style={{ width: 170 }}>
            <Divider label="Details" layout="start" />
          </View>
        ),
        end: (
          <View style={{ width: 170 }}>
            <Divider label="Details" layout="end" />
          </View>
        ),
        line: (
          <View style={{ width: 170 }}>
            <Divider showContent={false} />
          </View>
        ),
        icon: (
          <View style={{ width: 170 }}>
            <Divider icon={starIcon} />
          </View>
        ),
        vertical: (
          <View style={{ height: 120 }}>
            <Divider vertical label="Or" />
          </View>
        ),
      }}
    />
  ),
};

export const Layout: Story = {
  render: () => (
    <StoryGroup label="Layout">
      <Divider layout="center" label="Center" />
      <Divider layout="start" label="Start" />
      <Divider layout="end" label="End" />
    </StoryGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Center is the default. Start and End reserve a small stub on the leading or trailing side.',
      },
    },
  },
};

export const Orientation: Story = {
  render: () => (
    <View style={styles.orientationGrid}>
      <View style={styles.orientationItem}>
        <Text style={styles.caption}>Horizontal</Text>
        <Divider label="Section" />
      </View>
      <View style={styles.orientationItem}>
        <Text style={styles.caption}>Vertical</Text>
        <View style={styles.verticalDemo}>
          <Divider label="Section" vertical />
        </View>
      </View>
    </View>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Vertical dividers switch the root to a column layout and keep the label and icon horizontal.',
      },
    },
  },
};

export const Icon: Story = {
  render: () => (
    <StoryGroup label="Icon">
      <Divider icon={starIcon} label="With icon" />
      <Divider icon={starIcon} label={null} />
      <Divider icon={starIcon} label="Hidden content" showContent={false} />
    </StoryGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The optional 20-unit icon shares the label’s neutral foreground. Use showContent to hide both without clearing the slots.',
      },
    },
  },
};

const styles = StyleSheet.create({
  nativeFrame: {
    width: 240,
  },
  caption: {
    fontSize: 11,
    fontWeight: '600',
  },
  group: {
    alignItems: 'flex-start',
    gap: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
  orientationGrid: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  orientationItem: {
    alignItems: 'flex-start',
    gap: 8,
    width: 220,
  },
  stack: {
    alignItems: 'stretch',
    gap: 12,
    width: 280,
  },
  story: {
    alignItems: 'flex-start',
    gap: 16,
  },
  verticalCell: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 72,
  },
  verticalDemo: {
    alignItems: 'stretch',
    flexDirection: 'row',
    height: 160,
    width: 220,
  },
  verticalRow: {
    alignItems: 'stretch',
    flexDirection: 'row',
    gap: 12,
    height: 160,
  },
});
