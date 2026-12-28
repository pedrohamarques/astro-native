import React, { ComponentRef, Ref } from 'react';
import { View } from 'react-native';
import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import useControllableState from '../../hooks/useControllableState';
import useRovingFocus from '../../hooks/useRovingFocus';
import Radio from './Radio';
import { RadioGroupOption } from './types';
import { getUniqueOptions } from './utils';

interface RadioGroupProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Array with options the user has to select from. */
  options: RadioGroupOption[];
  /** Selected value of a controlled group. `null` selects nothing. */
  value?: RadioGroupOption['value'] | null;
  /** Value an uncontrolled group starts with */
  defaultValue?: RadioGroupOption['value'] | null;
  /** Called when the user selects another option */
  onValueChange?: (value: RadioGroupOption['value'], event: GestureResponderEvent) => void;
  /** Name of the group read by screen readers */
  accessibilityLabel?: string;
  /** Show options in a single line when set to `true`. Defaults to `false`. */
  inline?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"RadioGroup"`. */
  testID?: string;
}

/**
 * Radio buttons appear when the user must select only one option from more than two.
 *
 * You can pass an array of options to RadioGroup and let the component handle the logic.
 */
function RadioGroup({
  ref,
  style,
  options,
  value,
  defaultValue = null,
  onValueChange,
  accessibilityLabel,
  inline = false,
  testID = 'RadioGroup',
}: RadioGroupProps) {
  const uniqueOptions = getUniqueOptions(options);
  const [selected, setSelected] = useControllableState(value, defaultValue);

  function select(index: number, event: GestureResponderEvent) {
    const next = uniqueOptions[index].value;
    if (next === selected) return;

    setSelected(next);
    onValueChange?.(next, event);
  }

  const getItemProps = useRovingFocus(
    uniqueOptions,
    uniqueOptions.findIndex((option) => option.value === selected),
    select
  );

  return (
    <View
      ref={ref}
      testID={testID}
      role="radiogroup"
      aria-label={accessibilityLabel}
      style={[{ flexDirection: inline ? 'row' : 'column' }, style]}
    >
      {uniqueOptions.map((option, index) => {
        const key = `${option.label.replace(' ', '')}`;
        return (
          <View
            key={key}
            testID={`RadioGroup.Wrapper.${key}`}
            style={{ marginVertical: inline ? 0 : 12, marginHorizontal: inline ? 12 : 0 }}
          >
            <Radio
              {...getItemProps(index)}
              testID={`RadioGroup.${key}`}
              label={option.label}
              disabled={option.disabled}
              value={option.value === selected}
              onValueChange={(_, event) => select(index, event)}
            />
          </View>
        );
      })}
    </View>
  );
}

export default RadioGroup;
export type { RadioGroupProps };
