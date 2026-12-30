import React from 'react';
import { StyleSheet } from 'react-native';
import type { ColorValue, GestureResponderEvent } from 'react-native';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import CloseIcon from '../../icons/CloseIcon';
import { MIN_HIT_SLOP } from '../constants';
import Text from '../Text/Text';
import { getWebTargetStyle } from '../web';
import Pressable from '../Pressable';

export interface FeedbackAction {
  /** Text of the button, such as "Undo" */
  label: string;
  onPress: (event: GestureResponderEvent) => void;
}

const HIT_SLOP = (MIN_HIT_SLOP - sizes[24]) / 2;

/** The outline takes the color of the content, because the focus color of the theme does not show on every background. */
function getStyle() {
  return [styles.control, getWebTargetStyle()];
}

interface ControlProps {
  color: ColorValue;
  testID: string;
}

/** The action of a `Banner` or `Toast`, underlined in the color of the text around it. */
export function ActionButton({ label, color, onPress, testID }: FeedbackAction & ControlProps) {
  return (
    <Pressable testID={testID} role="button" hitSlop={HIT_SLOP} onPress={onPress} focusColor={color} style={getStyle()}>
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
      focusColor={color}
      style={getStyle()}
    >
      <CloseIcon size={sizes[24]} color={color as string} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  control: { alignItems: 'center', justifyContent: 'center', borderRadius: radius[8] },
  label: { textDecorationLine: 'underline' },
});
