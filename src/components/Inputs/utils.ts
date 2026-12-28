import type { Theme } from '../../theme';

const LABEL_FONT_SIZE = 12;
const LABEL_FONT_SIZE_LARGE = 16;

const LABEL_FOCUS_POSITION = 6;
const LABEL_BLUR_POSITION = 16;
const LABEL_FOCUS_POSITION_LARGE = 8;
const LABEL_BLUR_POSITION_LARGE = 18;

interface InputStatus {
  disabled: boolean;
  hasError: boolean;
  validated: boolean;
  hasFocus: boolean;
}

/**
 * Calculates input border color based on input status
 */
export function getInputBorderColor(theme: Theme, status: InputStatus) {
  if (status.disabled) return theme.border.disabled;
  if (status.hasError) return theme.feedback.danger.text;
  if (status.validated) return theme.feedback.success.text;
  if (status.hasFocus) return theme.border.focus;
  return theme.border.strong;
}

/**
 * Calculates input label color based on input status
 */
export function getInputLabelColor(theme: Theme, status: InputStatus) {
  if (status.disabled) return theme.text.disabled;
  if (status.hasError) return theme.feedback.danger.text;
  if (status.validated) return theme.feedback.success.text;
  if (status.hasFocus) return theme.action.foreground;
  return theme.text.secondary;
}

/**
 *  Calculates input background color based on input status
 */
export function getInputBackgroundColor(theme: Theme, { disabled }: { disabled: boolean }) {
  return disabled ? theme.background.disabled : theme.background.default;
}

/**
 * Calculates input label position based on status and size
 */
export function getLabelPosition({ expandLabel, large }: { expandLabel: boolean; large: boolean }) {
  if (large) {
    return expandLabel ? LABEL_BLUR_POSITION_LARGE : LABEL_FOCUS_POSITION_LARGE;
  }
  return expandLabel ? LABEL_BLUR_POSITION : LABEL_FOCUS_POSITION;
}

/**
 * Calculate input label font size based on input status and size
 */
export function getInputLabelFontSize({
  expandLabel,
  large,
  baseSize,
}: {
  expandLabel: boolean;
  large: boolean;
  baseSize: number;
}) {
  if (expandLabel) {
    return baseSize;
  }

  return large ? LABEL_FONT_SIZE_LARGE : LABEL_FONT_SIZE;
}

interface FormatRawValueToCurrencyParams {
  /** Char to be used as decimal separator */
  decimalSeparator: string;
  /** Char to be used as milesimal separator */
  milesimalSeparator: string;
  /** Raw value*/
  rawValue: number;
  /** Use float number when set to true */
  enableCents: boolean;
}

/**
 * Formats a number to a string in currency format
 */
export function formatRawValueToCurrency({
  decimalSeparator,
  milesimalSeparator,
  rawValue,
  enableCents,
}: FormatRawValueToCurrencyParams) {
  // Work in whole cents, so that 0.999 carries into the integer part instead of becoming "0,1.00".
  const units = enableCents ? Math.round(Math.abs(rawValue) * 100) : Math.floor(Math.abs(rawValue));
  const integerDigits = String(enableCents ? Math.floor(units / 100) : units);
  const integer = integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, () => milesimalSeparator);
  const decimals = enableCents ? `${decimalSeparator}${String(units % 100).padStart(2, '0')}` : '';
  const sign = rawValue < 0 && units > 0 ? '-' : '';

  return `${sign}${integer}${decimals}`;
}

/**
 * Reads the number typed into a currency field. Returns `null` when it holds no digits.
 */
export function parseCurrencyText(text: string, enableCents: boolean) {
  const digits = text.replace(/\D/g, '').slice(0, enableCents ? 13 : 11);

  if (!digits) return null;

  return enableCents ? Number(digits) / 100 : Number(digits);
}
