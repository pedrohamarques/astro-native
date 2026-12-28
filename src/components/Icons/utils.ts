import type { ColorValue } from 'react-native';
import type { gradients } from '@pedrohalmeida/astro-tokens/native';

export type GradientID = keyof typeof gradients;

interface getFillParams {
  gradient?: GradientID;
  color: ColorValue;
  id: string;
}

export function getFill({ gradient, color, id }: getFillParams): ColorValue {
  if (gradient) {
    return `url(#${id})`;
  }
  return color;
}
