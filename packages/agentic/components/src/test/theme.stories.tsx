import { useId, useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import { useCurrentSurface, useThemeState } from '@fluentui-react-native/design';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';
import type { WdioStory } from '@fluentui-react-native/storybook-desktop/testing';
import { StoryStatus } from '../common/StoryStatus.story-helpers';
import {
  Accordion,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  CompoundButton,
  DestructiveButton,
  Divider,
  Drawer,
  Dropdown,
  Field,
  InfoLabel,
  Input,
  InteractionTag,
  Label,
  Link,
  List,
  ListboxItem,
  MenuButton,
  MenuItem,
  MessageBar,
  Nav,
  Persona,
  Popover,
  PresenceBadge,
  ProgressBar,
  RadioGroup,
  RatingDisplay,
  Scrollbar,
  SearchBox,
  SimpleNav,
  Skeleton,
  Spinner,
  SplitButton,
  SwatchPicker,
  Switch,
  Tab,
  TabList,
  Tag,
  TagPicker,
  TeachingPopover,
  Text,
  Textarea,
  ToggleButton,
  Toolbar,
  Tree,
} from '../index';
import { Dialog, Rating, Select, Slider, SpinButton } from '../macos';

const meta: Meta = { title: 'Test/Theme' };
export default meta;

const buttonAppearances = ['primary', 'secondary', 'outline', 'subtle'] as const;
const badgeColors = ['informative', 'success', 'warning', 'danger'] as const;
const inputVariants = [
  { key: 'outline', variant: 'outline' },
  { key: 'underline', variant: 'underline' },
  { key: 'disabled', disabled: true },
] as const;
const pickerVariants = [...inputVariants, { key: 'error', error: true }] as const;
const platform: string = Platform.OS;
const ignore = (): void => undefined;

function Commands() {
  return (
    <>
      <View style={styles.row}>
        {buttonAppearances.map((appearance) => (
          <Button key={appearance} appearance={appearance} content="Button" />
        ))}
        <Button content="Button" disabled />
      </View>
      <View style={styles.row}>
        <ToggleButton content="ToggleButton" />
        <ToggleButton content="ToggleButton" defaultSelected />
        <ToggleButton content="ToggleButton" disabled />
      </View>
      <View style={styles.row}>
        <DestructiveButton content="DestructiveButton" appearance="primary" onPress={ignore} />
        <DestructiveButton content="DestructiveButton" appearance="subtle" onPress={ignore} />
      </View>
      <View style={styles.row}>
        {buttonAppearances.map((appearance) => (
          <CompoundButton key={appearance} content="CompoundButton" secondaryContent="CompoundButton" appearance={appearance} />
        ))}
      </View>
      <View style={styles.row}>
        {buttonAppearances.map((appearance) => (
          <MenuButton key={appearance} content="MenuButton" appearance={appearance}>
            <MenuItem content="MenuItem" />
          </MenuButton>
        ))}
      </View>
      <View style={styles.row}>
        {(['primary', 'secondary', 'outline'] as const).map((appearance) => (
          <SplitButton key={appearance} content="SplitButton" appearance={appearance} menuLabel="SplitButton menu" onPress={ignore}>
            <MenuItem content="MenuItem" />
          </SplitButton>
        ))}
      </View>
      <View style={styles.row}>
        <Link content="Link" onNavigate={ignore} />
        <Link content="Link" typography="content" onNavigate={ignore} />
        <Link content="Link" disabled onNavigate={ignore} />
        <TeachingPopover title="TeachingPopover" trigger={{ content: 'TeachingPopover' }} closeLabel="Close TeachingPopover">
          <Text>TeachingPopover</Text>
        </TeachingPopover>
      </View>
    </>
  );
}

function Indicators() {
  return (
    <>
      {(['tint', 'outline'] as const).map((appearance) => (
        <View key={appearance} style={styles.row}>
          {badgeColors.map((color) => (
            <Badge key={color} content="Badge" color={color} appearance={appearance} />
          ))}
        </View>
      ))}
      <View style={styles.row}>
        {badgeColors.map((color) => (
          <Badge key={color} layout="counter" count="Badge" color={color} />
        ))}
        {badgeColors.map((color) => (
          <Badge key={color} layout="dot" color={color} />
        ))}
      </View>
      <View style={styles.row}>
        <Tag content="Tag" appearance="primary" />
        <Tag content="Tag" appearance="secondary" />
        <Tag content="Tag" disabled />
        {(['primary', 'secondary'] as const).map((appearance) => (
          <InteractionTag
            key={appearance}
            content="InteractionTag"
            appearance={appearance}
            dismissLabel="Remove InteractionTag"
            onPress={ignore}
            onDismiss={ignore}
          />
        ))}
      </View>
      <View style={styles.row}>
        <Avatar initials="A" accessibilityLabel="Avatar" />
        <Avatar initials="A" accessibilityLabel="Avatar" activityRing />
        <AvatarGroup
          accessibilityLabel="AvatarGroup"
          members={['A', 'G'].map((initials) => ({ key: initials, name: 'Avatar', avatar: { initials } }))}
        />
        <Persona name="Persona" presence={{ status: 'available', label: 'Available' }} />
      </View>
      <View style={styles.row}>
        <Text>PresenceBadge</Text>
        {(['available', 'busy', 'doNotDisturb', 'away', 'offline', 'outOfOffice'] as const).map((status) => (
          <PresenceBadge key={status} status={status} size="large" />
        ))}
      </View>
    </>
  );
}

function Choices() {
  const { color } = useThemeState().tokens;
  return (
    <>
      <View style={styles.row}>
        <Text>Text</Text>
        <Label content="Label" />
        <Label content="Label" required />
        <Label content="Label" disabled />
        <InfoLabel content="InfoLabel" help={{ triggerLabel: 'About InfoLabel', children: <Text>InfoLabel</Text> }} />
      </View>
      <View style={styles.row}>
        <Checkbox label="Checkbox" />
        <Checkbox label="Checkbox" defaultStatus="checked" />
        <Checkbox label="Checkbox" defaultStatus="indeterminate" />
        <Checkbox label="Checkbox" variant="circular" defaultStatus="checked" />
        <Checkbox label="Checkbox" disabled />
      </View>
      <RadioGroup
        label="RadioGroup"
        orientation="horizontal"
        defaultValue="on"
        options={[
          { value: 'off', label: 'Radio' },
          { value: 'on', label: 'Radio' },
          { value: 'disabled', label: 'Radio', disabled: true },
        ]}
      />
      <View style={styles.row}>
        <Switch label="Switch" labelBefore={false} />
        <Switch label="Switch" labelBefore={false} defaultChecked />
        <Switch label="Switch" labelBefore={false} disabled />
      </View>
      <SwatchPicker
        accessibilityLabel="SwatchPicker"
        defaultValue="brand"
        items={[
          { value: 'brand', accessibilityLabel: 'Brand', sample: { kind: 'color', color: color.backgroundBrandLoud.rest } },
          { value: 'success', accessibilityLabel: 'Success', sample: { kind: 'color', color: color.backgroundSuccessLoud.rest } },
          { value: 'warning', accessibilityLabel: 'Warning', sample: { kind: 'color', color: color.backgroundWarningLoud.rest } },
          { value: 'danger', accessibilityLabel: 'Danger', sample: { kind: 'color', color: color.backgroundDangerLoud.rest } },
        ]}
      />
    </>
  );
}

function Editors() {
  return (
    <>
      <View style={styles.row}>
        {inputVariants.map(({ key, ...props }) => (
          <Input key={key} {...props} accessibilityLabel="Input" defaultValue="Input" style={styles.editor} />
        ))}
        <Input accessibilityLabel="Input" placeholder="Input" style={styles.editor} />
        <Input accessibilityLabel="Input" defaultValue="Input" readOnly style={styles.editor} />
      </View>
      <View style={styles.row}>
        {inputVariants.map(({ key, ...props }) => (
          <SearchBox
            key={key}
            {...props}
            accessibilityLabel="SearchBox"
            clearLabel="Clear SearchBox"
            defaultValue="SearchBox"
            style={styles.editor}
          />
        ))}
      </View>
      <View style={styles.row}>
        {pickerVariants.map(({ key, ...props }) => (
          <Dropdown key={key} {...props} accessibilityLabel="Dropdown" defaultSelectedOptions={['item']} style={styles.editor}>
            <ListboxItem value="item" content="Dropdown" />
          </Dropdown>
        ))}
      </View>
      <View style={styles.row}>
        {pickerVariants.map(({ key, ...props }) => (
          <TagPicker
            key={key}
            {...props}
            accessibilityLabel="TagPicker"
            options={[{ value: 'tag', label: 'TagPicker' }]}
            defaultSelectedValues={['tag']}
            formatRemoveLabel={({ label }) => `Remove ${label}`}
            style={styles.editor}
          />
        ))}
      </View>
      <View style={styles.row}>
        {(['rest', 'success', 'warning', 'error', 'disabled'] as const).map((status) => (
          <Field
            key={status}
            label="Field"
            status={status}
            validationMessage={status === 'rest' || status === 'disabled' ? undefined : 'Field'}
            style={styles.editor}
            renderControl={({ label, disabled, invalid }) => (
              <Input accessibilityLabel={label} defaultValue="Input" disabled={disabled} error={invalid} />
            )}
          />
        ))}
      </View>
      <View style={styles.row}>
        <Textarea accessibilityLabel="Textarea" defaultValue="Textarea" style={styles.editor} />
        <Textarea accessibilityLabel="Textarea" defaultValue="Textarea" error style={styles.editor} />
        <Textarea accessibilityLabel="Textarea" defaultValue="Textarea" disabled style={styles.editor} />
      </View>
    </>
  );
}

function Feedback() {
  return (
    <>
      {(['information', 'success', 'warning', 'error'] as const).map((status) => (
        <MessageBar key={status} status={status} content="MessageBar" announce={false} />
      ))}
      {(['neutral', 'success', 'error'] as const).map((status) => (
        <ProgressBar key={status} type="static" status={status} progress={65} label="ProgressBar" />
      ))}
      <View style={styles.row}>
        <RatingDisplay value={3.5} formatSummary={(value, max) => `${value} of ${max}`} />
        {/* Keep continuous animations off the comparison surface until requested. */}
        <Popover trigger={{ content: 'Popover' }} surface={{ accessibilityLabel: 'Spinner and Skeleton' }}>
          <View style={styles.row}>
            <Spinner accessibilityLabel="Spinner" />
            <Skeleton style={styles.skeleton} />
          </View>
        </Popover>
        <Text>Spinner / Skeleton</Text>
      </View>
    </>
  );
}

function Navigation() {
  const id = useId();
  return (
    <>
      <View style={styles.row}>
        <Card content={{ children: <Text>Card</Text> }} />
        <Card accessibilityLabel="Card" selected onPress={ignore} content={{ children: <Text>Card</Text> }} />
        <Card accessibilityLabel="Card" disabled onPress={ignore} content={{ children: <Text>Card</Text> }} />
      </View>
      <Breadcrumb
        accessibilityLabel="Breadcrumb"
        overflowLabel="More"
        items={[
          { key: 'home', label: 'Breadcrumb', onNavigate: ignore },
          { key: 'current', label: 'Breadcrumb' },
        ]}
      />
      <TabList accessibilityLabel="TabList">
        <Tab value="first" controls={id} content="Tab" />
        <Tab value="second" controls={id} content="Tab" />
        <Tab value="third" controls={id} content="Tab" disabled />
      </TabList>
      <View nativeID={id}>
        <Toolbar accessibilityLabel="Toolbar">
          <ToggleButton key="toggle" content="ToggleButton" defaultSelected />
          <Divider />
          <Button key="button" content="Button" />
        </Toolbar>
      </View>
      <View style={styles.row}>
        <Nav
          accessibilityLabel="Nav"
          currentValue="current"
          currentDescription="Current"
          onNavigate={ignore}
          items={[
            { key: 'current', label: 'NavItem' },
            { key: 'other', label: 'NavItem' },
            { key: 'disabled', label: 'NavItem', disabled: true },
          ]}
          style={styles.editor}
        />
        <SimpleNav
          accessibilityLabel="SimpleNav"
          currentValue="current"
          currentDescription="Current"
          onNavigate={ignore}
          items={[{ key: 'current', label: 'SimpleNav', leading: { kind: 'avatar', avatar: { initials: 'S' } } }]}
          style={styles.editor}
        />
      </View>
      <View style={styles.row}>
        <MenuItem content="MenuItem" selectionMode="single" selected />
        <MenuItem content="MenuItem" disabled />
        <ListboxItem content="ListboxItem" selectionMode="multiple" selected />
        <ListboxItem content="ListboxItem" disabled />
      </View>
      <View style={[styles.row, styles.trees]}>
        {(['subtle', 'subtleAlpha', 'transparent'] as const).map((appearance) => (
          <Tree
            key={appearance}
            accessibilityLabel={`Tree ${appearance}`}
            appearance={appearance}
            selectionMode="single"
            defaultSelectedKeys={['item']}
            defaultOpenItems={appearance === 'subtle' ? ['item'] : []}
            items={[{ key: 'item', label: 'TreeItem', children: [{ key: 'child', label: 'TreeItem' }] }]}
            style={styles.editor}
          />
        ))}
      </View>
      {platform !== 'win32' && (
        <List
          accessibilityLabel="List"
          selectionMode="multiple"
          defaultSelectedKeys={['selected']}
          items={[
            { key: 'selected', label: 'ListItem' },
            { key: 'other', label: 'ListItem' },
          ]}
        />
      )}
      <View style={styles.row}>
        <Drawer title="Drawer" defaultOpen availableExtent={172} style={styles.drawer}>
          <Scrollbar style={styles.scrollbar} scrollOwner={{ children: <Text>Scrollbar</Text> }} />
        </Drawer>
      </View>
    </>
  );
}

function PlatformControls() {
  const [open, setOpen] = useState(false);
  if (platform !== 'macos' && platform !== 'windows') return null;
  return (
    <>
      <Divider label="Platform" />
      <View style={styles.row}>
        <Rating accessibilityLabel="Rating" defaultValue={3} formatValue={(value, max) => `${value ?? 0} of ${max}`} />
        <Slider accessibilityLabel="Slider" defaultValue={60} style={styles.editor} />
      </View>
      {platform === 'macos' && (
        <>
          <Accordion title="Accordion" bodyContent={{ children: <Text>Accordion</Text> }} />
          <View style={styles.row}>
            {pickerVariants.map(({ key, ...props }) => (
              <Select
                key={key}
                {...props}
                accessibilityLabel="Select"
                options={[{ value: 'item', label: 'Select' }]}
                defaultValue="item"
                style={styles.editor}
              />
            ))}
          </View>
          <View style={styles.row}>
            {inputVariants.map(({ key, ...props }) => (
              <SpinButton
                key={key}
                {...props}
                accessibilityLabel="SpinButton"
                incrementLabel="Increment"
                decrementLabel="Decrement"
                defaultValue={3}
                format={String}
                parse={(text) => (text.trim() && Number.isFinite(Number(text)) ? Number(text) : null)}
                style={styles.editor}
              />
            ))}
            <Button content="Dialog" onPress={() => setOpen(true)} />
            <Dialog
              title="Dialog"
              open={open}
              onOpenChange={setOpen}
              closeLabel="Close Dialog"
              actions={[
                { key: 'primary', label: 'Button', appearance: 'primary' },
                { key: 'secondary', label: 'Button', appearance: 'secondary' },
                { key: 'subtle', label: 'Button', appearance: 'subtle' },
              ]}
            />
          </View>
        </>
      )}
    </>
  );
}

function Variations() {
  return (
    <View style={styles.gallery}>
      <Commands />
      <Divider label="Indicators" />
      <Indicators />
      <Divider label="Choices" />
      <Choices />
      <Divider label="Editors" />
      <Editors />
      <Divider label="Feedback" />
      <Feedback />
      <Divider label="Navigation" />
      <Navigation />
      <PlatformControls />
    </View>
  );
}

function ThemeOverview() {
  const { tokens } = useThemeState();
  const [cardState, setCardState] = useState('default');
  const overview = (
    <View style={styles.overview}>
      <RadioGroup
        label="Right column card"
        orientation="horizontal"
        value={cardState}
        onValueChange={setCardState}
        options={[
          { value: 'default', label: 'Default' },
          { value: 'selected', label: 'Selected' },
          { value: 'disabled', label: 'Disabled' },
        ]}
      />
      <View style={styles.columns}>
        <View style={[styles.column, { borderWidth: tokens.strokeWidth.thin, borderColor: 'transparent' }]}>
          <Variations />
        </View>
        <Card
          style={styles.column}
          padding="none"
          accessibilityLabel="Right column card"
          selected={cardState === 'selected'}
          disabled={cardState === 'disabled'}
          onPress={() => setCardState(cardState === 'selected' ? 'default' : 'selected')}
          content={{ children: <Variations /> }}
        />
      </View>
    </View>
  );
  // The macOS and Win32 story decorators already supply a vertical scroll view.
  return platform === 'windows' ? (
    <ScrollView style={styles.viewport} keyboardShouldPersistTaps="handled">
      {overview}
    </ScrollView>
  ) : (
    overview
  );
}

const styles = StyleSheet.create({
  viewport: { width: '100%', flex: 1 },
  overview: { width: '100%', maxWidth: 1456, alignSelf: 'center', gap: 16 },
  columns: { flexDirection: 'row', gap: 16 },
  column: { flex: 1, minWidth: 0 },
  gallery: { gap: 12, padding: 12 },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  trees: { alignItems: 'flex-start' },
  editor: { width: 172, maxWidth: '100%' },
  skeleton: { width: 80, height: 16 },
  drawer: { height: 96 },
  scrollbar: { height: 36 },
});

export const Overview: StoryObj = { render: () => <ThemeOverview /> };

function SurfacePreview() {
  const surface = useCurrentSurface();
  const background = typeof surface?.value === 'string' ? surface.value : (surface?.value.flex ?? surface?.value.color);
  const card = surface?.card.flex ?? surface?.card.color;
  return (
    <View style={styles.gallery}>
      <StoryStatus testID="theme-surface-value">{`Surface: ${typeof background === 'string' ? background : 'Custom color'}`}</StoryStatus>
      <Card
        content={{
          children: <StoryStatus testID="theme-card-value">{`Card: ${typeof card === 'string' ? card : 'Custom color'}`}</StoryStatus>,
        }}
      />
    </View>
  );
}

export const Surface: WdioStory<StoryObj> = {
  render: () => <SurfacePreview />,
  wdio: [
    desktopIt('previews surface and Card fills from the Customize popup', { requires: ['physical-click'] }, async (context) => {
      const { inPopupWindow } = await import('../components/popover/popover.wdio.ts');
      const { browser, expect } = context;
      const click = async (id: string) => (await browser.$(`~agentic-storybook-theme-${id}`)).click();
      const surface = await browser.$('~theme-surface-value');
      const card = await browser.$('~theme-card-value');
      await click('surface');
      await inPopupWindow(context, () => click('surface-sidebar'));
      await expect(surface).toHaveText('Surface: sidebar');
      await click('customize');
      await inPopupWindow(context, async () => {
        await click('customize-background-surfaceNeutralFarther');
        await click('customize-card-surfaceNeutralNear');
        await click('customize-done');
      });
      await expect(surface).toHaveText('Surface: surfaceNeutralFarther');
      await expect(card).toHaveText('Card: surfaceNeutralNear');
      await click('surface');
      await inPopupWindow(context, () => click('surface-content'));
      await expect(surface).toHaveText('Surface: content');
      await expect(card).toHaveText('Card: surfaceNeutralTranslucent');
    }),
  ],
};
