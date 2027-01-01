/** @jsxImportSource @fluentui-react-native/framework-base */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../text/text';

import type { Meta, StoryObj } from '@storybook/react-native';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';

import { Tab } from '../tab/tab';
import { TabList } from './tablist';
import type { TabKeyEvent, TabListProps } from './tablist.types';
import { Input } from '../input/input';
import { Button } from '../button/button';
import { StoryStatus } from '../../common/StoryStatus.story-helpers';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import overview from './spec/overview.json';

const meta: Meta<typeof TabList> = {
  title: 'Components/TabList',
  component: TabList,
  args: {
    accessibilityLabel: 'Content sections',
    circularNavigation: true,
    disabled: false,
    orientation: 'horizontal',
    selectionFollowsFocus: true,
  },
  argTypes: {
    circularNavigation: { control: 'boolean' },
    disabled: { control: 'boolean' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    selectionFollowsFocus: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component: 'Coordinates selection, accessibility set metadata, and roving keyboard focus for a bounded set of Tab children.',
      },
    },
  },
};

export default meta;

type Story = WdioStory<StoryObj<typeof TabList>>;

export const Default: Story = {
  args: {
    children: [
      <Tab controls="overview-panel" content="Overview" key="overview" value="overview" />,
      <Tab controls="activity-panel" content="Activity" key="activity" value="activity" />,
      <Tab controls="settings-panel" content="Settings" key="settings" value="settings" />,
    ],
    defaultSelectedValue: 'overview',
  },
};

export const EndContent: Story = {
  render: () => (
    <TabList
      accessibilityLabel="Content sections"
      defaultSelectedValue="overview"
      endContent={<Button content="Add section" testID="tablist-end-action" />}
    >
      <Tab controls="overview-panel" content="Overview" value="overview" />
      <Tab controls="activity-panel" content="Activity" value="activity" />
    </TabList>
  ),
};

function FocusManagementScene({
  selectionFollowsFocus = true,
  orientation = 'horizontal',
  circularNavigation = true,
}: {
  selectionFollowsFocus?: boolean;
  orientation?: 'horizontal' | 'vertical';
  circularNavigation?: boolean;
}) {
  const [selectedValue, setSelectedValue] = useState('focus-panel-one');
  const [changes, setChanges] = useState(0);
  const [selectionAtFocus, setSelectionAtFocus] = useState('none');
  const [ownerKey, setOwnerKey] = useState('none');
  const recordFocus = () => setSelectionAtFocus(selectedValue);
  const recordOwnerKey = (event: TabKeyEvent) => {
    const { key, ctrlKey, shiftKey } = event.nativeEvent ?? {};
    if (key === 'ArrowRight' && (ctrlKey || shiftKey)) {
      setOwnerKey(`${ctrlKey ? 'Control' : 'Shift'}+ArrowRight`);
    }
  };
  return (
    <View>
      <Input accessibilityLabel="Keyboard entry" placeholder="Tab into the list" testID="focus-tab-entry" />
      <TabList
        accessibilityLabel="Focus navigation"
        selectedValue={selectedValue}
        onSelectionChange={(value: string) => {
          setSelectedValue(value);
          setChanges((count) => count + 1);
        }}
        onKeyDown={recordOwnerKey}
        selectionFollowsFocus={selectionFollowsFocus}
        orientation={orientation}
        circularNavigation={circularNavigation}
      >
        <Tab controls="focus-panel-one" content="One" onFocus={recordFocus} testID="focus-tab-one" />
        <Tab controls="focus-panel-disabled" content="Disabled" disabled testID="focus-tab-disabled" />
        <Tab controls="focus-panel-two" content="Two" onFocus={recordFocus} testID="focus-tab-two" />
      </TabList>
      <Button content="After tab list" testID="focus-tab-after" />
      <StoryStatus testID="focus-tab-selection">{selectedValue}</StoryStatus>
      <StoryStatus testID="focus-tab-changes">{String(changes)}</StoryStatus>
      <StoryStatus testID="focus-tab-selection-at-focus">{selectionAtFocus}</StoryStatus>
      <StoryStatus testID="focus-tab-owner-key">{ownerKey}</StoryStatus>
    </View>
  );
}

