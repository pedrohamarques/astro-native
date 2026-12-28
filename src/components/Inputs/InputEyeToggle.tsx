import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import EyeClosedIcon from '../../icons/EyeClosedIcon';
import EyeOpenIcon from '../../icons/EyeOpenIcon';
import { getInputBorderColor } from './utils';
import { useTheme } from '../../theme';
import { getWebTargetStyle } from '../web';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

interface InputEyeToggleProps {
  hasError?: boolean;
  hasFocus?: boolean;
  visible: boolean;
  onPress: () => void;
  large: boolean;
  accessibilityLabel: string;
}

function InputEyeToggle({
  hasError = false,
  hasFocus = false,
  visible,
  onPress,
  large,
  accessibilityLabel,
}: InputEyeToggleProps) {
  const theme = useTheme();
  const iconProps = {
    color: getInputBorderColor(theme, { disabled: false, hasError, hasFocus, validated: false }),
    width: 32,
    height: 32,
  };

  if (visible) {
    return (
      <Pressable
        testID="InputEyeToggle.EyeOpen"
        role="button"
        aria-label={accessibilityLabel}
        onPress={onPress}
        hitSlop={10}
        style={[styles.iconView, getWebTargetStyle(), { top: large ? sizes[16] : sizes[12] }]}
      >
        <EyeOpenIcon {...iconProps} />
      </Pressable>
    );
  }

  return (
    <Pressable
      testID="InputEyeToggle.EyeClosed"
      role="button"
      aria-label={accessibilityLabel}
      onPress={onPress}
      hitSlop={10}
      style={[styles.iconView, getWebTargetStyle(), { top: large ? sizes[16] : sizes[12] }]}
    >
      <EyeClosedIcon {...iconProps} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  iconView: {
    position: 'absolute',
    end: sizes[16],
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});

export default InputEyeToggle;
