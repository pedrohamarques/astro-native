import React from 'react';
import { LinearGradient, Stop } from 'react-native-svg';
import { gradients } from '@pedrohalmeida/astro-tokens/native';

import type { GradientID } from './utils';

interface GradientConfigProps {
  gradient: GradientID;
  id: string;
  /** A view box for the gradient to span. Without it, the gradient spans each shape that uses it. */
  area?: string;
}

/** From the bottom left to the top right. */
function getCoordinates(area?: string) {
  if (!area) return { x1: '0', y1: '1', x2: '1', y2: '0' };

  const [x, y, width, height] = area.split(' ').map(Number) as [number, number, number, number];

  return { gradientUnits: 'userSpaceOnUse' as const, x1: x, y1: y + height, x2: x + width, y2: y };
}

function GradientConfig({ gradient, id, area }: GradientConfigProps) {
  const { colors, locations } = gradients[gradient];

  return (
    <LinearGradient id={id} {...getCoordinates(area)}>
      {colors.map((color, index) => (
        <Stop key={index} offset={`${locations[index] * 100}%`} stopColor={color} stopOpacity="1" />
      ))}
    </LinearGradient>
  );
}

export default GradientConfig;
