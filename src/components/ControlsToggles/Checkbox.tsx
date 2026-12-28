import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SecondaryTextMedium } from '../Text';
import { useTheme } from '../../theme';
import useDidMount from '../../hooks/useDidMount';

interface CheckboxProps {
  /** Text to be rendered aside checkbox */
  label: string;
  /** Checkbox press callback */
  onPress: (newValue: boolean, indeterminate: boolean) => void;
  /** Sets if checkbox should render as indeterminate. Defaults to `false`. */
  indeterminate?: boolean;
  /** Sets checkbox initial value to true. Defaults to `false`. */
  startChecked?: boolean;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Checkbox"`. */
  testID?: string;
}

const Check = ({ color }: { color: string }) => (
  <View
    testID="Checkbox.Check"
    style={{
      borderBottomColor: color,
      borderLeftColor: color,
      borderBottomWidth: 2,
      borderLeftWidth: 2,
      width: 10,
      height: 6,
      transform: [{ rotate: '-45deg' }],
      position: 'absolute',
      top: 1,
      left: 1,
    }}
  />
);

const Indeterminate = ({ color }: { color: string }) => (
  <View
    testID="Checkbox.Indeterminate"
    style={{
      borderBottomColor: color,
      borderBottomWidth: 2,
      width: 8,
      height: 6,
      transform: [{ rotate: '-180deg' }],
      position: 'absolute',
      top: 5,
      left: 2,
    }}
  />
);

/**
 * Checkboxes are used when a user might select multiple options from a list, or when a single specific action is required - like agreeing to terms and conditions.
 */
function Checkbox({
  startChecked = false,
  indeterminate = false,
  disabled = false,
  testID = 'Checkbox',
  onPress,
  label,
}: CheckboxProps) {
  const didMount = useDidMount();
  const theme = useTheme();
  const [isChecked, setIsChecked] = useState(startChecked);
  const borderColor = disabled ? theme.border.disabled : isChecked ? theme.action.background : theme.border.strong;
  const backgroundColor = isChecked && !disabled ? theme.action.background : theme.background.default;
  const markColor = theme.action.text;

  function handleCheck() {
    setIsChecked((isChecked) => !isChecked);
  }

  useEffect(() => {
    if (didMount) {
      onPress(isChecked, indeterminate);
    }
  }, [isChecked]);

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="checkbox"
      style={styles.wrapper}
      onPress={handleCheck}
      testID={testID}
      hitSlop={10}
    >
      <View testID="Checkbox.Box" style={[styles.box, { borderColor, backgroundColor }]}>
        {indeterminate && isChecked && !disabled ? (
          <Indeterminate color={markColor} />
        ) : isChecked && !disabled ? (
          <Check color={markColor} />
        ) : null}
      </View>
      <SecondaryTextMedium color={disabled ? theme.text.disabled : theme.text.primary}>{label}</SecondaryTextMedium>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' },
  box: { width: 16, height: 16, borderRadius: 2, borderWidth: 2, marginRight: 8 },
});

export default Checkbox;
export type { CheckboxProps };
