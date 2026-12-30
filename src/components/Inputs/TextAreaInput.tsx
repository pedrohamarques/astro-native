import React, { ComponentRef, useCallback, useRef, useState } from 'react';
import { TextInput as RNTextInput, StyleSheet } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useInputHandle from '../../hooks/useInputHandle';
import FieldFrame from './FieldFrame';
import type { BaseInputProps } from './types';
import useField from './useField';

interface TextAreaInputProps extends BaseInputProps {
  /** Makes it have fixed, or grow according to given text */
  elastic?: boolean;
  /** Shows the number of characters under the input, out of `maxLength` when it is set. Defaults to `false`. */
  showCount?: boolean;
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
  showCount = false,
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

  const [text, setText] = useState(defaultValue ?? '');
  useInputHandle(
    ref,
    inputRef,
    useCallback(() => setText(''), [])
  );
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
    hasCount: showCount,
  });

  const current = value ?? text;
  const isEmpty = !current;
  const count = props.maxLength === undefined ? `${current.length}` : `${current.length}/${props.maxLength}`;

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
    <FieldFrame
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
      count={showCount ? count : undefined}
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
    </FieldFrame>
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
