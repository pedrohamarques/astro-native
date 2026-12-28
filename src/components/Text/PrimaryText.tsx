import React from 'react';

import { useTheme } from '../../theme';
import { getTextStyle, Size } from '../sizes';
import { BaseTextProps } from './types';
import BaseText from './BaseText';

export interface PrimaryTextProps extends BaseTextProps {
  semiBold?: boolean;
  bold?: boolean;
}

function BasePrimaryText({
  semiBold = false,
  bold = false,
  color,
  align = 'center',
  size,
  children,
  ...props
}: PrimaryTextProps & { size: Size }) {
  const theme = useTheme();

  return (
    <BaseText
      {...props}
      color={color ?? theme.text.primary}
      align={align}
      textStyle={getTextStyle(size, { strong: bold || semiBold })}
    >
      {children}
    </BaseText>
  );
}

/**
 * Very small primary text
 *
 * - Text style: `caption`
 */
export function PrimaryTextVerySmall({ children, ...props }: PrimaryTextProps) {
  return (
    <BasePrimaryText {...props} size="very-small">
      {children}
    </BasePrimaryText>
  );
}

/**
 * Small primary text
 *
 * - Text style: `bodySmall`
 */
export function PrimaryTextSmall({ children, ...props }: PrimaryTextProps) {
  return (
    <BasePrimaryText {...props} size="small">
      {children}
    </BasePrimaryText>
  );
}

/**
 * Medium primary text
 *
 * - Text style: `bodyMedium`
 */
export function PrimaryTextMedium({ children, ...props }: PrimaryTextProps) {
  return (
    <BasePrimaryText {...props} size="medium">
      {children}
    </BasePrimaryText>
  );
}

/**
 * Large primary text
 *
 * - Text style: `bodyExtraLarge`, or `headingMedium` when bold
 */
export function PrimaryTextLarge({ children, ...props }: PrimaryTextProps) {
  return (
    <BasePrimaryText {...props} size="large">
      {children}
    </BasePrimaryText>
  );
}
