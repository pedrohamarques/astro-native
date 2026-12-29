import React, { ComponentRef, ComponentType, Ref } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { GestureResponderEvent, PressableProps, StyleProp, View, ViewStyle } from 'react-native';
import { borders, opacity, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import type { IconProps } from '../Icons/types';
import { getTextStyle, getTextVariant } from '../sizes';
import type { Size } from '../sizes';
import Text from '../Text/Text';
import { getWebFocusStyle, getWebKeyProps, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';

const VERTICAL_PADDING = { 'very-small': sizes[4], small: sizes[4], medium: sizes[8], large: sizes[8] };
const HORIZONTAL_PADDING = { 'very-small': sizes[12], small: sizes[12], medium: sizes[16], large: sizes[20] };

interface ChipBaseProps extends Omit<PressableProps, 'children' | 'style'> {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  label: string;
  selected: boolean;
  icon?: ComponentType<IconProps>;
  disabled: boolean;
  size: Size;
}

/**
 * How a chip looks, shared by `Chip` and `ChipGroup`, which give it its role and behavior.
 */
export function ChipBase({ style, label, selected, icon: Icon, disabled, size, ...props }: ChipBaseProps) {
  const theme = useTheme();
  const { fontSize, lineHeight } = getTextStyle(size);
  // A disabled chip that is selected has to look different from one that is not.
  const colors = disabled
    ? selected
      ? { backgroundColor: theme.text.disabled, borderColor: theme.text.disabled, color: theme.background.default }
      : { backgroundColor: theme.background.disabled, borderColor: theme.border.disabled, color: theme.text.disabled }
    : selected
      ? { backgroundColor: theme.action.background, borderColor: theme.action.background, color: theme.action.text }
      : { backgroundColor: 'transparent', borderColor: theme.border.strong, color: theme.text.primary };
  const hitSlop = Math.max(0, (MIN_HIT_SLOP - lineHeight - 2 * (VERTICAL_PADDING[size] + borders[1])) / 2);

  return (
    <Pressable
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      hitSlop={{ top: hitSlop, bottom: hitSlop }}
      {...props}
      style={({ hovered, pressed }: PressState) => [
        styles.chip,
        {
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
          paddingVertical: VERTICAL_PADDING[size],
          paddingHorizontal: HORIZONTAL_PADDING[size],
        },
        getWebTargetStyle(),
        getWebFocusStyle(theme.border.focus),
        // Keeps the focus outline apart from a selected item, which has its color.
        styles.focusOffset,
        hovered && { opacity: HOVER_OPACITY },
        pressed && { opacity: opacity.pressed },
        style,
      ]}
    >
      {Icon && <Icon testID="Chip.Icon" size={fontSize} color={colors.color} />}
      <Text variant={getTextVariant(size)} color={colors.color}>
        {label}
      </Text>
    </Pressable>
  );
}

interface ChipProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Text of the chip, which is also its name */
  children: string;
  /** Whether a controlled chip is selected */
  value?: boolean;
  /** Whether an uncontrolled chip starts selected. Defaults to `false`. */
  defaultValue?: boolean;
  /** Called when the user selects or clears the chip */
  onValueChange?: (value: boolean, event: GestureResponderEvent) => void;
  /** Icon shown before the text */
  icon?: ComponentType<IconProps>;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Define which size the chip will have. Defaults to `"medium"`. */
  size?: Size;
  /** Used to locate this component in end-to-end tests. Defaults to `"Chip"`. */
  testID?: string;
}

/**
 * A compact option that is turned on or off on its own, such as a filter. Use a `ChipGroup` to choose one option of a
 * few, and a `Tag` for a label that cannot be pressed.
 */
function Chip({
  children,
  value,
  defaultValue = false,
  onValueChange,
  disabled = false,
  size = 'medium',
  testID = 'Chip',
  ...props
}: ChipProps) {
  const [selected, setSelected] = useControllableState(value, defaultValue);

  function handlePress(event: GestureResponderEvent) {
    setSelected(!selected);
    onValueChange?.(!selected, event);
  }

  return (
    <ChipBase
      {...props}
      testID={testID}
      role="checkbox"
      aria-checked={selected}
      label={children}
      selected={selected}
      disabled={disabled}
      size={size}
      onPress={handlePress}
      {...getWebKeyProps({ ' ': handlePress })}
    />
  );
}

const styles = StyleSheet.create({
  focusOffset: { outlineOffset: 2 },
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes[8],
    borderWidth: borders[1],
    borderRadius: radius.full,
  },
});

export default Chip;
export type { ChipProps };
