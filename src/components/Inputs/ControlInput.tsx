import React, { ComponentRef, useImperativeHandle, useRef, useState } from 'react';
import { TextInput, View, Pressable, StyleSheet } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import FieldFrame from './FieldFrame';
import type { BaseInputProps } from './types';
import useField from './useField';
import { formatRawValueToCurrency, getInputBorderColor, parseCurrencyText } from './utils';
import CircleLessIcon from '../../icons/CircleLessIcon';
import CircleMoreIcon from '../../icons/CircleMoreIcon';
import { useTheme } from '../../theme';
import { getWebTargetStyle } from '../web';
import { useStrings } from '../StringsProvider';

interface ControlInputProps extends Omit<
  BaseInputProps,
  'onChangeText' | 'value' | 'defaultValue' | 'validated' | 'endIcon'
> {
  /** Amount which value will increase or decrease */
  step: number;
  /** Value of a controlled input */
  value?: number;
  /** Value an uncontrolled input starts with. Defaults to `minValue`, or `0`. */
  defaultValue?: number;
  /** Use currency cents when true */
  enableCents?: boolean;
  /** Char to use as decimal separator */
  decimalSeparator?: string;
  /** Char to use as milesimal separator */
  milesimalSeparator?: string;
  /** Limits decrement to be great or equal to provided minValue */
  minValue?: number;
  /** Limits increment to be less or equal to provided maxValue */
  maxValue?: number;
  /** Show validated visual feedback when true */
  validated?: boolean;
  /** Accessible name of the increment button. Defaults to `"Increase"`. */
  incrementLabel?: string;
  /** Accessible name of the decrement button. Defaults to `"Decrease"`. */
  decrementLabel?: string;
  /** Called when the user changes the value, with the raw and the formatted value */
  onValueChange?: (rawValue: number, formattedValue: string) => void;
}

/**
 * These inputs are commonly used for money input data, in contexts that require increasing and decreasing the value in large amounts while still enabling users to type in numbers manually.
 */
function ControlInput({
  ref,
  style,
  step,
  value,
  defaultValue,
  enableCents = false,
  decimalSeparator = ',',
  milesimalSeparator = '.',
  minValue,
  maxValue,
  incrementLabel,
  decrementLabel,
  onFocus,
  onBlur,
  error = '',
  touched = false,
  validated = false,
  disabled = false,
  size = 'medium',
  label,
  onValueChange,
  testID = 'ControlInput.Input',
  helperText,
  startIcon,
  caretHidden = true,
  ...props
}: ControlInputProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const strings = useStrings();
  const theme = useTheme();
  const [hasFocus, setHasFocus] = useState(false);
  const [rawValue, setRawValue] = useControllableState(value, defaultValue ?? minValue ?? 0);
  // Holds what the user has typed while it is still below `minValue`, so that "500" can be typed past a
  // minimum of 100. It is not reported, and leaving the input raises it to the minimum.
  const [draft, setDraft] = useState<number | null>(null);
  // Another value replaces what was being typed.
  const [draftBase, setDraftBase] = useState(rawValue);
  if (draftBase !== rawValue) {
    setDraftBase(rawValue);
    setDraft(null);
  }

  const field = useField({
    size,
    error,
    touched,
    validated,
    disabled,
    helperText,
    hasStartIcon: Boolean(startIcon),
  });
  const { hasError, baseSize } = field;
  const iconSize = baseSize * 2;
  const mainColor = getInputBorderColor(theme, { disabled, hasError, validated, hasFocus });

  const format = (raw: number) =>
    formatRawValueToCurrency({ decimalSeparator, milesimalSeparator, rawValue: raw, enableCents });

  function clamp(next: number) {
    const belowMax = maxValue === undefined ? next : Math.min(next, maxValue);

    return minValue === undefined ? belowMax : Math.max(belowMax, minValue);
  }

  function commit(next: number) {
    setDraft(null);
    if (next === rawValue) return;

    setRawValue(next);
    onValueChange?.(next, format(next));
  }

  function change(offset: number) {
    const changed = (draft ?? rawValue) + offset;
    commit(clamp(enableCents ? Math.round(changed * 100) / 100 : Math.floor(changed)));
  }

  function handleOnChangeText(text: string) {
    const typed = parseCurrencyText(text, enableCents) ?? 0;
    const next = maxValue === undefined ? typed : Math.min(typed, maxValue);

    if (minValue !== undefined && next < minValue) {
      setDraft(next);
    } else {
      commit(next);
    }
  }

  const handleInputFocus: NonNullable<RNTextInputProps['onFocus']> = (event) => {
    setHasFocus(true);
    onFocus?.(event);
  };

  const handleInputBlur: NonNullable<RNTextInputProps['onBlur']> = (event) => {
    setHasFocus(false);
    if (draft !== null) commit(clamp(draft));
    onBlur?.(event);
  };

  const current = draft ?? rawValue;
  // A value past a limit keeps both buttons, which bring it back.
  const controls = [
    {
      name: 'Decrement',
      label: decrementLabel ?? strings.decrease,
      Icon: CircleLessIcon,
      offset: -step,
      limit: minValue,
    },
    {
      name: 'Increment',
      label: incrementLabel ?? strings.increase,
      Icon: CircleMoreIcon,
      offset: step,
      limit: maxValue,
    },
  ].map((control) => ({ ...control, disabled: disabled || current === control.limit }));

  return (
    <FieldFrame
      name="ControlInput"
      field={field}
      style={style}
      containerStyle={[styles.container, { paddingEnd: baseSize }]}
      label={label}
      hasFocus={hasFocus}
      disabled={disabled}
      validated={validated}
      error={error}
      helperText={helperText}
      startIcon={startIcon}
      statusIcon={false}
      onPress={() => inputRef.current?.focus()}
      action={
        <View style={styles.controls} pointerEvents="box-none">
          {controls.map((control) => (
            <Pressable
              key={control.name}
              testID={`ControlInput.${control.name}`}
              role="button"
              aria-label={control.label}
              aria-disabled={control.disabled}
              onPress={() => change(control.offset)}
              disabled={control.disabled}
              hitSlop={8}
              style={[styles.control, getWebTargetStyle()]}
            >
              <control.Icon
                width={iconSize}
                height={iconSize}
                color={control.disabled ? theme.border.disabled : mainColor}
              />
            </Pressable>
          ))}
        </View>
      }
    >
      <TextInput
        aria-label={label}
        {...field.accessibilityProps}
        keyboardType="numeric"
        autoComplete="off"
        {...props}
        caretHidden={caretHidden}
        editable={!disabled}
        value={format(current)}
        testID={testID}
        style={[styles.input, { paddingStart: field.paddingStart, fontSize: baseSize, color: field.inputStyle.color }]}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        ref={inputRef}
        onChangeText={handleOnChangeText}
      />
    </FieldFrame>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    // Leaves room for the buttons.
    marginEnd: 96,
    minWidth: 0,
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
  },
  controls: {
    zIndex: 2,
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    top: 0,
    bottom: 0,
    end: sizes[16],
  },
  control: { alignItems: 'center', justifyContent: 'center' },
});

export default ControlInput;
export type { ControlInputProps };
