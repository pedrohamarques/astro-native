import React from 'react';
import { View } from 'react-native';

import { getSolidColors, getIconSize } from './utils';
import type { IconButtonProps } from './types';
import BaseButton from './BaseButton';
import { useTheme } from '../../theme';
import { getIcon } from './utils';

/**
 * Icon buttons can be used for simple microinteractions and commands.
 */
const IconButton: React.FC<IconButtonProps> = ({
  onPress,
  accessibilityLabel = '',
  loading = false,
  intent = 'primary',
  disabled = false,
  size = 'medium',
  testID,
  ...props
}) => {
  const theme = useTheme();
  const { backgroundColor, textColor } = getSolidColors(theme, intent, Boolean(disabled));
  const iconSize = getIconSize(size);
  const Icon = getIcon(props.icon);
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
    fill: false,
    hasIcon: true,
  };

  return (
    <BaseButton {...props} {...baseProps} noHorizontalPadding>
      <View testID="IconButton.Icon">
        <Icon {...iconSize} color={textColor} />
      </View>
    </BaseButton>
  );
};

export default IconButton;
