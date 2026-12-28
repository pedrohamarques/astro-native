import React, { ComponentRef, useId, useImperativeHandle, useRef, useState } from 'react';
import { Platform, TextInput, View, Pressable, StyleSheet } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { borders, radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import { getFontSize } from '../sizes';
import InputLabel from './InputLabel';
import type { BaseInputProps } from './types';
import InputErrorMessage from './InputErrorMessage';
import { formatRawValueToCurrency, getInputBackgroundColor, getInputBorderColor, parseCurrencyText } from './utils';
import CircleLessIcon from '../../icons/CircleLessIcon';
import CircleMoreIcon from '../../icons/CircleMoreIcon';
import { useTheme } from '../../theme';
import { getWebTargetStyle } from '../web';

interface ControlInputProps extends Omit<BaseInputProps, 'onChangeText' | 'value' | 'defaultValue' | 'validated'> {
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
  incrementLabel = 'Increase',
  decrementLabel = 'Decrease',
  onFocus,
  onBlur,
  error = '',
  touched = false,
  validated = false,
  disabled = false,
  large = false,
  label,
  onValueChange,
  testID = 'ControlInput.Input',
  caretHidden = true,
  ...props
}: ControlInputProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const theme = useTheme();
  const errorId = useId();
  const [hasFocus, setHasFocus] = useState(false);
  const [rawValue, setRawValue] = useControllableState(value, defaultValue ?? minValue ?? 0);
  // Holds what the user has typed while it is still below `minValue`, so that "500" can be typed past a
  // minimum of 100. It is not reported, and leaving the input raises it to the minimum.
  const [draft, setDraft] = useState<number | null>(null);

  const hasError = touched && Boolean(error) && !disabled;
  const baseSize = getFontSize(large ? 'large' : 'medium');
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
    setHasFocus(true);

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

  const controls = [
    { testID: 'ControlInput.Decrement', label: decrementLabel, Icon: CircleLessIcon, offset: -step },
    { testID: 'ControlInput.Increment', label: incrementLabel, Icon: CircleMoreIcon, offset: step },
  ];

  return (
    <View testID="ControlInput" style={[styles.wrapper, style]}>
      <View>
        <Pressable
          testID="ControlInput.Container"
          // The input is the accessible element. This only widens the area that focuses it.
          accessible={false}
          tabIndex={-1}
          onPress={() => inputRef.current?.focus()}
          style={[
            styles.container,
            {
              backgroundColor: getInputBackgroundColor(theme, { disabled }),
              borderColor: mainColor,
              paddingEnd: baseSize,
            },
          ]}
          disabled={disabled}
        >
          <InputLabel
            isEmpty={disabled}
            hasFocus={hasFocus}
            disabled={disabled}
            hasError={hasError}
            validated={validated}
            large={large}
            baseSize={baseSize}
            label={label}
          />
          <TextInput
            aria-label={label}
            accessibilityHint={hasError ? error : undefined}
            aria-disabled={disabled}
            {...(Platform.OS === 'web' && hasError ? { 'aria-invalid': true, 'aria-describedby': errorId } : {})}
            keyboardType="numeric"
            autoComplete="off"
            {...props}
            caretHidden={caretHidden}
            editable={!disabled}
            value={disabled ? '' : format(draft ?? rawValue)}
            testID={testID}
            style={[styles.input, { paddingStart: baseSize, fontSize: baseSize, color: theme.text.primary }]}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            ref={inputRef}
            onChangeText={handleOnChangeText}
          />
        </Pressable>
        {/* Outside the container, so screen readers and the keyboard reach the buttons. */}
        <View style={styles.controls} pointerEvents="box-none">
          {controls.map((control) => (
            <Pressable
              key={control.testID}
              testID={control.testID}
              role="button"
              aria-label={control.label}
              aria-disabled={disabled}
              onPress={() => change(control.offset)}
              disabled={disabled}
              hitSlop={8}
              style={[styles.control, getWebTargetStyle()]}
            >
              <control.Icon width={iconSize} height={iconSize} color={mainColor} />
            </Pressable>
          ))}
        </View>
      </View>
      <InputErrorMessage id={errorId} error={error} hasError={hasError} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingBottom: 22 },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: borders[1],
    borderRadius: radius[8],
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
