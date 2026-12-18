/** @jsxImportSource @fluentui-react-native/framework-base */
import { StyleSheet, View } from 'react-native';

import type { Meta, StoryObj } from '@storybook/react-native';
import { useReducedMotion } from '@fluentui-react-native/framework-base';
import { useThemeState } from '@fluentui-react-native/design';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';

import { StoryStatus } from '../../common/StoryStatus.story-helpers';
import { Skeleton } from './skeleton';
import { resolveSkeletonChrome } from './skeleton.styles';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import overview from './spec/overview.json';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: {
    style: {
      height: 16,
      width: 160,
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Skeleton is a non-interactive placeholder bar that mirrors the shape of loading content and animates a synchronized wave unless reduce motion is enabled.',
      },
    },
  },
};

export default meta;

type Story = WdioStory<StoryObj<typeof Skeleton>>;

function MotionExample() {
  const reduceMotion = useReducedMotion();
  const { shimmerColor } = resolveSkeletonChrome(useThemeState(), reduceMotion !== false);
  return (
    <View style={styles.story}>
      <View accessible accessibilityLabel="Skeleton animation example" role="group" testID="skeleton-motion">
        <Skeleton style={styles.card} />
      </View>
      <StoryStatus testID="skeleton-motion-preference">
        {reduceMotion === undefined
          ? 'Motion preference pending'
          : reduceMotion
            ? 'Reduced motion enabled'
            : shimmerColor === undefined
              ? 'Gradient unavailable for native platform colors'
              : 'Motion enabled'}
      </StoryStatus>
    </View>
  );
}

export const Motion: Story = {
  render: () => <MotionExample />,
  parameters: {
    docs: {
      description: {
        story: 'A soft, angled linear-gradient wave sweeps across the static silhouette and follows the native reduced-motion preference.',
      },
    },
  },
  wdio: [
    desktopIt(
      'renders changing native pixels when gradient animation is available',
      { requires: ['element-screenshot'] },
      async ({ browser, expect }) => {
        const preference = await browser.$('~skeleton-motion-preference');
        await browser.waitUntil(async () =>
          ['Motion enabled', 'Reduced motion enabled', 'Gradient unavailable for native platform colors'].includes(
            await preference.getText(),
          ),
        );
        const skeleton = await browser.$('~skeleton-motion');
        await expect(skeleton).toExist();
        expect(await browser.isElementDisplayed(await skeleton.elementId)).toBe(true);
        const frames = new Set<string>();
        for (let index = 0; index < 5; index++) {
          frames.add(await browser.takeElementScreenshot(await skeleton.elementId));
          await browser.pause(117);
        }
        if ((await preference.getText()) === 'Motion enabled') {
          expect(frames.size).toBeGreaterThan(1);
        } else {
          expect(frames.size).toBe(1);
        }
      },
    ),
  ],
};

export const Default: Story = {
  args: {
    style: {
      height: 16,
      width: 160,
    },
  },
};

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="skeleton"
      inventory={overview}
      examples={{
        line: <Skeleton style={styles.line} />,
        subtitle: <Skeleton style={styles.subtitle} />,
        avatar: <Skeleton style={styles.avatar} />,
        thumbnail: <Skeleton style={styles.thumbnail} />,
        card: <Skeleton style={styles.card} />,
        tall: <Skeleton style={styles.tall} />,
      }}
    />
  ),
};

export const Line: Story = {
  args: {
    style: {
      height: 12,
      width: 176,
    },
  },
};

export const Avatar: Story = {
  args: {
    style: {
      borderRadius: 24,
      height: 48,
      width: 48,
    },
  },
};

export const Card: Story = {
  args: {
    style: {
      borderRadius: 12,
      height: 96,
      width: 224,
    },
  },
};

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 24,
    height: 48,
    width: 48,
  },
  card: {
    borderRadius: 12,
    height: 96,
    width: 224,
  },
  group: {
    alignItems: 'flex-start',
    gap: 8,
  },
  groupLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  item: {
    alignItems: 'center',
    gap: 4,
    minWidth: 72,
  },
  itemLabel: {
    fontSize: 11,
  },
  line: {
    height: 12,
    width: 176,
  },
  row: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  story: {
    alignItems: 'flex-start',
    gap: 16,
  },
  subtitle: {
    height: 12,
    width: 120,
  },
  tall: {
    borderRadius: 4,
    height: 120,
    width: 32,
  },
  thumbnail: {
    borderRadius: 10,
    height: 72,
    width: 120,
  },
});
