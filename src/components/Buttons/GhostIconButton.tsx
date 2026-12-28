import React from 'react';
import { View } from 'react-native';

import { getForegroundColors, getIconSize } from './utils';
import type { IconButtonProps } from './types';
import BaseButton from './BaseButton';
import { useTheme } from '../../theme';
import { getIcon } from './utils';

/**
 * Ghost icon buttons can be used for simple microinteractions and commands.
 */
const GhostIconButton: React.FC<IconButtonProps> = ({
  onPress,
  accessibilityLabel = '',
  loading = false,
  intent = 'primary',
  disabled = false,
  size = 'medium',
  testID,
  ...props
}) => {
  const backgroundColor = 'transparent';
  const theme = useTheme();
  const { textColor } = getForegroundColors(theme, intent, Boolean(disabled));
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
      <View testID="GhostIconButton.Icon">
        <Icon {...iconSize} color={textColor} />
      </View>
    </BaseButton>
  );
};

export default GhostIconButton;
