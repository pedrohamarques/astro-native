import React, { ReactNode } from 'react';
import { Text } from 'react-native';
import type { ColorValue, TextProps, TextStyle } from 'react-native';

interface BaseTextProps extends TextProps {
  align: 'auto' | 'left' | 'right' | 'center' | 'justify';
  children: ReactNode;
  color: ColorValue;
  textStyle: TextStyle;
}

function BaseText({ color, align, textStyle, style, children, ...props }: BaseTextProps) {
  return (
    <Text {...props} style={[textStyle, { color, textAlign: align }, style]}>
      {children}
    </Text>
  );
}

export default BaseText;
