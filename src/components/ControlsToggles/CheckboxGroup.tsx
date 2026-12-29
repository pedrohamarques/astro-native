import React, { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import Checkbox from './Checkbox';
import { RadioGroupOption } from './types';
import { getUniqueOptions } from './utils';

/** An option of a `CheckboxGroup`, with the same fields as one of a `RadioGroup`. */
type CheckboxGroupOption = RadioGroupOption;

interface CheckboxGroupProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Array with options the user can select from. */
  options: CheckboxGroupOption[];
  /** Selected values of a controlled group */
  value?: CheckboxGroupOption['value'][];
  /** Values an uncontrolled group starts with. Defaults to none. */
  defaultValue?: CheckboxGroupOption['value'][];
  /** Called when the user checks or unchecks an option, with the selected values in the order of the options */
  onValueChange?: (value: CheckboxGroupOption['value'][], event: GestureResponderEvent) => void;
  /** Name of the group read by screen readers */
  accessibilityLabel?: string;
  /** Show options in a single line when set to `true`. Defaults to `false`. */
  inline?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"CheckboxGroup"`. */
  testID?: string;
}

/**
 * A list of checkboxes, for choosing any number of options. Use a `RadioGroup` to choose only one.
 */
function CheckboxGroup({
  ref,
  style,
  options,
  value,
  defaultValue = [],
  onValueChange,
  accessibilityLabel,
  inline = false,
  testID = 'CheckboxGroup',
}: CheckboxGroupProps) {
  const uniqueOptions = getUniqueOptions(options);
  const [selected, setSelected] = useControllableState(value, defaultValue);

  function toggle(option: CheckboxGroupOption, checked: boolean, event: GestureResponderEvent) {
    const next = uniqueOptions
      .filter((item) => (item.value === option.value ? checked : selected.includes(item.value)))
      .map((item) => item.value);

    setSelected(next);
    onValueChange?.(next, event);
  }

  return (
    <View
      ref={ref}
      testID={testID}
      role="group"
      aria-label={accessibilityLabel}
      style={[styles.group, { flexDirection: inline ? 'row' : 'column' }, style]}
    >
      {uniqueOptions.map((option) => (
        <Checkbox
          key={`${typeof option.value}:${option.value}`}
          testID={`CheckboxGroup.${option.value}`}
          label={option.label}
          disabled={option.disabled}
          value={selected.includes(option.value)}
          onValueChange={(checked, event) => toggle(option, checked, event)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: sizes[24], flexWrap: 'wrap' },
});

export default CheckboxGroup;
export type { CheckboxGroupProps, CheckboxGroupOption };
