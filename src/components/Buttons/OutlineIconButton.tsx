import React from 'react';
import { View } from 'react-native';

import { getForegroundColors, getIconSize } from './utils';
import type { IconButtonProps } from './types';
import BaseButton from './BaseButton';
import { useTheme } from '../../theme';
import { getIcon } from './utils';

/**
 * Outline icon buttons can be used for simple microinteractions and commands.
 */
const OutlineIconButton: React.FC<IconButtonProps> = ({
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
  const { borderColor, textColor } = getForegroundColors(theme, intent, Boolean(disabled));
  const iconSize = getIconSize(size);
  const Icon = getIcon(props.icon);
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
    fill: false,
    hasIcon: true,
  };

  return (
    <BaseButton {...props} {...baseProps} noHorizontalPadding>
      <View testID="OutlineIconButton.Icon">
        <Icon {...iconSize} color={textColor} />
      </View>
    </BaseButton>
  );
};

export default OutlineIconButton;
