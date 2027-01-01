/** @jsxImportSource @fluentui-react-native/framework-base */
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../text/text';

import type { Meta, StoryObj } from '@storybook/react-native';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';

import { ProgressBar } from './progress-bar';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import overview from './spec/overview.json';

type StoryGroupProps = {
  children: ReactNode;
  label: string;
};

const StoryGroup = ({ children, label }: StoryGroupProps) => (
  <View style={styles.group}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.row}>{children}</View>
  </View>
);

const meta: Meta<typeof ProgressBar> = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  args: {
    label: 'Uploading photos',
    progress: 42,
    showValueText: true,
    status: 'neutral',
    type: 'determinate',
  },
  argTypes: {
    progress: { control: { type: 'number', min: 0, max: 100, step: 1 } },
    showValidationIcon: { control: 'boolean' },
    showValueText: { control: 'boolean' },
    status: { control: 'select', options: ['neutral', 'error', 'success'] },
    type: { control: 'select', options: ['determinate', 'indeterminate', 'static'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'ProgressBar communicates measured progress, continuous work in flight, or a snapshot value. Prefer Determinate when a percentage is known, use Indeterminate only while the total is unknown, and use Static for a non-animating snapshot.',
      },
    },
  },
};

export default meta;

type Story = WdioStory<StoryObj<typeof ProgressBar>>;

export const NativeSemantics: Story = {
  render: () => (
    <View style={styles.nativeFrame}>
      <ProgressBar testID="progress-native-determinate" accessibilityLabel="Uploading photos" label="Uploading photos" progress={42} />
      <ProgressBar testID="progress-native-static" accessibilityLabel="Storage used" label="Storage used" progress={66} type="static" />
      <ProgressBar testID="progress-native-indeterminate" accessibilityLabel="Searching" label="Searching" type="indeterminate" />
    </View>
  ),
  wdio: [
    desktopIt('PGB-006 exposes all three modes as named native progress indicators', async ({ browser, expect }) => {
      const originalWindow = await browser.getWindowRect();
      try {
        // The small native startup window can leave no preview height above the addons panel.
        await browser.setWindowRect(0, 0, Math.max(originalWindow.width, 1024), Math.max(originalWindow.height, 768));
        for (const [id, name] of [
          ['progress-native-determinate', 'Uploading photos'],
          ['progress-native-static', 'Storage used'],
          ['progress-native-indeterminate', 'Searching'],
        ]) {
          const progress = await browser.$(`~${id}`);
          await expect(progress).toExist();
          expect(await progress.getTagName()).toBe('progressbar');
          expect(await progress.getProperty('name')).toBe(name);
          await browser.waitUntil(async () => (await browser.getElementRect(await progress.elementId)).height > 0);
          const bounds = await browser.getElementRect(await progress.elementId);
          expect(bounds.width).toBeGreaterThan(0);
          expect(bounds.width).toBeLessThanOrEqual(241);
          expect(bounds.height).toBeGreaterThan(0);
        }
      } finally {
        await browser.setWindowRect(originalWindow.x, originalWindow.y, originalWindow.width, originalWindow.height);
      }
    }),
  ],
};

export const Default: Story = {};

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="progress-bar"
      inventory={overview}
      examples={{
        determinate: <ProgressBar progress={42} label="Uploading" />,
        'value-text': <ProgressBar progress={42} label="Uploading" valueText="42 of 100" showValueText />,
        static: <ProgressBar progress={66} type="static" label="Storage" />,
        error: <ProgressBar progress={42} status="error" label="Upload failed" showValidationIcon />,
        success: <ProgressBar progress={100} status="success" label="Complete" showValidationIcon />,
        indeterminate: <ProgressBar type="indeterminate" label="Uploading" />,
      }}
    />
  ),
};

export const ValueText: Story = {
  render: () => (
    <StoryGroup label="Value text">
      <ProgressBar label="Uploading photos" progress={12} valueText="12 of 30 files" />
      <ProgressBar label="Storage used" progress={48} type="static" valueText="240 GB of 500 GB used" />
    </StoryGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Use Value text for fractions, units, or short failure reasons rather than a raw percentage.',
      },
    },
  },
};

export const ValidationIcon: Story = {
  render: () => (
    <StoryGroup label="Validation icon">
      <ProgressBar label="Upload failed" progress={80} showValidationIcon status="error" valueText="Upload failed" />
      <ProgressBar label="Upload complete" progress={100} showValidationIcon status="success" valueText="Complete" />
    </StoryGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Error and Success statuses can surface a 16px validation icon in the header.',
      },
    },
  },
};

export const ConstrainedLayout: Story = {
  render: () => (
    <View style={styles.constrained}>
      <ProgressBar label="Uploading photos from yesterday and today" progress={58} valueText="58%" />
    </View>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ProgressBar stretches to the available width, and the label is allowed to shrink and wrap when space is tight.',
      },
    },
  },
};

const styles = StyleSheet.create({
  nativeFrame: {
    width: 240,
  },
  constrained: {
    width: 220,
  },
  group: {
    alignItems: 'flex-start',
    gap: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
  row: {
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: 12,
    width: '100%',
  },
  story: {
    alignItems: 'flex-start',
    gap: 16,
  },
});
