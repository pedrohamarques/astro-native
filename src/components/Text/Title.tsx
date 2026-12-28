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
  level,
  children,
  ...props
}: BaseTextProps & { textStyle: TextStyle; level: 1 | 2 | 3 }) {
  const theme = useTheme();

  return (
    <BaseText
      role="heading"
      // Sets the heading level on the web. React Native does not type it.
      {...({ 'aria-level': level } as object)}
      {...props}
      color={color ?? theme.text.primary}
      align={align}
      textStyle={textStyle}
    >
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
    <BaseTitle {...props} textStyle={textStyles.headingLarge} level={3}>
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
    <BaseTitle {...props} textStyle={textStyles.headingExtraLarge} level={2}>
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
    <BaseTitle {...props} textStyle={textStyles.display} level={1}>
      {children}
    </BaseTitle>
  );
}
