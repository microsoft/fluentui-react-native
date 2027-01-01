# `@fluentui-react-native/components`

Agentic Fluent UI React Native components for macOS, React Native Windows, and Office Win32. Each higher-order component
has an original React Native contract (`SPEC.md`), Flex token styling from `@fluentui-react-native/design`, native focus
and accessibility behavior, and colocated tests and stories.

| Entry point                                    | Contents                                                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `@fluentui-react-native/components`            | Higher-order components, public types, and component-qualified `_unstable` state, style, and render stages     |
| `@fluentui-react-native/components/primitives` | Unstyled building blocks: `CheckboxIndicator`, `CompoundItemLayout`, `FocusVisual`, `Icon`, `LayoutStableText` |
| `@fluentui-react-native/components/macos`      | AppKit-backed previews: Dialog, Rating, Select, Slider, and SpinButton                                         |
| `@fluentui-react-native/components/test`       | `ThemePicker`, `useThemePicker`, `CustomizeSurface`, and their selection and prop types for test hosts         |

Higher-order components: Accordion, Avatar, AvatarGroup, Badge, Breadcrumb, Button, Card, Checkbox, CompoundButton,
DestructiveButton, Divider, Drawer (inline), Dropdown, Field, InfoLabel, Input, InteractionTag, Label, Link (standalone),
List (mounted passive/items), ListItem, ListboxItem, Menu, MenuButton, MenuItem, MessageBar, Nav, NavItem, Persona,
Popover, PresenceBadge, ProgressBar, Radio, RadioGroup, RatingDisplay, Scrollbar (native owner), SearchBox, SimpleNav,
Skeleton, Spinner, SplitButton, Surface, Swatch, SwatchPicker, Switch, Tab, TabList, Tag, TagPicker (select-only), TeachingPopover,
Text, Textarea, ThemedRoot, ToggleButton, Toolbar, Tree, and TreeItem.

The macOS-only previews require a consuming app that directly autolinks `@fluentui-react-native/native-core`.
See `@fluentui-react-native/native-core/README.md` for integration. Their public component previews are not
admitted on Windows or Win32. Windows Fabric Storybook exercises Rating and Slider using native-core's
RangeTarget preview; it does not add a Win32 registration. The overlay modes of Nav and SimpleNav use
the same AppKit dialog scope.

## Quick start

These components consume Flex tokens. If your app supplies a legacy Fluent `ThemeReference`, import `fluentToFlex`
from `@fluentui-react-native/design/interop` and pass `plugins={[fluentToFlex]}` to `ThemedRoot` or `ThemeProvider`.
The default Flex theme needs no adapter.

The package requires React 19.1.4. Render components inside [ThemedRoot](src/components/themed-root/SPEC.md),
which provides the theme and the scene's input modality. Import `ThemedRoot` and `ThemedRootProps` from this
package instead of `@fluentui-react-native/design` or `@fluentui-react-native/design/theming`:

```tsx
import { Button, ThemedRoot } from '@fluentui-react-native/components';

export const App = () => (
  <ThemedRoot style={{ flex: 1 }}>
    <Button appearance="primary" content="Save" onPress={() => console.log('pressed')} />
  </ThemedRoot>
);
```

Each component's `src/components/<name>/SPEC.md` describes its supported props, behavior, and platform differences.
For components not in the public list above, see the [draft review order](references/remaining-work.md#catalog-draft-review-order).
A draft specifies proposed behavior; it does not mean the component can be imported.

Use [Surface](src/components/surface/SPEC.md) for a region with its own background and optional Card fill.
The outer Flex `ThemedRoot` already paints the default region. Inside it, use ordinary View styles for layout and borders:

```tsx
import { Card, Surface, Text } from '@fluentui-react-native/components';

const Sidebar = () => (
  <Surface value="sidebar" card={{ flex: 'surfaceNeutralNear' }} style={{ borderRadius: 12, padding: 16 }}>
    <Card content={{ children: <Text>Recent files</Text> }} />
  </Surface>
);
```

For native desktop tooltip text, pass `tooltip` directly to a supported view-backed component, for example
`<Button content="Save" tooltip="Save a local copy" />`. This forwards text to the host, not an accessible name or
description. The [Tooltip contract](src/components/tooltip/SPEC.md) distinguishes the direct prop from the compatibility wrapper.

## Comparing themes

Open **Test / Theme / Overview** in the desktop Storybook app. Use the toolbar to compare the same component
variations on the canvas and inside a Card. The page follows the current theme without adding a second picker.
**Test / Theme / Surface** shows the active surface and Card fills. Select a region in the toolbar, then choose
**Customize** to try each fill independently. Choose a token or enter a hex color such as `#204060` or `#20406080`.
Clear a hex field to restore that fill's default. **Reset** restores both defaults; **Done** keeps the changes.

For another test host, call `useThemePicker()` and pass its `selection` and `onSelectionChange` to `ThemePicker`.
Use the returned `appearance` and map `selection.source` to your host's theme references and interop plugins.
Desktop hosts can opt into the region picker and `CustomizeSurface` popup by passing `surface={{ selection, onSelectionChange }}`
with a separate `SurfaceSelection` initialized to `{ region: 'content' }`. The picker does not import Storybook
or construct a legacy Fluent theme.

## Documentation

| Topic                                                            | Covers                                                               |
| ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| [Higher-order components](references/higher-order-components.md) | Component structure, invariants, and the shared focus visual policy  |
| [Primitives](references/primitives.md)                           | The primitive catalog and contracts                                  |
| [Contracts](references/contracts.md)                             | Contract provenance, lifecycle, source adapters, and drift checks    |
| [Tests and stories](references/tests-and-stories.md)             | Runtime, type, and Storybook coverage, including native story tests  |
| [Contributing](references/contributing.md)                       | Source ownership, test commands, and validation                      |
| [Remaining work](references/remaining-work.md)                   | Open focus qualification, missing components, and contract decisions |

The [reference index](references/README.md) lists every reference by ID. Agents working in this package start from
[AGENTS.md](AGENTS.md).
