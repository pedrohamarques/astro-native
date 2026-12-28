import React from 'react';
import { View } from 'react-native';

import { getForegroundColors, getIconSize } from './utils';
import type { IconLabelButtonProps } from './types';
import BaseButtonText from './BaseButtonText';
import BaseButton from './BaseButton';
import { useTheme } from '../../theme';
import { getIcon } from './utils';

/**
 * Outline iconlabel buttons are commonly used in microinteractions and secondary commands. Usage works the same as regular **IconLabelButton**.
 * This component consists of a **OutlineButton** with an icon and some text.
 */
const OutlineIconLabelButton: React.FC<IconLabelButtonProps> = ({
  text,
  onPress,
  accessibilityLabel = '',
  loading = false,
  intent = 'primary',
  disabled = false,
  size = 'medium',
  fill = false,
  testID,
  iconPosition = 'left',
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
    fill,
    hasIcon: true,
  };

  const iconWrapperStyle = {
    marginLeft: iconPosition === 'left' ? 0 : 9,
    marginRight: iconPosition === 'right' ? 0 : 9,
  };

  return (
    <BaseButton {...props} {...baseProps}>
      <View
        style={{
          alignItems: 'center',
          flexDirection: iconPosition === 'left' ? 'row' : 'row-reverse',
        }}
      >
        <View testID="OutlineIconLabelButton.Icon" style={iconWrapperStyle}>
          <Icon {...iconSize} color={textColor} />
        </View>
        <BaseButtonText size={size} color={textColor}>
          {text}
        </BaseButtonText>
      </View>
    </BaseButton>
  );
};

export default OutlineIconLabelButton;
