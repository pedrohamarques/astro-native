import React, { ComponentRef, ComponentType, Ref, useImperativeHandle } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import useRevealSelected from '../../hooks/useRevealSelected';
import useRovingFocus from '../../hooks/useRovingFocus';
import type { IconProps } from '../Icons/types';
import type { Size } from '../sizes';
import { ChipBase } from './Chip';

interface ChipItem {
  /** Text to be shown inside the chip */
  label: string;
  /** Value that will be returned when the chip is selected */
  value: string;
  /** Icon shown before the text */
  icon?: ComponentType<IconProps>;
  /** Disables any user interaction with the chip. Defaults to `false`. */
  disabled?: boolean;
}

interface ChipGroupProps {
  ref?: Ref<ComponentRef<typeof ScrollView>>;
  style?: StyleProp<ViewStyle>;
  /** List of chips */
  items: ChipItem[];
  /** Selected value of a controlled group */
  value?: string;
  /** Value an uncontrolled group starts with. Defaults to the first item. */
  defaultValue?: string;
  /** Called when the user selects another chip */
  onValueChange?: (value: string, event: GestureResponderEvent) => void;
  /** Name of the group read by screen readers */
  accessibilityLabel?: string;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Define which size the chips will have. Defaults to `"medium"`. */
  size?: Size;
  /** Used to locate this component in end-to-end tests. Defaults to `"ChipGroup"`. */
  testID?: string;
}

/**
 * A row of chips to choose one option of a few, such as a category to show. It scrolls sideways when the chips do not
 * fit.
 */
function ChipGroup({
  ref,
  style,
  items,
  value,
  defaultValue,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  size = 'medium',
  testID = 'ChipGroup',
}: ChipGroupProps) {
  const [selected, setSelected] = useControllableState(value, defaultValue ?? items[0]?.value);

  function select(index: number, event: GestureResponderEvent) {
    const next = items[index].value;
    if (next === selected) return;

    setSelected(next);
    onValueChange?.(next, event);
  }

  const selectedIndex = items.findIndex((item) => item.value === selected);
  const getItemProps = useRovingFocus(
    items.map((item) => ({ disabled: disabled || item.disabled })),
    selectedIndex,
    select
  );
  const { ref: scrollRef, scrollProps, onItemLayout } = useRevealSelected(selectedIndex);
  useImperativeHandle(ref, () => scrollRef.current!, [scrollRef]);

  return (
    <ScrollView
      {...scrollProps}
      ref={scrollRef}
      testID={testID}
      role="radiogroup"
      aria-label={accessibilityLabel}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.container, style]}
      contentContainerStyle={styles.content}
    >
      {items.map((item, index) => (
        <ChipBase
          {...getItemProps(index)}
          onLayout={onItemLayout(index)}
          key={item.value}
          testID={`${testID}.Item-${item.value}`}
          role="radio"
          aria-checked={selected === item.value}
          label={item.label}
          icon={item.icon}
          selected={selected === item.value}
          disabled={disabled || Boolean(item.disabled)}
          size={size}
          onPress={(event) => select(index, event)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 0, flexShrink: 0 },
  // The scroll view cuts what goes past it, so this leaves room for the focus outline of the web.
  content: { alignItems: 'center', gap: sizes[8], padding: sizes[4] },
});

export default ChipGroup;
export type { ChipGroupProps, ChipItem };
