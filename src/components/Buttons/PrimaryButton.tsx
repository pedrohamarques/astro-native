import React from 'react';

import { getSolidColors } from './utils';
import BaseButtonText from './BaseButtonText';
import type { ButtonProps } from './types';
import BaseButton from './BaseButton';
import { useTheme } from '../../theme';

/**
 * Primary buttons have a colored background.
 *
 *  Use these for the main action in a section or screen. You should display only one primary button at a time.
 *
 */
const PrimaryButton: React.FC<ButtonProps> = ({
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
  const { backgroundColor, textColor } = getSolidColors(theme, intent, Boolean(disabled));
  const baseProps = {
    activityIndicatorColor: textColor,
    borderColor: backgroundColor,
    accessibilityLabel,
    backgroundColor,
    disabled,
    textColor,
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

export default PrimaryButton;
