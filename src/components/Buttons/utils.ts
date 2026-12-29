import { sizes } from '@pedrohalmeida/astro-tokens/native';

import type { Theme } from '../../theme';
import type { ButtonIntent, ButtonSize, ButtonVariant } from './types';
import { getFontSize } from '../sizes';

interface getPropertiesOptionsParam {
  noHorizontalPadding: boolean;
  hasIcon: boolean;
}

const VERTICAL_PADDING = { 'very-small': sizes[4], small: sizes[8], medium: sizes[8], large: sizes[8] };
const NARROW_PADDING = { 'very-small': sizes[4], small: sizes[8], medium: sizes[8], large: sizes[8] };
const HORIZONTAL_PADDING = { 'very-small': sizes[20], small: sizes[24], medium: sizes[48], large: sizes[64] };
const ICON_HORIZONTAL_PADDING = { 'very-small': sizes[12], small: sizes[12], medium: sizes[24], large: sizes[32] };

/**
 * Calculates button padding according to button size and if should have horizontal padding
 * @param size Valid **ButtonSize**
 * @param options Options object
 * @param options.noHorizontalPadding If button should have horizontal padding
 * @param options.hasIcon If button has an Icon
 */
export function getButtonPadding(size: ButtonSize, { noHorizontalPadding, hasIcon }: getPropertiesOptionsParam) {
  const horizontal = noHorizontalPadding ? NARROW_PADDING : hasIcon ? ICON_HORIZONTAL_PADDING : HORIZONTAL_PADDING;

  return { paddingHorizontal: horizontal[size], paddingVertical: VERTICAL_PADDING[size] };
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

  if (variant === 'subtle') {
    const backgroundColor = disabled ? theme.background.disabled : colors.backgroundSubtle;

    return {
      backgroundColor,
      borderColor: backgroundColor,
      textColor: disabled ? theme.text.disabled : colors.foreground,
    };
  }

  const textColor = disabled
    ? theme.text.disabled
    : variant === 'link' && pressed
      ? colors.backgroundPressed
      : colors.foreground;
  const borderColor = variant !== 'outline' ? 'transparent' : disabled ? theme.border.disabled : colors.foreground;

  return { backgroundColor: 'transparent', borderColor, textColor };
}
