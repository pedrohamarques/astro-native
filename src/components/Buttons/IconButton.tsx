import React from 'react';
import { View } from 'react-native';
import { borders, radius } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import BaseButton from './BaseButton';
import type { IconButtonProps } from './types';
import { getButtonColors, getButtonPadding, getIconSize } from './utils';

/**
 * A button that shows only an icon, for simple microinteractions and commands.
 */
function IconButton({
  icon: Icon,
  variant = 'solid',
  intent = 'primary',
  size = 'medium',
  disabled = false,
  ...props
}: IconButtonProps) {
  const theme = useTheme();
  const paddingOptions = { noHorizontalPadding: true, hasIcon: true };
  const colors = getButtonColors(theme, { variant, intent, disabled: Boolean(disabled), pressed: false });

  return (
    <BaseButton
      {...props}
      disabled={disabled}
      activityIndicatorColor={colors.textColor}
      containerStyle={{
        ...getButtonPadding(size, paddingOptions),
        borderRadius: radius.full,
        borderWidth: borders[2],
        backgroundColor: colors.backgroundColor,
        borderColor: colors.borderColor,
      }}
    >
      {() => (
        <View testID="IconButton.Icon">
          <Icon {...getIconSize(size)} color={colors.textColor} />
        </View>
      )}
    </BaseButton>
  );
}

export default IconButton;