export const FocusManagement: Story = {
  render: () => <FocusManagementScene />,
  tags: ['desktop-focus'],
  wdio: [
    desktopIt(
      'commits selection before focus, skips disabled tabs, and supports wrap, Home, and End',
      { requires: ['physical-click', 'keyboard', 'focus'] },
      async (context) => {
        const { expectNativeState, focusByTab } = await import('../../common/desktopFocus.wdio.ts');
        const { browser, expect } = context;
        await focusByTab(browser, 'focus-tab-entry', 'focus-tab-one');
        await expect(await browser.$('~focus-tab-disabled')).not.toBeEnabled();
        for (const [key, id, value] of [
          ['\uE014', 'focus-tab-two', 'focus-panel-two'],
          ['\uE014', 'focus-tab-one', 'focus-panel-one'],
          ['\uE010', 'focus-tab-two', 'focus-panel-two'],
          ['\uE011', 'focus-tab-one', 'focus-panel-one'],
        ]) {
          await browser.keys(key);
          await expectNativeState(browser, id, 'focused', true);
          await expectNativeState(browser, id, 'selected', true);
          await expect(await browser.$('~focus-tab-selection')).toHaveText(value);
          await expect(await browser.$('~focus-tab-selection-at-focus')).toHaveText(value);
          await expectNativeState(browser, 'focus-tab-disabled', 'focused', false);
        }
      },
    ),
    desktopIt(
      'leaves modified navigation chords to their owner',
      { requires: ['physical-click', 'keyboard', 'focus'] },
      async (context) => {
        const { expectNativeState, focusByTab } = await import('../../common/desktopFocus.wdio.ts');
        const { browser, expect, platform } = context;
        // Control+Arrow is a macOS system shortcut, not a key the app can promise to receive.
        const modifiers =
          platform === 'macos'
            ? [['\uE008', 'Shift']]
            : [
                ['\uE009', 'Control'],
                ['\uE008', 'Shift'],
              ];
        for (const [modifier, name] of modifiers) {
          await focusByTab(browser, 'focus-tab-entry', 'focus-tab-one');
          await browser.keys([modifier, '\uE014']);
          await expect(await browser.$('~focus-tab-owner-key')).toHaveText(`${name}+ArrowRight`);
          await expectNativeState(browser, 'focus-tab-one', 'selected', true);
          await expect(await browser.$('~focus-tab-selection')).toHaveText('focus-panel-one');
        }
      },
    ),
    desktopIt(
      'exposes native selected and disabled accessibility states',
      { requires: ['physical-click', 'keyboard', 'focus'] },
      async (context) => {
        const { browser, expect } = context;
        const { expectNativeState, focusByTab } = await import('../../common/desktopFocus.wdio.ts');
        await focusByTab(browser, 'focus-tab-entry', 'focus-tab-one');
        await expect(await browser.$('~focus-tab-disabled')).not.toBeEnabled();
        await expectNativeState(browser, 'focus-tab-one', 'selected', true);
        await browser.keys('\uE014');
        await expectNativeState(browser, 'focus-tab-one', 'selected', false);
        await expectNativeState(browser, 'focus-tab-two', 'selected', true);
      },
    ),
  ],
};

export const ManualFocusManagement: Story = {
  render: () => <FocusManagementScene selectionFollowsFocus={false} />,
  tags: ['desktop-focus'],
  wdio: [
    desktopIt(
      'keeps manual selection independent until Enter activates the focused tab',
      { requires: ['physical-click', 'keyboard', 'focus'] },
      async (context) => {
        const { expectNativeState, focusByTab } = await import('../../common/desktopFocus.wdio.ts');
        const { browser, expect } = context;
        await focusByTab(browser, 'focus-tab-entry', 'focus-tab-one');
        await browser.keys('\uE014');
        await expectNativeState(browser, 'focus-tab-two', 'focused', true);
        await expectNativeState(browser, 'focus-tab-one', 'selected', true);
        await expectNativeState(browser, 'focus-tab-two', 'selected', false);
        await expect(await browser.$('~focus-tab-selection')).toHaveText('focus-panel-one');
        await browser.keys('\uE007');
        await expectNativeState(browser, 'focus-tab-two', 'selected', true);
        await expect(await browser.$('~focus-tab-selection')).toHaveText('focus-panel-two');
      },
    ),
  ],
};

