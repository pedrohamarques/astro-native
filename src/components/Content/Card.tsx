import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import type { ViewStyle } from 'react-native';
import { radius, shadows } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import Box, { BoxProps } from '../Layout/Box';
import type { TokenStep } from '../types';

export interface CardProps extends BoxProps {
  /** A step of the `shadows` tokens, or no shadow. Defaults to `1`. */
  elevation?: 0 | TokenStep<keyof typeof shadows>;
}

function getShadowStyle(elevation: NonNullable<CardProps['elevation']>): ViewStyle | undefined {
  if (elevation === 0) return undefined;

  const shadow = shadows[elevation];

  // Android draws `boxShadow` from version 9 (API 28). Setting both there would draw two shadows.
  return Platform.OS === 'android' && Platform.Version < 28
    ? { elevation: shadow.elevation }
    : { boxShadow: shadow.boxShadow };
}

/**
 * A surface that groups related content. It takes the spacing props of `Box`, and has a `padding` of `16` unless given
 * another.
 */
function Card({ elevation = 1, padding = 16, style, ...props }: CardProps) {
  const theme = useTheme();

  return (
    <Box
      {...props}
      padding={padding}
      style={[styles.card, { backgroundColor: theme.background.elevated }, getShadowStyle(elevation), style]}
    />
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius[16] },
});

export default Card;
