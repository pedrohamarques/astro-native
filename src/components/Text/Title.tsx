import React from 'react';
import { textStyles } from '@pedrohalmeida/astro-tokens/native';
import type { TextStyle } from 'react-native';

import { useTheme } from '../../theme';
import type { BaseTextProps } from './types';
import BaseText from './BaseText';

function BaseTitle({
  color,
  align = 'center',
  textStyle,
  children,
  ...props
}: BaseTextProps & { textStyle: TextStyle }) {
  const theme = useTheme();

  return (
    <BaseText {...props} color={color ?? theme.text.primary} align={align} textStyle={textStyle}>
      {children}
    </BaseText>
  );
}

/**
 * Small title
 *
 * - Text style: `headingLarge`
 */
export function TitleSmall({ children, ...props }: BaseTextProps) {
  return (
    <BaseTitle {...props} textStyle={textStyles.headingLarge}>
      {children}
    </BaseTitle>
  );
}

/**
 * Medium title
 *
 * - Text style: `headingExtraLarge`
 */
export function TitleMedium({ children, ...props }: BaseTextProps) {
  return (
    <BaseTitle {...props} textStyle={textStyles.headingExtraLarge}>
      {children}
    </BaseTitle>
  );
}

/**
 * Large title
 *
 * - Text style: `display`
 */
export function TitleLarge({ children, ...props }: BaseTextProps) {
  return (
    <BaseTitle {...props} textStyle={textStyles.display}>
      {children}
    </BaseTitle>
  );
}
