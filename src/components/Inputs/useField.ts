import { useId } from 'react';
import { Platform } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import { getFontSize } from '../sizes';
import type { InputSize } from './types';

/** Size of the `startIcon` and `endIcon` of a field. */
export const ICON_SIZE = sizes[24];
/** Width of what sits at the end of a field: a status icon or a button. */
export const SLOT_SIZE = sizes[32];

interface UseFieldOptions {
  size: InputSize;
  error: string;
  touched: boolean;
  validated: boolean;
  disabled: boolean;
  helperText?: string;
  hasStartIcon?: boolean;
  hasEndIcon?: boolean;
  /** The field always has something in its slot, such as a button, whatever its status */
  hasAction?: boolean;
  /** The field shows its character count */
  hasCount?: boolean;
}

/**
 * What every field shares: its status, the spacing around its icons and the accessibility props of its input.
 */
export default function useField({
  size,
  error,
  touched,
  validated,
  disabled,
  helperText,
  hasStartIcon = false,
  hasEndIcon = false,
  hasAction = false,
  hasCount = false,
}: UseFieldOptions) {
  const theme = useTheme();
  const id = useId();
  const messageId = `${id}message`;
  const countId = `${id}count`;

  const hasError = touched && Boolean(error) && !disabled;
  const isValidated = !hasError && !disabled && validated;
  const large = size === 'large';
  const baseSize = getFontSize(size);

  const hasSlot = hasAction || hasError || isValidated;
  const endWidth = (hasSlot ? SLOT_SIZE : 0) + (hasEndIcon ? ICON_SIZE : 0) + (hasSlot && hasEndIcon ? sizes[8] : 0);
  const paddingStart = hasStartIcon ? baseSize + ICON_SIZE + sizes[8] : baseSize;
  const paddingEnd = endWidth ? sizes[16] + endWidth + sizes[8] : baseSize;

  const message = (hasError ? error : helperText) || undefined;
  const describedBy = [message && messageId, hasCount && countId].filter(Boolean).join(' ');

  return {
    hasError,
    isValidated,
    large,
    baseSize,
    messageId,
    countId,
    paddingStart,
    inputStyle: {
      paddingStart,
      paddingEnd,
      fontSize: baseSize,
      color: disabled ? theme.text.disabled : theme.text.primary,
    },
    accessibilityProps: {
      accessibilityHint: message,
      'aria-disabled': disabled,
      // The web has no accessibility hint, so point to the message there.
      ...(Platform.OS === 'web' && describedBy ? { 'aria-describedby': describedBy } : {}),
      ...(Platform.OS === 'web' && hasError ? { 'aria-invalid': true } : {}),
    },
  };
}
