import React, { ComponentRef, useId, useImperativeHandle, useRef, useState } from 'react';
import { Platform, TextInput as RNTextInput, Pressable, StyleSheet, View } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';

import { borders, radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';
import { getFontSize } from '../sizes';

import { getInputBackgroundColor, getInputBorderColor } from './utils';
import InputLabel from './InputLabel';
import InputErrorMessage from './InputErrorMessage';
import InputStatusIcon from './InputStatusIcon';

import type { BaseInputProps } from './types';
import { useTheme } from '../../theme';

interface TextAreaInputProps extends BaseInputProps {
  /** Makes it have fixed, or grow according to given text */
  elastic?: boolean;
}

/**
 *
 * The regular input. Labels appear on the default state and slightly move upwards when the user starts interacting and typing on the component.
 */
function TextAreaInput({
  ref,
  style,
  value,
  defaultValue,
  error = '',
  elastic = false,
  validated = false,
  disabled = false,
  touched = false,
  large = false,
  onBlur,
  onFocus,
  onChangeText,
  label,
  testID = 'TextAreaInput.Input',
  ...props
}: TextAreaInputProps) {
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const theme = useTheme();
  const errorId = useId();
  const [text, setText] = useState(defaultValue ?? '');
  const [hasFocus, setHasFocus] = useState(false);

  const isEmpty = !(value ?? text);
  const hasError = touched && Boolean(error) && !disabled;
  const isValidated = !hasError && !disabled && validated;

  const baseSize = getFontSize(large ? 'large' : 'medium');

  const computedContainerStyles = {
    backgroundColor: getInputBackgroundColor(theme, { disabled }),
    borderColor: getInputBorderColor(theme, { disabled, hasError, validated, hasFocus }),
  };

  const computedInputStyles = {
    paddingStart: baseSize,
    fontSize: baseSize,
    color: theme.text.primary,
    paddingEnd: hasError || isValidated ? sizes[56] : baseSize,
    height: elastic ? undefined : sizes[160],
  };

  const handleInputFocus: NonNullable<RNTextInputProps['onFocus']> = (event) => {
    setHasFocus(true);
    onFocus?.(event);
  };

  const handleInputBlur: NonNullable<RNTextInputProps['onBlur']> = (event) => {
    setHasFocus(false);
    onBlur?.(event);
  };

  function handleOnChangeText(next: string) {
    setText(next);
    onChangeText?.(next);
  }

  return (
    <View testID="TextAreaInput" style={[styles.wrapper, style]}>
      <Pressable
        testID="TextAreaInput.Container"
        // The input is the accessible element. This only widens the area that focuses it.
        accessible={false}
        tabIndex={-1}
        disabled={disabled}
        onPress={() => inputRef.current?.focus()}
        style={[styles.container, computedContainerStyles]}
      >
        <InputLabel
          hasFocus={hasFocus}
          disabled={disabled}
          hasError={hasError}
          validated={validated}
          isEmpty={isEmpty}
          large={large}
          baseSize={baseSize}
          label={label}
        />
        <RNTextInput
          aria-label={label}
          accessibilityHint={hasError ? error : undefined}
          aria-disabled={disabled}
          {...(Platform.OS === 'web' && hasError ? { 'aria-invalid': true, 'aria-describedby': errorId } : {})}
          {...props}
          value={value}
          defaultValue={defaultValue}
          testID={testID}
          editable={!disabled}
          style={[styles.input, computedInputStyles]}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          ref={inputRef}
          multiline={true}
          textAlignVertical="top"
          onChangeText={handleOnChangeText}
        />
        <InputStatusIcon hasError={hasError} isValidated={isValidated} large={large} />
      </Pressable>
      {hasError && <InputErrorMessage id={errorId} error={error} hasError={hasError} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingBottom: 12 },
  container: {
    borderWidth: borders[1],
    borderRadius: radius[8],
  },
  input: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
  },
});

export default TextAreaInput;
export type { TextAreaInputProps };
