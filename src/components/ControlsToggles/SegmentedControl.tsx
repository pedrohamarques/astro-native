import React, { ComponentRef, ComponentType, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import useRovingFocus from '../../hooks/useRovingFocus';
import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import { getTextStyle, getTextVariant } from '../sizes';
import type { Size } from '../sizes';
import Text from '../Text/Text';
import { getWebFocusStyle, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';

const VERTICAL_PADDING = { 'very-small': sizes[4], small: sizes[4], medium: sizes[8], large: sizes[8] };

interface SegmentItem {
  /** Text to be shown inside the segment, on one line */
  label: string;
  /** Value that will be returned when the segment is selected */
  value: string;
  /** Icon shown before the text */
  icon?: ComponentType<IconProps>;
  /** Disables any user interaction with the segment. Defaults to `false`. */
  disabled?: boolean;
}

interface SegmentedControlProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** List of segments, best kept to five at most */
  items: SegmentItem[];
  /** Selected value of a controlled control */
  value?: string;
  /** Value an uncontrolled control starts with. Defaults to the first item. */
  defaultValue?: string;
  /** Called when the user selects another segment */
  onValueChange?: (value: string, event: GestureResponderEvent) => void;
  /** Name of the group read by screen readers */
  accessibilityLabel?: string;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Define which size the segments will have. Defaults to `"medium"`. */
  size?: Size;
  /** Used to locate this component in end-to-end tests. Defaults to `"SegmentedControl"`. */
  testID?: string;
}

/**
 * Segments of equal width to switch between a few views or options of the same content, such as "Day", "Week" and
 * "Month". Use `Tabs` for more items or longer labels.
 */
function SegmentedControl({
  ref,
  style,
  items,
  value,
  defaultValue,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  size = 'medium',
  testID = 'SegmentedControl',
}: SegmentedControlProps) {
  const theme = useTheme();
  const [selected, setSelected] = useControllableState(value, defaultValue ?? items[0]?.value);
  const { fontSize, lineHeight } = getTextStyle(size);

  function select(index: number, event: GestureResponderEvent) {
    const next = items[index].value;
    if (next === selected) return;

    setSelected(next);
    onValueChange?.(next, event);
  }

  const getItemProps = useRovingFocus(
    items.map((item) => ({ disabled: disabled || item.disabled })),
    items.findIndex((item) => item.value === selected),
    select
  );

  return (
    <View
      ref={ref}
      testID={testID}
      role="radiogroup"
      aria-label={accessibilityLabel}
      style={[styles.track, { backgroundColor: theme.background.subtle }, style]}
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        const active = selected === item.value;
        const itemDisabled = disabled || Boolean(item.disabled);
        // A disabled segment that is selected has to look different from one that is not.
        const backgroundColor = active ? (itemDisabled ? theme.text.disabled : theme.action.background) : 'transparent';
        const color = active
          ? itemDisabled
            ? theme.background.default
            : theme.action.text
          : itemDisabled
            ? theme.text.disabled
            : theme.text.primary;
        // The track adds space above and below, but it does not press the segment.
        const hitSlop = Math.max(0, (sizes[48] - lineHeight - 2 * VERTICAL_PADDING[size]) / 2);

        return (
          <Pressable
            {...getItemProps(index)}
            key={item.value}
            testID={`${testID}.Item-${item.value}`}
            role="radio"
            aria-label={item.label}
            aria-checked={active}
            aria-disabled={itemDisabled}
            disabled={itemDisabled}
            hitSlop={{ top: hitSlop, bottom: hitSlop }}
            onPress={(event) => select(index, event)}
            style={({ hovered }: PressState) => [
              styles.segment,
              { backgroundColor, paddingVertical: VERTICAL_PADDING[size] },
              getWebTargetStyle(),
              getWebFocusStyle(theme.border.focus),
              // Keeps the focus outline apart from a selected item, which has its color.
              styles.focusOffset,
              hovered && !active && { opacity: HOVER_OPACITY },
            ]}
          >
            {Icon && <Icon testID={`${testID}.Icon-${item.value}`} size={fontSize} color={color} />}
            <Text variant={getTextVariant(size)} color={color} numberOfLines={1} style={styles.label}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  focusOffset: { outlineOffset: 2 },
  track: { flexDirection: 'row', alignSelf: 'stretch', padding: sizes[4], borderRadius: radius.full },
  // A basis of zero gives every segment the same width, whatever its label.
  segment: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes[8],
    paddingHorizontal: sizes[8],
    borderRadius: radius.full,
  },
  label: { flexShrink: 1 },
});

export default SegmentedControl;
export type { SegmentedControlProps, SegmentItem };
