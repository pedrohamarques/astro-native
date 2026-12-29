import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { ColorValue, GestureResponderEvent } from 'react-native';
import { opacity, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import CloseIcon from '../../icons/CloseIcon';
import { MIN_HIT_SLOP } from '../constants';
import Text from '../Text/Text';
import { getWebFocusStyle, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';

export interface FeedbackAction {
  /** Text of the button, such as "Undo" */
  label: string;
  onPress: (event: GestureResponderEvent) => void;
}

const HIT_SLOP = (MIN_HIT_SLOP - sizes[24]) / 2;

function getStyle(color: ColorValue) {
  return ({ hovered, pressed }: PressState) => [
    styles.control,
    getWebTargetStyle(),
    // The focus color of the theme does not show on every background, so the outline takes the color of the content.
    getWebFocusStyle(color as string),
    hovered && { opacity: HOVER_OPACITY },
    pressed && { opacity: opacity.pressed },
  ];
}

interface ControlProps {
  color: ColorValue;
  testID: string;
}

/** The action of a `Banner` or `Toast`, underlined in the color of the text around it. */
export function ActionButton({ label, color, onPress, testID }: FeedbackAction & ControlProps) {
  return (
    <Pressable testID={testID} role="button" hitSlop={HIT_SLOP} onPress={onPress} style={getStyle(color)}>
      <Text variant="bodySmallStrong" color={color} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );
}

/** The close button of a `Banner` or `Toast`. */
export function DismissButton({
  label,
  color,
  onPress,
  testID,
}: ControlProps & { label: string; onPress: (event: GestureResponderEvent) => void }) {
  return (
    <Pressable
      testID={testID}
      role="button"
      aria-label={label}
      hitSlop={HIT_SLOP}
      onPress={onPress}
      style={getStyle(color)}
    >
      <CloseIcon size={sizes[24]} color={color as string} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  control: { alignItems: 'center', justifyContent: 'center', borderRadius: radius[8] },
  label: { textDecorationLine: 'underline' },
});
