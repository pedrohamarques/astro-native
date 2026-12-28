import React from 'react';

import BaseButtonText from './BaseButtonText';
import { getForegroundColors } from './utils';
import type { ButtonProps } from './types';
import BaseButton from './BaseButton';
import { useTheme } from '../../theme';

/**
 * Outline buttons can be used as secondary roles. Secondary buttons present secondary actions when there's already a primary action in the same section or screen.
 */
const OutlineButton: React.FC<ButtonProps> = ({
  text,
  onPress,
  accessibilityLabel = '',
  loading = false,
  intent = 'primary',
  disabled = false,
  size = 'medium',
  fill = false,
  testID,
  ...props
}) => {
  const theme = useTheme();
  const { borderColor, textColor } = getForegroundColors(theme, intent, Boolean(disabled));
  const baseProps = {
    activityIndicatorColor: textColor,
    backgroundColor: 'transparent',
    borderColor,
    textColor,
    accessibilityLabel,
    disabled,
    loading,
    onPress,
    testID,
    size,
    fill,
  };

  return (
    <BaseButton {...props} {...baseProps}>
      <BaseButtonText size={size} color={textColor}>
        {text}
      </BaseButtonText>
    </BaseButton>
  );
};

export default OutlineButton;
