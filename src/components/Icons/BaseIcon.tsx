import React, { ReactNode } from 'react';
import { Pressable } from 'react-native';
import Svg, { Defs } from 'react-native-svg';

import type { IconProps } from './types';
import GradientConfig from './GradientConfig';

import type { HitSlop } from '../types';
import { getFixedHitSlop } from '../utils';
import { getWebTargetStyle } from '../web';

interface BaseIconProps extends IconProps {
  children: ReactNode;
  viewBox?: string;
  id: string;
  /** A view box for the gradient to span, in place of each shape's own box */
  gradientArea?: string;
}

/** Turns numeric strings into numbers and leaves lengths such as `"100%"` alone. */
function toLength(value: number | string) {
  return Number.isNaN(Number(value)) ? value : Number(value);
}

function BaseIcon({
  ref,
  viewBox = '0 0 32 32',
  height = 32,
  width = 32,
  children,
  gradient,
  gradientArea,
  id,
  size,
  style,
  onPress,
  hitSlop,
  testID,
  accessibilityLabel,
  'aria-label': ariaLabel,
  ...props
}: BaseIconProps) {
  const sizeProps = {
    width: toLength(size ?? width),
    height: toLength(size ?? height),
  };
  const label = ariaLabel ?? accessibilityLabel;
  const content = (
    <>
      {gradient && (
        <Defs>
          <GradientConfig gradient={gradient} id={id} area={gradientArea} />
        </Defs>
      )}
      {children}
    </>
  );

  if (onPress) {
    const fixedHitSlop =
      typeof sizeProps.width === 'number' && typeof sizeProps.height === 'number'
        ? getFixedHitSlop({ width: sizeProps.width, height: sizeProps.height })
        : undefined;
    const newHitSlop: HitSlop | undefined = typeof hitSlop === 'undefined' ? fixedHitSlop : hitSlop;

    return (
      <Pressable
        role="button"
        aria-label={label}
        onPress={onPress}
        hitSlop={newHitSlop}
        testID={testID}
        style={[getWebTargetStyle(), { alignItems: 'center', justifyContent: 'center' }]}
      >
        <Svg ref={ref} {...sizeProps} viewBox={viewBox} style={style} {...props}>
          {content}
        </Svg>
      </Pressable>
    );
  }

  // Icons without a name are decoration, so screen readers skip them.
  const accessibility = label
    ? { role: 'img' as const, 'aria-label': label, accessible: true }
    : { 'aria-hidden': true };

  return (
    <Svg ref={ref} {...sizeProps} viewBox={viewBox} style={style} {...accessibility} {...props} testID={testID}>
      {content}
    </Svg>
  );
}

export default BaseIcon;
