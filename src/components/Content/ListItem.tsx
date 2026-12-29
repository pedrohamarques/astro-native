import React, { ComponentRef, ReactNode, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, PressableProps, StyleProp, ViewStyle } from 'react-native';
import { opacity, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import Text from '../Text/Text';
import { getWebFocusStyle, HOVER_OPACITY, PressState } from '../web';

export interface ListItemProps extends Omit<PressableProps, 'children' | 'style'> {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Main text of the item */
  title: string;
  /** Secondary text, under the title */
  description?: string;
  /** Content before the texts, such as an `Avatar` or an icon */
  leading?: ReactNode;
  /** Content after the texts, such as a value, a `Tag`, an icon or a control */
  trailing?: ReactNode;
  /** Makes the item a button. Without it, the item cannot be pressed. */
  onPress?: (event: GestureResponderEvent) => void;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
}

/**
 * One row of a list, with a title, an optional description and content at both ends.
 *
 * With `onPress`, the whole row is one button, so `trailing` and `leading` must not hold another control.
 */
function ListItem({
  title,
  description,
  leading,
  trailing,
  onPress,
  disabled = false,
  style,
  ...props
}: ListItemProps) {
  const theme = useTheme();
  const content = (
    <>
      {/* Views of their own, so that content that aligns itself to the start, such as a `Tag`, is still centered. */}
      {leading !== undefined && <View>{leading}</View>}
      <View style={styles.texts}>
        <Text color={disabled ? theme.text.disabled : theme.text.primary}>{title}</Text>
        {description !== undefined && (
          <Text variant="bodySmall" color={disabled ? theme.text.disabled : theme.text.secondary}>
            {description}
          </Text>
        )}
      </View>
      {trailing !== undefined && <View>{trailing}</View>}
    </>
  );

  if (!onPress) {
    return (
      <View {...(props as object)} style={[styles.item, style]}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      role="button"
      aria-disabled={disabled}
      {...props}
      disabled={disabled}
      onPress={onPress}
      style={({ hovered, pressed }: PressState) => [
        styles.item,
        getWebFocusStyle(theme.border.focus),
        hovered && { opacity: HOVER_OPACITY },
        pressed && { opacity: opacity.pressed },
        style,
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: sizes[12],
    minHeight: MIN_HIT_SLOP,
    paddingHorizontal: sizes[16],
    paddingVertical: sizes[12],
  },
  texts: { flex: 1 },
});

export default ListItem;
