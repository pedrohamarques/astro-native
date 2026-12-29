import React, { ComponentRef, Ref, useEffect, useRef, useState } from 'react';
import { Animated, I18nManager, Platform, Pressable, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
import { durations, radius } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import useReducedMotion from '../../hooks/useReducedMotion';
import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import { getWebFocusStyle, getWebKeyProps, HOVER_OPACITY, PressState } from '../web';

interface ToggleProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Name read by screen readers, since the toggle shows no text */
  accessibilityLabel: string;
  /** Whether a controlled toggle is on */
  value?: boolean;
  /** Whether an uncontrolled toggle starts on. Defaults to `false`. */
  defaultValue?: boolean;
  /** Called when the user changes the toggle */
  onValueChange?: (value: boolean, event: GestureResponderEvent) => void;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Toggle"`. */
  testID?: string;
}

const OFF_POSITION = 1;
const ON_POSITION = 21;

/**
 * A simple control that is used to quickly switch between two possible states.
 */
function Toggle({
  ref,
  style,
  accessibilityLabel,
  value,
  defaultValue = false,
  onValueChange,
  disabled = false,
  testID = 'Toggle',
}: ToggleProps) {
  const theme = useTheme();
  const [checked, setChecked] = useControllableState(value, defaultValue);
  const reducedMotion = useReducedMotion();
  // Transforms are not mirrored in right-to-left layouts, so the direction of travel is.
  const direction = I18nManager.isRTL ? -1 : 1;
  const position = (checked ? ON_POSITION : OFF_POSITION) * direction;
  const [bulletAnim] = useState(() => new Animated.Value(position));
  const previousPosition = useRef(position);
  const backgroundColor = disabled
    ? checked
      ? theme.text.disabled
      : theme.background.disabled
    : checked
      ? theme.control.trackActive
      : theme.control.track;

  useEffect(() => {
    if (previousPosition.current !== position) {
      previousPosition.current = position;
      bulletAnim.stopAnimation();

      if (reducedMotion) {
        bulletAnim.setValue(position);
      } else {
        Animated.timing(bulletAnim, {
          useNativeDriver: Platform.OS !== 'web',
          toValue: position,
          duration: durations[300],
        }).start();
      }
    }
  }, [position, bulletAnim, reducedMotion]);

  function handlePress(event: GestureResponderEvent) {
    setChecked(!checked);
    onValueChange?.(!checked, event);
  }

  return (
    <Pressable
      ref={ref}
      testID={testID}
      role="switch"
      aria-label={accessibilityLabel}
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={handlePress}
      {...getWebKeyProps({ ' ': handlePress })}
      hitSlop={{ top: 9, bottom: 9 }}
      style={({ hovered }: PressState) => [
        styles.target,
        getWebFocusStyle(theme.border.focus),
        Platform.OS === 'web' && { minHeight: MIN_HIT_SLOP },
        hovered && { opacity: HOVER_OPACITY },
        style,
      ]}
    >
      <View testID={`${testID}.Track`} style={[styles.track, { backgroundColor }]}>
        <Animated.View
          testID="Toggle.Bullet"
          style={[styles.bullet, { backgroundColor: theme.control.thumb, transform: [{ translateX: bulletAnim }] }]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: { alignSelf: 'flex-start', justifyContent: 'center' },
  track: { width: 50, height: 30, borderRadius: radius.full },
  bullet: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    position: 'absolute',
    top: 1,
    start: 0,
  },
});

export default Toggle;
export type { ToggleProps };
