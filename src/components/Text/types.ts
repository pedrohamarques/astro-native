import type { ComponentRef, ReactNode, Ref } from 'react';
import type { ColorValue, Text, TextProps } from 'react-native';

interface BaseTextProps extends TextProps {
  ref?: Ref<ComponentRef<typeof Text>>;
  color?: ColorValue;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  children: ReactNode;
}

export type { BaseTextProps };
