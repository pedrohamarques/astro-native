import React, { useState } from 'react';
import type { TextInputProps as RNTextInputProps } from 'react-native';

import useControllableState from '../../hooks/useControllableState';
import { DateFormat, formatDate, getDayNumber, isCompleteDate, maskDate, parseDate } from './date';
import MaskedInput, { MaskedInputProps } from './MaskedInput';
import { useStrings } from '../StringsProvider';

interface DateInputProps extends Omit<
  MaskedInputProps,
  'onChangeText' | 'value' | 'defaultValue' | 'placeholder' | 'blockCursor'
> {
  /** Date of a controlled input. `null` leaves it empty. */
  value?: Date | null;
  /** Date an uncontrolled input starts with */
  defaultValue?: Date | null;
  /** Called when the date changes, with `null` while the text is not a valid date, and with the text */
  onValueChange?: (value: Date | null, text: string) => void;
  /** Order of the day, month and year. Defaults to `"DD/MM/YYYY"`. */
  format?: DateFormat;
  /** Earliest day accepted */
  minDate?: Date;
  /** Latest day accepted */
  maxDate?: Date;
  /**
   * Error shown for a date that does not exist, is unfinished or is out of range. Defaults to
   * `"Enter a valid date"`.
   */
  invalidDateMessage?: string;
  /** Defaults to the `format` */
  placeholder?: string;
}

/**
 * A date typed with digits, which the input separates as `format` says. It reads dates in local time, at the start of
 * the day.
 */
function DateInput({
  value,
  defaultValue = null,
  onValueChange,
  format = 'DD/MM/YYYY',
  minDate,
  maxDate,
  invalidDateMessage,
  placeholder = format,
  error,
  touched,
  disabled = false,
  onFocus,
  onBlur,
  testID = 'DateInput',
  ...props
}: DateInputProps) {
  const strings = useStrings();
  const [date, setDate] = useControllableState(value, defaultValue);
  // What the user has typed, and the date it stood for. Another date replaces the text.
  const [draft, setDraft] = useState<{ text: string; day: number | null } | null>(null);
  const [left, setLeft] = useState(false);

  const dayOf = (next: Date | null) => (next ? getDayNumber(next) : null);
  const text = draft && draft.day === dayOf(date) ? draft.text : date ? formatDate(date, format) : '';

  function parse(next: string) {
    const parsed = parseDate(next, format);
    if (!parsed) return null;

    const day = getDayNumber(parsed);
    const tooEarly = minDate !== undefined && day < getDayNumber(minDate);
    const tooLate = maxDate !== undefined && day > getDayNumber(maxDate);

    return tooEarly || tooLate ? null : parsed;
  }

  // An unfinished date is only wrong once the user has left it.
  const invalid = !disabled && Boolean(text) && !parse(text) && (isCompleteDate(text) || left);

  function handleChangeText(typed: string) {
    const nextText = maskDate(typed, format);
    const next = parse(nextText);

    setDraft({ text: nextText, day: dayOf(next) });
    if (dayOf(next) === dayOf(date)) return;

    setDate(next);
    onValueChange?.(next, nextText);
  }

  const handleFocus: NonNullable<RNTextInputProps['onFocus']> = (event) => {
    setLeft(false);
    onFocus?.(event);
  };

  const handleBlur: NonNullable<RNTextInputProps['onBlur']> = (event) => {
    setLeft(true);
    onBlur?.(event);
  };

  return (
    <MaskedInput
      autoComplete="off"
      inputMode="numeric"
      {...props}
      placeholder={placeholder}
      disabled={disabled}
      error={invalid ? (invalidDateMessage ?? strings.invalidDate) : error}
      touched={invalid || touched}
      value={text}
      testID={testID}
      onChangeText={handleChangeText}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  );
}

export default DateInput;
export type { DateInputProps };
