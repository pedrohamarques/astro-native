import React, { ReactNode } from 'react';
import { Text } from 'react-native';
import type { ColorValue, StyleProp, TextProps, TextStyle } from 'react-native';

interface BaseTextProps extends TextProps {
  align: 'auto' | 'left' | 'right' | 'center' | 'justify';
  children: ReactNode;
  color: ColorValue;
  textStyle: TextStyle;
}

function BaseText({ color, align, textStyle, children, ...props }: BaseTextProps) {
  const style: StyleProp<TextStyle> = {
    ...textStyle,
    ...(props.style as object),
    color,
    textAlign: align,
    fontFamily: textStyle.fontFamily,
    fontSize: textStyle.fontSize,
  };

  return (
    <Text {...props} style={style}>
      {children}
    </Text>
  );
}

export default BaseText;
