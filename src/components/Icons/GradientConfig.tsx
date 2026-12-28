import React from 'react';
import { LinearGradient, Stop } from 'react-native-svg';
import { gradients } from '@pedrohalmeida/astro-tokens/native';

import type { GradientID } from './utils';

interface GradientConfigProps {
  gradient: GradientID;
  id: string;
}

function GradientConfig({ gradient, id }: GradientConfigProps) {
  const { colors, locations } = gradients[gradient];

  return (
    <LinearGradient id={id} x1="0" y1="1" x2="1" y2="0">
      {colors.map((color, index) => (
        <Stop key={index} offset={`${locations[index] * 100}%`} stopColor={color} stopOpacity="1" />
      ))}
    </LinearGradient>
  );
}

export default GradientConfig;
