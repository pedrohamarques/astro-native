import React, { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ColorValue, GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import useControllableState from '../../hooks/useControllableState';
import Text from '../Text/Text';
import { useTheme } from '../../theme';
import { getWebFocusStyle, getWebKeyProps, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';
import { borders, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

interface CheckboxProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Text to be rendered aside checkbox */
  label: string;
  /** Whether a controlled checkbox is checked */
  value?: boolean;
  /** Whether an uncontrolled checkbox starts checked. Defaults to `false`. */
  defaultValue?: boolean;
  /** Called when the user changes the checkbox */
  onValueChange?: (value: boolean, event: GestureResponderEvent) => void;
  /** Sets if a checked checkbox should render as indeterminate. Defaults to `false`. */
  indeterminate?: boolean;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Checkbox"`. */
  testID?: string;
}

const Check = ({ color }: { color: ColorValue }) => (
  <View testID="Checkbox.Check" style={[styles.check, { borderBottomColor: color, borderLeftColor: color }]} />
);

const Indeterminate = ({ color }: { color: ColorValue }) => (
  <View testID="Checkbox.Indeterminate" style={[styles.indeterminate, { backgroundColor: color }]} />
);

/**
 * Checkboxes are used when a user might select multiple options from a list, or when a single specific action is required - like agreeing to terms and conditions.
 */
function Checkbox({
  ref,
  style,
  value,
  defaultValue = false,
  onValueChange,
  indeterminate = false,
  disabled = false,
  testID = 'Checkbox',
  label,
}: CheckboxProps) {
  const theme = useTheme();
  const [checked, setChecked] = useControllableState(value, defaultValue);
  const mixed = checked && indeterminate;
  const activeColor = disabled ? theme.border.disabled : theme.action.background;
  const borderColor = checked ? activeColor : disabled ? theme.border.disabled : theme.border.strong;
  const backgroundColor = checked ? activeColor : disabled ? theme.background.disabled : theme.background.default;
  const markColor = disabled ? theme.text.disabled : theme.action.text;
  const Mark = mixed ? Indeterminate : Check;

  function handlePress(event: GestureResponderEvent) {
    setChecked(!checked);
    onValueChange?.(!checked, event);
  }

  return (
    <Pressable
      ref={ref}
      testID={testID}
      role="checkbox"
      aria-label={label}
      aria-checked={mixed ? 'mixed' : checked}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={handlePress}
      {...getWebKeyProps({ ' ': handlePress })}
      hitSlop={10}
      style={({ hovered }: PressState) => [
        styles.wrapper,
        getWebTargetStyle(),
        getWebFocusStyle(theme.border.focus),
        hovered && { opacity: HOVER_OPACITY },
        style,
      ]}
    >
      <View testID="Checkbox.Box" style={[styles.box, { borderColor, backgroundColor }]}>
        {checked && <Mark color={markColor} />}
      </View>
      <Text color={disabled ? theme.text.disabled : theme.text.primary}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' },
  box: { width: 16, height: 16, borderRadius: radius[4], borderWidth: borders[2], marginEnd: sizes[8] },
  check: {
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    width: 10,
    height: 6,
    transform: [{ rotate: '-45deg' }],
    position: 'absolute',
    top: 1,
    left: 1,
  },
  indeterminate: { width: 8, height: 2, position: 'absolute', top: 5, left: 2 },
});

export default Checkbox;
export type { CheckboxProps };
