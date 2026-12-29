import React, { ComponentRef, useImperativeHandle, useRef, useState } from 'react';
import { TextInput as RNTextInput, StyleSheet } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import Field from './Field';
import type { BaseInputProps } from './types';
import useField from './useField';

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
  size = 'medium',
  onBlur,
  onFocus,
  onChangeText,
  label,
  testID = 'TextAreaInput.Input',
  helperText,
  startIcon,
  endIcon,
  ...props
}: TextAreaInputProps) {
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const [text, setText] = useState(defaultValue ?? '');
  const [hasFocus, setHasFocus] = useState(false);
  const field = useField({
    size,
    error,
    touched,
    validated,
    disabled,
    helperText,
    hasStartIcon: Boolean(startIcon),
    hasEndIcon: Boolean(endIcon),
  });

  const isEmpty = !(value ?? text);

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
    <Field
      name="TextAreaInput"
      field={field}
      style={style}
      label={label}
      hasFocus={hasFocus}
      disabled={disabled}
      validated={validated}
      isEmpty={isEmpty}
      error={error}
      helperText={helperText}
      startIcon={startIcon}
      endIcon={endIcon}
      onPress={() => inputRef.current?.focus()}
    >
      <RNTextInput
        aria-label={label}
        {...field.accessibilityProps}
        {...props}
        value={value}
        defaultValue={defaultValue}
        testID={testID}
        editable={!disabled}
        style={[styles.input, field.inputStyle, { height: elastic ? undefined : sizes[160] }]}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        ref={inputRef}
        multiline={true}
        textAlignVertical="top"
        onChangeText={handleOnChangeText}
      />
    </Field>
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
  },
});

export default TextAreaInput;
export type { TextAreaInputProps };
