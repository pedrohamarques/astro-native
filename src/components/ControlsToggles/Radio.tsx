import React, { ComponentRef, Ref } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import type { GestureResponderEvent, PressableProps, StyleProp, ViewStyle } from 'react-native';

import useControllableState from '../../hooks/useControllableState';
import Text from '../Text/Text';
import { useTheme } from '../../theme';
import { getWebFocusStyle, getWebKeyProps, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

interface RadioProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Text to be rendered aside radio button */
  label: string;
  /** Whether a controlled radio is selected */
  value?: boolean;
  /** Whether an uncontrolled radio starts selected. Defaults to `false`. */
  defaultValue?: boolean;
  /** Called when the user selects the radio */
  onValueChange?: (value: true, event: GestureResponderEvent) => void;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Radio"`. */
  testID?: string;
}

/**
 * Radio buttons appear when the user must select only one option from more than two.
 */
function Radio({
  ref,
  style,
  label,
  value,
  defaultValue = false,
  onValueChange,
  disabled = false,
  testID = 'Radio',
  // Extra props let `RadioGroup` manage the keyboard.
  ...props
}: RadioProps & Pick<PressableProps, 'tabIndex'>) {
  const theme = useTheme();
  const [selected, setSelected] = useControllableState(value, defaultValue);

  function handlePress(event: GestureResponderEvent) {
    if (selected) return;

    setSelected(true);
    onValueChange?.(true, event);
  }

  return (
    <Pressable
      {...getWebKeyProps({ ' ': handlePress })}
      {...props}
      ref={ref}
      testID={testID}
      role="radio"
      aria-label={label}
      aria-checked={selected}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={handlePress}
      hitSlop={10}
      style={({ hovered }: PressState) => [
        styles.wrapper,
        getWebTargetStyle(),
        getWebFocusStyle(theme.border.focus),
        hovered && { opacity: HOVER_OPACITY },
        style,
      ]}
    >
      <View
        testID="Radio.Circle"
        style={[
          styles.radio,
          {
            borderWidth: selected ? 5 : 2,
            borderColor: disabled ? theme.border.disabled : selected ? theme.action.background : theme.border.strong,
            backgroundColor: theme.background.default,
          },
        ]}
      />
      <Text color={disabled ? theme.text.disabled : theme.text.primary}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: radius.full,
    marginEnd: sizes[8],
  },
});

export default Radio;
export type { RadioProps };
