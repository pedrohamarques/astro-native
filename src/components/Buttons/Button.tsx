import React from 'react';
import { StyleSheet, View } from 'react-native';
import { borders, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import { getFontSize } from '../sizes';
import BaseButton from './BaseButton';
import BaseButtonText from './BaseButtonText';
import type { ButtonProps } from './types';
import { getButtonColors, getButtonPadding, getIconSize } from './utils';

/**
 * A button with text, and optionally an icon before or after it.
 *
 * Use one `solid` button for the main action in a section or screen, `subtle` or `outline` for secondary actions,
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
  fill = false,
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
      fill={fill}
      activityIndicatorColor={colors.textColor}
      containerStyle={
        isLink
          ? {}
          : {
              ...getButtonPadding(size, paddingOptions),
              borderRadius: radius.full,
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
            <BaseButtonText size={size} color={textColor} strong={!isLink} style={fill && styles.label}>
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
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: sizes[8] },
  label: { flexShrink: 1 },
});

export default Button;
