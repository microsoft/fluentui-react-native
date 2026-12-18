import { View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';
import { Tree } from '../tree/tree';
import { TreeItem } from './tree-item';
import { VisualOverview } from '../../common/VisualOverview.story-helpers';
import overview from './spec/overview.json';

const meta: Meta<typeof TreeItem> = { title: 'Components/TreeItem', component: TreeItem };
export default meta;
type Story = WdioStory<StoryObj<typeof TreeItem>>;
export const BranchAndLeaf: Story = {
  tags: ['flex-fourth-wave'],
  render: () => (
    <View style={{ width: 240 }}>
      <Tree
        accessibilityLabel="Workspace"
        selectionMode="single"
        defaultOpenItems={['folder']}
        defaultSelectedKeys={['readme']}
        items={[
          {
            key: 'folder',
            label: 'Documentation',
            testID: 'tree-item-folder',
            children: [
              { key: 'readme', label: 'Readme', testID: 'tree-item-readme' },
              { key: 'recipes', label: 'Recipes' },
            ],
          },
        ]}
        renderItem={(entry) => (entry.key === 'readme' ? { description: 'Project overview' } : {})}
      />
    </View>
  ),
  wdio: [
    desktopIt('TRI-004 exposes distinct native branch and selected leaf states', async (context) => {
      const { browser, expect } = context;
      const { recordVisualReview } = await import('../../common/recordVisualReview.wdio.ts');
      const branch = await browser.$('~tree-item-folder');
      const leaf = await browser.$('~tree-item-readme');
      await expect(branch).toHaveAttribute('name', 'Documentation');
      await expect(leaf).toHaveAttribute('name', 'Readme');
      expect(await branch.getProperty('expanded')).toBe(true);
      expect(await leaf.getProperty('selected')).toBe(true);
      await recordVisualReview(context, 'tree-item');
    }),
  ],
};

export const Overview: Story = {
  render: () => (
    <VisualOverview
      component="tree-item"
      inventory={overview}
      examples={{
        leaf: <TreeItem value="file" label="Project" level={1} position={1} setSize={1} />,
        branch: (
          <TreeItem value="folder" label="Project" level={1} position={1} setSize={1} expanded={false} onExpandedChange={() => undefined} />
        ),
        expanded: (
          <TreeItem value="folder" label="Project" level={1} position={1} setSize={1} expanded onExpandedChange={() => undefined} />
        ),
        nested: <TreeItem value="file" label="Notes" level={2} position={1} setSize={1} size="small" description="Draft" selected />,
        checkbox: (
          <TreeItem
            value="file"
            label="Notes"
            level={1}
            position={1}
            setSize={1}
            layout="checkbox"
            checked="mixed"
            appearance="transparent"
          />
        ),
        avatar: (
          <TreeItem
            value="user"
            label="Ada"
            level={1}
            position={1}
            setSize={1}
            layout="avatar"
            avatar={{ initials: 'A' }}
            appearance="subtleAlpha"
          />
        ),
      }}
    />
  ),
};
