import React, { ComponentRef, Ref, useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import type { DimensionValue, ViewProps } from 'react-native';
import { easing, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import useReducedMotion from '../../hooks/useReducedMotion';
import { useTheme } from '../../theme';

export interface SkeletonProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Defaults to `"100%"`, or to the height of a circle. */
  width?: DimensionValue;
  /** Defaults to `16`, or to `48` for a circle. */
  height?: DimensionValue;
  /** Makes a circle, such as the place of an `Avatar`. Its `width` follows its `height`. Defaults to `false`. */
  circle?: boolean;
  /** Name read by screen readers. Without it, they skip the skeleton. */
  accessibilityLabel?: string;
}

/** Time the skeleton takes to fade out, and then to fade back in. */
const FADE_DURATION = 800;
const FADED_OPACITY = 0.6;

/**
 * The shape of content that is still loading, so the layout does not move when it arrives. It stands still when the
 * system asks for reduced motion.
 *
 * Screen readers skip it. Give one skeleton of a group an `accessibilityLabel`, such as "Loading messages".
 */
function Skeleton({ ref, width, height, circle = false, accessibilityLabel, style, ...props }: SkeletonProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const [fade] = useState(() => new Animated.Value(1));
  const diameter = height ?? width ?? sizes[48];
  const size = circle
    ? { width: diameter, height: diameter, borderRadius: radius.full }
    : { width: width ?? '100%', height: height ?? sizes[16], borderRadius: radius[8] };

  useEffect(() => {
    if (reducedMotion) return undefined;

    const [x1, y1, x2, y2] = easing.standard;
    const fadeTo = (toValue: number) =>
      Animated.timing(fade, {
        toValue,
        duration: FADE_DURATION,
        easing: Easing.bezier(x1, y1, x2, y2),
        useNativeDriver: Platform.OS !== 'web',
        // It never ends, and virtualized lists wait for interactions before they render more.
        isInteraction: false,
      });
    const animation = Animated.loop(Animated.sequence([fadeTo(FADED_OPACITY), fadeTo(1)]));

    animation.start();

    return () => {
      animation.stop();
      fade.setValue(1);
    };
  }, [reducedMotion, fade]);

  const accessibility =
    accessibilityLabel === undefined
      ? { 'aria-hidden': true }
      : { accessible: true, role: 'progressbar' as const, 'aria-label': accessibilityLabel };

  return (
    <Animated.View
      ref={ref}
      {...accessibility}
      {...props}
      style={[styles.skeleton, { backgroundColor: theme.background.disabled, opacity: fade }, size, style]}
    />
  );
}

const styles = StyleSheet.create({
  skeleton: { overflow: 'hidden' },
});

export default Skeleton;
