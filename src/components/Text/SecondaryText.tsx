import React from 'react';

import { useTheme } from '../../theme';
import { getTextStyle, Size } from '../sizes';
import { BaseTextProps } from './types';
import BaseText from './BaseText';

export interface SecondaryTextProps extends BaseTextProps {
  bold?: boolean;
}

function BaseSecondaryText({
  bold = false,
  color,
  align = 'center',
  size,
  children,
  ...props
}: SecondaryTextProps & { size: Size }) {
  const theme = useTheme();

  return (
    <BaseText
      {...props}
      color={color ?? theme.text.primary}
      align={align}
      textStyle={getTextStyle(size, { strong: bold })}
    >
      {children}
    </BaseText>
  );
}

/**
 * Very small secondary text
 *
 * - Text style: `caption`
 */
export function SecondaryTextVerySmall({ children, ...props }: SecondaryTextProps) {
  return (
    <BaseSecondaryText {...props} size="very-small">
      {children}
    </BaseSecondaryText>
  );
}

/**
 * Small secondary text
 *
 * - Text style: `bodySmall`
 */
export function SecondaryTextSmall({ children, ...props }: SecondaryTextProps) {
  return (
    <BaseSecondaryText {...props} size="small">
      {children}
    </BaseSecondaryText>
  );
}

/**
 * Medium secondary text
 *
 * - Text style: `bodyMedium`
 */
export function SecondaryTextMedium({ children, ...props }: SecondaryTextProps) {
  return (
    <BaseSecondaryText {...props} size="medium">
      {children}
    </BaseSecondaryText>
  );
}

/**
 * Large secondary text
 *
 * - Text style: `bodyExtraLarge`, or `headingMedium` when bold
 */
export function SecondaryTextLarge({ children, ...props }: SecondaryTextProps) {
  return (
    <BaseSecondaryText {...props} size="large">
      {children}
    </BaseSecondaryText>
  );
}