export const VerticalKeyboardTraversal: Story = {
  render: () => <FocusManagementScene orientation="vertical" circularNavigation={false} selectionFollowsFocus={false} />,
  tags: ['desktop-focus'],
  wdio: [
    desktopIt(
      'TBL-005 TBL-006 stops vertical focus at each edge and activates manual selection once with held Space',
      { requires: ['physical-click', 'keyboard', 'focus'] },
      async ({ browser, expect, platform }) => {
        const { expectNativeState, focusByTab } = await import('../../common/desktopFocus.wdio.ts');
        await focusByTab(browser, 'focus-tab-entry', 'focus-tab-one');
        await browser.keys('\uE013');
        await expectNativeState(browser, 'focus-tab-one', 'focused', true);
        await browser.keys('\uE015');
        await expectNativeState(browser, 'focus-tab-two', 'focused', true);
        await browser.keys('\uE015');
        await expectNativeState(browser, 'focus-tab-two', 'focused', true);
        await expect(await browser.$('~focus-tab-selection')).toHaveText('focus-panel-one');
        await expect(await browser.$('~focus-tab-changes')).toHaveText('0');
        try {
          await browser.performActions([
            {
              type: 'key',
              id: 'tablist-space',
              actions: [
                { type: 'keyDown', value: '\uE00D' },
                { type: 'keyDown', value: '\uE00D' },
              ],
            },
          ]);
          await expect(await browser.$('~focus-tab-changes')).toHaveText(platform === 'macos' ? '1' : '0');
          await browser.performActions([{ type: 'key', id: 'tablist-space', actions: [{ type: 'keyUp', value: '\uE00D' }] }]);
          await expect(await browser.$('~focus-tab-changes')).toHaveText('1');
          await expect(await browser.$('~focus-tab-selection')).toHaveText('focus-panel-two');
          await expectNativeState(browser, 'focus-tab-two', 'focused', true);
          await browser.keys('\uE004');
          await expectNativeState(browser, 'focus-tab-after', 'focused', true);
          await browser.keys(['\uE008', '\uE004']);
          await expectNativeState(browser, 'focus-tab-two', 'focused', true);
          await browser.keys('\uE011');
          await expectNativeState(browser, 'focus-tab-one', 'focused', true);
          await expect(await browser.$('~focus-tab-selection')).toHaveText('focus-panel-two');
          await expect(await browser.$('~focus-tab-changes')).toHaveText('1');
        } finally {
          await browser.releaseActions();
        }
      },
    ),
  ],
};

export const Controlled: Story = {
  render: (args: TabListProps) => {
    const ControlledExample = () => {
      const [selectedValue, setSelectedValue] = useState('overview');
      return (
        <View style={styles.story}>
          <TabList {...args} onSelectionChange={setSelectedValue} selectedValue={selectedValue}>
            <Tab controls="overview-panel" content="Overview" value="overview" />
            <Tab controls="activity-panel" content="Activity" value="activity" />
            <Tab controls="settings-panel" content="Settings" value="settings" />
          </TabList>
          <Text>{`Selected panel: ${selectedValue}`}</Text>
        </View>
      );
    };
    return <ControlledExample />;
  },
};

export const VerticalManualActivation: Story = {
  args: {
    children: [
      <Tab controls="profile-panel" content="Profile" key="profile" value="profile" />,
      <Tab controls="privacy-panel" content="Privacy" key="privacy" value="privacy" />,
      <Tab controls="notifications-panel" content="Notifications" key="notifications" value="notifications" />,
    ],
    defaultSelectedValue: 'profile',
    orientation: 'vertical',
    selectionFollowsFocus: false,
  },
};

export const WithDisabledTab: Story = {
  args: {
    children: [
      <Tab controls="overview-panel" content="Overview" key="overview" value="overview" />,
      <Tab controls="activity-panel" content="Activity" disabled key="activity" value="activity" />,
      <Tab controls="settings-panel" content="Settings" key="settings" value="settings" />,
    ],
    defaultSelectedValue: 'overview',
  },
};

const styles = StyleSheet.create({
  story: {
    alignItems: 'flex-start',
    gap: 12,
  },
});

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="tablist"
      inventory={overview}
      examples={{
        horizontal: (
          <TabList accessibilityLabel="Sections" defaultSelectedValue="files">
            <Tab controls="files-panel" value="files" content="Files" />
            <Tab controls="people-panel" value="people" content="People" />
          </TabList>
        ),
        vertical: (
          <TabList accessibilityLabel="Sections" orientation="vertical" defaultSelectedValue="people">
            <Tab controls="files-panel" value="files" content="Files" />
            <Tab controls="people-panel" value="people" content="People" />
          </TabList>
        ),
        'disabled-tab': (
          <TabList accessibilityLabel="Sections">
            <Tab controls="files-panel" value="files" content="Files" />
            <Tab controls="people-panel" value="people" content="People" disabled />
          </TabList>
        ),
      }}
    />
  ),
};
