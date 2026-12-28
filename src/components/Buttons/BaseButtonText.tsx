import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import type { ColorValue } from 'react-native';

import { ButtonSize } from './types';
import { getTextStyle } from '../sizes';

interface BaseButtonTextProps extends TextProps {
  size?: ButtonSize;
  color: ColorValue;
  strong?: boolean;
  children: string;
}

function BaseButtonText({ size = 'medium', color, strong = true, children }: BaseButtonTextProps) {
  return <Text style={[styles.text, { ...getTextStyle(size, { strong }), color }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    alignItems: 'center',
  },
});

export default BaseButtonText;
