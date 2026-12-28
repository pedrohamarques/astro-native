import React from 'react';
import { StyleSheet, View } from 'react-native';
import { borders } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import { getFontSize } from '../sizes';
import BaseButton from './BaseButton';
import BaseButtonText from './BaseButtonText';
import type { ButtonProps } from './types';
import { getBorderRadius, getButtonColors, getButtonPadding, getIconSize } from './utils';

/**
 * A button with text, and optionally an icon before or after it.
 *
 * Use one `solid` button for the main action in a section or screen, `outline` for secondary actions,
 * `ghost` for smaller commands and `link` for menu items and simple interactions.
 */
function Button({
  children,
  variant = 'solid',
  intent = 'primary',
  size = 'medium',
  startIcon: StartIcon,
  endIcon: EndIcon,
  disabled = false,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const isLink = variant === 'link';
  const paddingOptions = { noHorizontalPadding: variant === 'ghost', hasIcon: Boolean(StartIcon || EndIcon) };
  const colors = getButtonColors(theme, { variant, intent, disabled: Boolean(disabled), pressed: false });
  const iconSize = isLink ? { width: getFontSize(size) * 1.5, height: getFontSize(size) * 1.5 } : getIconSize(size);

  return (
    <BaseButton
      {...props}
      disabled={disabled}
      activityIndicatorColor={colors.textColor}
      containerStyle={
        isLink
          ? styles.link
          : {
              ...getButtonPadding(size, paddingOptions),
              borderRadius: getBorderRadius(size, paddingOptions),
              borderWidth: borders[2],
              backgroundColor: colors.backgroundColor,
              borderColor: colors.borderColor,
            }
      }
    >
      {({ pressed }) => {
        const { textColor } = getButtonColors(theme, { variant, intent, disabled: Boolean(disabled), pressed });

        return (
          <View style={styles.row}>
            {StartIcon && (
              <View testID="Button.StartIcon">
                <StartIcon {...iconSize} color={textColor} />
              </View>
            )}
            <BaseButtonText size={size} color={textColor} strong={!isLink}>
              {children}
            </BaseButtonText>
            {EndIcon && (
              <View testID="Button.EndIcon">
                <EndIcon {...iconSize} color={textColor} />
              </View>
            )}
          </View>
        );
      }}
    </BaseButton>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  link: { marginBottom: 0 },
});

export default Button;
