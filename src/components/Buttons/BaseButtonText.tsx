import React from 'react';
import type { ColorValue, StyleProp, TextStyle } from 'react-native';

import { ButtonSize } from './types';
import Text from '../Text/Text';
import { getTextVariant } from '../sizes';

interface BaseButtonTextProps {
  size?: ButtonSize;
  color: ColorValue;
  strong?: boolean;
  children: string;
  style?: StyleProp<TextStyle>;
}

function BaseButtonText({ size = 'medium', color, strong = true, children, style }: BaseButtonTextProps) {
  return (
    // The large size uses a heading style, but a button label is not a heading.
    <Text role="none" variant={getTextVariant(size, { strong })} color={color} align="center" style={style}>
      {children}
    </Text>
  );
}

export default BaseButtonText;
