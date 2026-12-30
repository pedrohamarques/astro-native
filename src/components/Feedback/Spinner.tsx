import React, { ComponentRef, Ref } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import type { ColorValue, ViewProps } from 'react-native';
import { borders, radius } from '@pedrohalmeida/astro-tokens/native';

import useReducedMotion from '../../hooks/useReducedMotion';
import { useTheme } from '../../theme';
import { useStrings } from '../StringsProvider';

export interface SpinnerProps extends ViewProps {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Defaults to `"small"`. */
  size?: 'small' | 'large';
  /** Defaults to the action color of the theme. */
  color?: ColorValue;
  /** Name read by screen readers. Defaults to `"Loading"`. */
  accessibilityLabel?: string;
}

/** The sizes of the system activity indicator. */
const DIAMETERS = { small: 20, large: 36 };

/**
 * Shows that something is loading, when its progress is not known. It stands still when the system asks for reduced
 * motion.
 */
function Spinner({ ref, size = 'small', color, accessibilityLabel, style, ...props }: SpinnerProps) {
  const strings = useStrings();
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const spinnerColor = color ?? theme.action.foreground;
  const accessibility = {
    accessible: true,
    role: 'progressbar' as const,
    'aria-label': accessibilityLabel ?? strings.loading,
  };

  if (reducedMotion) {
    const diameter = DIAMETERS[size];

    return (
      <View
        ref={ref}
        {...accessibility}
        {...props}
        style={[
          styles.still,
          { width: diameter, height: diameter, borderColor: spinnerColor, borderTopColor: 'transparent' },
          style,
        ]}
      />
    );
  }

  return (
    <ActivityIndicator
      ref={ref as Ref<ComponentRef<typeof ActivityIndicator>>}
      {...accessibility}
      {...props}
      size={size}
      color={spinnerColor}
      style={style}
    />
  );
}

const styles = StyleSheet.create({
  still: { borderWidth: borders[2], borderRadius: radius.full },
});

export default Spinner;
