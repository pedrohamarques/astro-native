import React from 'react';
import { View } from 'react-native';
import { borders } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import BaseButton from './BaseButton';
import type { IconButtonProps } from './types';
import { getBorderRadius, getButtonColors, getButtonPadding, getIconSize } from './utils';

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
        borderRadius: getBorderRadius(size, paddingOptions),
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
