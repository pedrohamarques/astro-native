import { ReactNode } from 'react';
import type { ColorValue, TextProps } from 'react-native';

interface BaseTextProps extends TextProps {
  color?: ColorValue;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  children: ReactNode;
}

export type { BaseTextProps };
