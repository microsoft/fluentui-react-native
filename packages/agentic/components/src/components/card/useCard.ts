import { Pressable, View, useWindowDimensions } from 'react-native';
import type { PressableProps } from 'react-native';

import { type PropsWithRefOf, useFocusablePressable, useOptionalSlot, useSlot } from '@fluentui-react-native/framework-base';
import { useCardSurface, useThemeState } from '@fluentui-react-native/design';
import { useFocusVisuals } from '../../common/useFocusVisuals';

import type { CardProps, CardState } from './card.types';

const horizontalCollapseWidth = 480;

/**
 * Hook to create the state for a Card component.
 */
export function useCard_unstable(props: CardProps): CardState {
  const {
    accessibilityHint,
    accessibilityLabel,
    accessibilityLabelledBy,
    accessibilityState,
    accessible,
    android_ripple,
    delayLongPress,
    delayPressIn,
    disabled = false,
    direction = 'vertical',
    focusable,
    footer: footerProp,
    header: headerProp,
    layout = 'default',
    onBlur,
    onFocus,
    onHoverIn,
    onHoverOut,
    onLongPress,
    onPress,
    onPressIn,
    onPressOut,
    padding = 'default',
    pressRetentionOffset,
    ref: rootRef,
    tooltip,
    selected,
    size = 'small',
    style: userStyle,
    testID,
    unstable_pressDelay,
    content: contentProp,
    content02: content02Prop,
    ...rest
  } = props;

  // Selection is externally driven; the card renders the value it is given and reports presses through onPress.
  const isSelectable = selected !== undefined;
  const isInteractive = onPress !== undefined || isSelectable;
  const { width } = useWindowDimensions();
  const resolvedDirection = direction === 'horizontal' && width < horizontalCollapseWidth ? 'vertical' : direction;
  const themeState = useThemeState();
  const cardSurface = useCardSurface(themeState);

  const [overlayProps, pressableState, focusBinding] = useFocusablePressable({
    ...rest,
    accessibilityHint,
    accessibilityLabel,
    accessibilityLabelledBy,
    accessibilityRole: 'button',
    role: 'button',
    accessibilityState: {
      ...accessibilityState,
      disabled,
      ...(isSelectable && { selected }),
    },
    accessible: true,
    android_ripple,
    delayLongPress,
    delayPressIn,
    disabled: !isInteractive || disabled,
    focusable: isInteractive && !disabled && (focusable ?? true),
    onBlur,
    onFocus,
    onHoverIn,
    onHoverOut,
    onLongPress,
    onPress,
    onPressIn,
    onPressOut,
    pressRetentionOffset,
    unstable_pressDelay,
  } as PressableProps);

  const { FocusRing, ...nativeFocusProps } = useFocusVisuals({ focused: pressableState.focused && !disabled && isInteractive });

  const rootProps: PropsWithRefOf<typeof View> = isInteractive
    ? ({
        ...rest,
        accessible: false,
        focusable: false,
        accessibilityState: { ...accessibilityState, disabled },
        ref: rootRef,
        testID,
      } as PropsWithRefOf<typeof View>)
    : ({
        ...rest,
        accessibilityLabel,
        accessibilityLabelledBy,
        accessibilityState: {
          ...accessibilityState,
          disabled,
        },
        accessible: accessible ?? false,
        accessibilityRole: (accessible ?? false) ? 'group' : undefined,
        role: accessible ? 'group' : undefined,
        focusable: false,
        ref: rootRef,
        testID,
      } as PropsWithRefOf<typeof View>);

  const root = useSlot(View, { ...rootProps, ...(tooltip !== undefined && { tooltip }) });
  const overlay = useOptionalSlot(Pressable, isInteractive ? { ...overlayProps, ...nativeFocusProps } : null);
  const header = useOptionalSlot(View, headerProp);
  const content = useSlot(View, contentProp);
  const content02 = useOptionalSlot(View, content02Prop);
  const footer = useOptionalSlot(View, footerProp);

  return {
    FocusRing: isInteractive ? FocusRing : undefined,
    root,
    overlay,
    header,
    content,
    content02,
    footer,
    disabled,
    direction,
    layout,
    padding,
    resolvedDirection,
    selected: selected ?? false,
    size,
    hovered: pressableState.hovered,
    pressed: pressableState.pressed,
    focused: pressableState.focused,
    isInteractive,
    isSelectable,
    userStyle,
    cardSurface,
    ...themeState,
    ...focusBinding,
  };
}
