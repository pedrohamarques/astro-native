import React from 'react';

import useControllableState from '../../hooks/useControllableState';
import MaskedInput, { MaskedInputProps } from './MaskedInput';
import { formatRawValueToCurrency, parseCurrencyText } from './utils';

interface CurrencyInputProps extends Omit<MaskedInputProps, 'onChangeText' | 'value' | 'defaultValue'> {
  /** Raw value of a controlled input. `null` leaves it empty. */
  value?: number | null;
  /** Raw value an uncontrolled input starts with */
  defaultValue?: number | null;
  /** Use currency cents when true. Defaults to `false`. */
  enableCents?: boolean;
  /** Char to use as decimal separator. Defaults to `,` */
  decimalSeparator?: string;
  /** Char to use as milesimal separator/ Defaults to `.` */
  milesimalSeparator?: string;
  /** Called when the user changes the value, with the raw and the formatted value */
  onValueChange?: (rawValue: number | null, formattedValue: string) => void;
}

function CurrencyInput({
  decimalSeparator = ',',
  milesimalSeparator = '.',
  enableCents = false,
  disabled = false,
  value,
  defaultValue = null,
  onValueChange,
  testID = 'CurrencyInput',
  ...props
}: CurrencyInputProps) {
  const [rawValue, setRawValue] = useControllableState(value, defaultValue);
  const format = (raw: number | null) =>
    raw === null ? '' : formatRawValueToCurrency({ decimalSeparator, milesimalSeparator, rawValue: raw, enableCents });

  function handleOnChangeText(text: string) {
    const next = parseCurrencyText(text, enableCents);
    if (next === rawValue) return;

    setRawValue(next);
    onValueChange?.(next, format(next));
  }

  return (
    <MaskedInput
      autoComplete="off"
      blockCursor
      keyboardType="numeric"
      {...props}
      disabled={disabled}
      value={disabled ? '' : format(rawValue)}
      testID={testID}
      onChangeText={handleOnChangeText}
    />
  );
}

export default CurrencyInput;
export type { CurrencyInputProps };
