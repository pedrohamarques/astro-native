import React, { ComponentRef, Ref } from 'react';
import { View } from 'react-native';
import type { ViewProps, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import type { TokenStep } from '../types';

/** A step of the `sizes` tokens, or no space. */
export type Space = 0 | TokenStep<keyof typeof sizes>;

export interface SpacingProps {
  padding?: Space;
  paddingHorizontal?: Space;
  paddingVertical?: Space;
  paddingTop?: Space;
  paddingBottom?: Space;
  paddingStart?: Space;
  paddingEnd?: Space;
  margin?: Space;
  marginHorizontal?: Space;
  marginVertical?: Space;
  marginTop?: Space;
  marginBottom?: Space;
  marginStart?: Space;
  marginEnd?: Space;
}

export interface BoxProps extends ViewProps, SpacingProps {
  ref?: Ref<ComponentRef<typeof View>>;
}

export function getSpace(space: Space): number {
  return space === 0 ? 0 : sizes[space];
}

/**
 * A view whose padding and margin are limited to the spacing of the tokens.
 */
function Box({
  padding,
  paddingHorizontal,
  paddingVertical,
  paddingTop,
  paddingBottom,
  paddingStart,
  paddingEnd,
  margin,
  marginHorizontal,
  marginVertical,
  marginTop,
  marginBottom,
  marginStart,
  marginEnd,
  style,
  ...props
}: BoxProps) {
  const spacing: SpacingProps = {
    padding,
    paddingHorizontal,
    paddingVertical,
    paddingTop,
    paddingBottom,
    paddingStart,
    paddingEnd,
    margin,
    marginHorizontal,
    marginVertical,
    marginTop,
    marginBottom,
    marginStart,
    marginEnd,
  };
  const spacingStyle: ViewStyle = Object.fromEntries(
    Object.entries(spacing).flatMap(([name, space]) => (space === undefined ? [] : [[name, getSpace(space)]]))
  );

  return <View {...props} style={[spacingStyle, style]} />;
}

export default Box;
