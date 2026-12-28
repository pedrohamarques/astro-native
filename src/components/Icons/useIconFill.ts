import type { ColorValue } from 'react-native';
import type { gradients } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import { getFill } from './utils';

interface IconFillParams {
  gradient?: keyof typeof gradients;
  color?: ColorValue;
  id: string;
}

export default function useIconFill({ gradient, color, id }: IconFillParams): ColorValue {
  const theme = useTheme();

  return getFill({ gradient, color: color ?? theme.text.primary, id });
}
