# `@fluentui-react-native/components`

Agentic Fluent UI React Native components for macOS, React Native Windows, and Office Win32. Each higher-order component
has an original React Native contract (`SPEC.md`), Flex token styling from `@fluentui-react-native/design`, native focus
and accessibility behavior, and colocated tests and stories.

| Entry point                                    | Contents                                                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `@fluentui-react-native/components`            | Higher-order components, public types, and component-qualified `_unstable` state, style, and render stages     |
| `@fluentui-react-native/components/primitives` | Unstyled building blocks: `CheckboxIndicator`, `CompoundItemLayout`, `FocusVisual`, `Icon`, `LayoutStableText` |
| `@fluentui-react-native/components/macos`      | AppKit-backed previews: Dialog, Rating, Select, Slider, and SpinButton                                         |

Drawer is inline, Link is standalone, List supports mounted passive/items, Scrollbar requires a native owner, and
TagPicker is select-only.

The macOS-only previews require a consuming app that directly autolinks `@fluentui-react-native/native-core`.
See `@fluentui-react-native/native-core/README.md` for integration. Their public component previews are not
admitted on Windows or Win32. Windows Fabric Storybook exercises Rating and Slider using native-core's
RangeTarget preview; it does not add a Win32 registration. The overlay modes of Nav and SimpleNav use
the same AppKit dialog scope.

## Ship readiness

Each name links to the item's evidence, limiting gate, and last checked revision. **Unassessed** means there is not
enough evidence for Alpha, not that the component is broken. Win32 test-host results do not qualify Office.
See the [readiness policy](references/readiness.md) for thresholds and approval.

<!-- readiness:start -->

| Component                                                                | macOS Fabric    | macOS Paper     | Windows Fabric  | Win32 REX       | Office Win32 |
| ------------------------------------------------------------------------ | --------------- | --------------- | --------------- | --------------- | ------------ |
| [Accordion](src/components/accordion/spec/readiness.md)                  | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Avatar](src/components/avatar/spec/readiness.md)                        | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [AvatarGroup](src/components/avatar-group/spec/readiness.md)             | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Badge](src/components/badge/spec/readiness.md)                          | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Breadcrumb](src/components/breadcrumb/spec/readiness.md)                | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Button](src/components/button/spec/readiness.md)                        | Alpha candidate | Alpha candidate | Alpha candidate | Alpha candidate | Unassessed   |
| [Card](src/components/card/spec/readiness.md)                            | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Checkbox](src/components/checkbox/spec/readiness.md)                    | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [CompoundButton](src/components/compound-button/spec/readiness.md)       | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [DestructiveButton](src/components/destructive-button/spec/readiness.md) | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Divider](src/components/divider/spec/readiness.md)                      | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Drawer](src/components/drawer/spec/readiness.md)                        | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Dropdown](src/components/dropdown/spec/readiness.md)                    | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Field](src/components/field/spec/readiness.md)                          | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [InfoLabel](src/components/info-label/spec/readiness.md)                 | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Input](src/components/input/spec/readiness.md)                          | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [InteractionTag](src/components/interaction-tag/spec/readiness.md)       | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Label](src/components/label/spec/readiness.md)                          | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Link](src/components/link/spec/readiness.md)                            | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [List](src/components/list/spec/readiness.md)                            | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [ListboxItem](src/components/listbox-item/spec/readiness.md)             | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [ListItem](src/components/list-item/spec/readiness.md)                   | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Menu](src/components/menu/spec/readiness.md)                            | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [MenuButton](src/components/menu-button/spec/readiness.md)               | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [MenuItem](src/components/menu-item/spec/readiness.md)                   | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [MessageBar](src/components/message-bar/spec/readiness.md)               | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Nav](src/components/nav/spec/readiness.md)                              | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [NavItem](src/components/nav-item/spec/readiness.md)                     | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Persona](src/components/persona/spec/readiness.md)                      | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Popover](src/components/popover/spec/readiness.md)                      | Alpha candidate | Alpha candidate | Alpha candidate | Alpha candidate | Unassessed   |
| [PresenceBadge](src/components/presence-badge/spec/readiness.md)         | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [ProgressBar](src/components/progress-bar/spec/readiness.md)             | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Radio](src/components/radio/spec/readiness.md)                          | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [RadioGroup](src/components/radio-group/spec/readiness.md)               | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [RatingDisplay](src/components/rating-display/spec/readiness.md)         | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Scrollbar](src/components/scrollbar/spec/readiness.md)                  | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [SearchBox](src/components/search-box/spec/readiness.md)                 | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [SimpleNav](src/components/simple-nav/spec/readiness.md)                 | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Skeleton](src/components/skeleton/spec/readiness.md)                    | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Spinner](src/components/spinner/spec/readiness.md)                      | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [SplitButton](src/components/split-button/spec/readiness.md)             | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Swatch](src/components/swatch/spec/readiness.md)                        | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [SwatchPicker](src/components/swatch-picker/spec/readiness.md)           | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Switch](src/components/switch/spec/readiness.md)                        | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Tab](src/components/tab/spec/readiness.md)                              | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [TabList](src/components/tablist/spec/readiness.md)                      | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Tag](src/components/tag/spec/readiness.md)                              | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [TagPicker](src/components/tag-picker/spec/readiness.md)                 | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [TeachingPopover](src/components/teaching-popover/spec/readiness.md)     | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Text](src/components/text/spec/readiness.md)                            | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Textarea](src/components/textarea/spec/readiness.md)                    | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [ToggleButton](src/components/toggle-button/spec/readiness.md)           | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Toolbar](src/components/toolbar/spec/readiness.md)                      | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Tree](src/components/tree/spec/readiness.md)                            | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [TreeItem](src/components/tree-item/spec/readiness.md)                   | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |

