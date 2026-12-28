import type { Theme } from '../../theme';
import type { ButtonIntent, ButtonSize, ButtonVariant } from './types';
import { getFontSize } from '../sizes';

interface getPropertiesOptionsParam {
  noHorizontalPadding: boolean;
  hasIcon: boolean;
}

/**
 * Calculates button padding according to button size and if should have horizontal padding
 * @param size Valid **ButtonSize**
 * @param options Options object
 * @param options.noHorizontalPadding If button should have horizontal padding
 * @param options.hasIcon If button has an Icon
 */
export function getButtonPadding(size: ButtonSize, options: getPropertiesOptionsParam) {
  const { noHorizontalPadding, hasIcon } = options;
  const noHorizontalPaddingValues = {
    'very-small': 4,
    small: 8,
    medium: 8,
    large: 8,
  };
  const regularHorizontalPadding = {
    'very-small': 20,
    small: 26,
    medium: 46,
    large: 64,
  };
  const regularVerticalPadding = {
    'very-small': 4,
    small: 8,
    medium: 8,
    large: 8,
  };

  if (noHorizontalPadding) {
    return { paddingHorizontal: noHorizontalPaddingValues[size], paddingVertical: regularVerticalPadding[size] };
  }

  return {
    paddingHorizontal: regularHorizontalPadding[size] / (hasIcon ? 2 : 1),
    paddingVertical: regularVerticalPadding[size],
  };
}

/**
 * Calculates button icon width and height according to button size
 * @param buttonSize Valid **ButtonSize**
 */
export function getIconSize(buttonSize: ButtonSize): { width: number; height: number } {
  const size = getFontSize(buttonSize) * 2;

  return { width: size, height: size };
}

/**
 * Calculates button borderRadius according to button size
 * @param buttonSize Valid **ButtonSize**
 * @param options Options object
 * @param options.noHorizontalPadding If button should have horizontal padding
 * @param options.hasIcon If button has an Icon
 */
export function getBorderRadius(size: ButtonSize, options: getPropertiesOptionsParam): number {
  const padding = getButtonPadding(size, options).paddingVertical;
  const fontSize = getFontSize(size);

  if (options.noHorizontalPadding) {
    return padding + fontSize * 2;
  }

  return padding + fontSize;
}

/**
 * Returns the theme colors of a button intent
 */
export function getIntentColors(theme: Theme, intent: ButtonIntent) {
  return intent === 'primary' ? theme.action : theme.action[intent];
}

interface ButtonColorOptions {
  variant: ButtonVariant;
  intent: ButtonIntent;
  disabled: boolean;
  pressed: boolean;
}

/**
 * Colors of a button, according to its variant and state
 */
export function getButtonColors(theme: Theme, { variant, intent, disabled, pressed }: ButtonColorOptions) {
  const colors = getIntentColors(theme, intent);

  if (variant === 'solid') {
    const backgroundColor = disabled ? theme.background.disabled : colors.background;

    return { backgroundColor, borderColor: backgroundColor, textColor: disabled ? theme.text.disabled : colors.text };
  }

  const textColor = disabled
    ? theme.text.disabled
    : variant === 'link' && pressed
      ? colors.backgroundPressed
      : colors.foreground;
  const borderColor = variant !== 'outline' ? 'transparent' : disabled ? theme.border.disabled : colors.foreground;

  return { backgroundColor: 'transparent', borderColor, textColor };
}
