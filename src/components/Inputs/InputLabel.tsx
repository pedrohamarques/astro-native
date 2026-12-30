import React, { useEffect, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text } from 'react-native';

import useReducedMotion from '../../hooks/useReducedMotion';
import { durations, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';
import { getInputLabelColor, getInputLabelFontSize, getLabelPosition, getInputBackgroundColor } from './utils';
import { useTheme } from '../../theme';

interface InputLabelProps {
  hasFocus: boolean;
  disabled: boolean;
  hasError: boolean;
  validated: boolean;
  isEmpty?: boolean;
  large: boolean;
  baseSize: number;
  /** Where the label starts. Defaults to `baseSize`. */
  start?: number;
  label: string;
  disableAnimation?: boolean;
}

function InputLabel({
  hasFocus,
  disabled,
  hasError,
  validated,
  isEmpty = false,
  large,
  baseSize,
  start = baseSize,
  label,
  disableAnimation = false,
}: InputLabelProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const expandLabel = !disableAnimation && !hasFocus && isEmpty;
  const position = getLabelPosition({ expandLabel, large });
  const [labelAnim] = useState(() => new Animated.Value(position));
  const shownPosition = useRef(position);

  // Not the library's `Text`: the label grows and shrinks, so it cannot take the line height of a variant.
  const computedTextStyles = {
    fontSize: getInputLabelFontSize({ expandLabel, large, baseSize }),
    color: getInputLabelColor(theme, { disabled, hasError, validated, hasFocus }),
  };

  const computedLabelContainerStyles = {
    backgroundColor: getInputBackgroundColor(theme, { disabled }),
    top: large ? -8 : -6,
    start,
  };

  useEffect(() => {
    // The label starts in place, so there is nothing to move until the position changes.
    if (shownPosition.current === position) return;
    shownPosition.current = position;
    labelAnim.stopAnimation();

    if (reducedMotion || disableAnimation) {
      labelAnim.setValue(position);
    } else {
      Animated.timing(labelAnim, {
        useNativeDriver: Platform.OS !== 'web',
        duration: durations[200],
        toValue: position,
      }).start();
    }
  }, [position, reducedMotion, disableAnimation, labelAnim]);

  return (
    <Animated.View
      testID="InputLabel"
      aria-hidden
      pointerEvents="none"
      style={[styles.labelContainer, { transform: [{ translateY: labelAnim }] }, computedLabelContainerStyles]}
    >
      <Text numberOfLines={1} style={[styles.label, computedTextStyles]}>
        {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  labelContainer: {
    position: 'absolute',
    overflow: 'hidden',
    start: 0,
    paddingTop: sizes[8],
    paddingBottom: sizes[4],
  },
  label: {
    fontFamily: textStyles.captionStrong.fontFamily,
  },
});

export default InputLabel;