| Public primitive                                                            | macOS Fabric    | macOS Paper     | Windows Fabric  | Win32 REX       | Office Win32 |
| --------------------------------------------------------------------------- | --------------- | --------------- | --------------- | --------------- | ------------ |
| [CheckboxIndicator](src/primitives/checkbox-indicator/spec/readiness.md)    | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [CompoundItemLayout](src/primitives/compound-item-layout/spec/readiness.md) | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [FocusVisual](src/primitives/focus-visual/spec/readiness.md)                | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [Icon](src/primitives/icon/spec/readiness.md)                               | Unassessed      | Unassessed      | Unassessed      | Unassessed      | Unassessed   |
| [LayoutStableText](src/primitives/layout-stable-text/spec/readiness.md)     | Alpha candidate | Alpha candidate | Alpha candidate | Alpha candidate | Unassessed   |

<!-- readiness:end -->

## Quick start

The package requires React 19.1.4. Render components inside a `ThemedRoot` from `@fluentui-react-native/design`, which
provides the theme and the scene's input modality:

```tsx
import { ThemedRoot } from '@fluentui-react-native/design';
import { Button } from '@fluentui-react-native/components';

export const App = () => (
  <ThemedRoot style={{ flex: 1 }}>
    <Button appearance="primary" content="Save" onPress={() => console.log('pressed')} />
  </ThemedRoot>
);
```

Each component's `src/components/<name>/SPEC.md` describes its supported props, behavior, and platform differences.
For components not in the matrix above, see the [draft review order](references/remaining-work.md#catalog-draft-review-order).
A draft specifies proposed behavior; it does not mean the component can be imported.

For native desktop tooltip text, pass `tooltip` directly to a supported view-backed component, for example
`<Button content="Save" tooltip="Save a local copy" />`. This forwards text to the host, not an accessible name or
description. The [Tooltip contract](src/components/tooltip/SPEC.md) distinguishes the direct prop from the compatibility wrapper.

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
