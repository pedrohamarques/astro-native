import React, { ComponentRef, useImperativeHandle, useRef, useState } from 'react';
import { TextInput as RNTextInput, StyleSheet } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import FieldFrame from './FieldFrame';
import type { BaseInputProps } from './types';
import useField from './useField';
import { useTheme } from '../../theme';

interface MaskedInputProps extends BaseInputProps {
  /** A placeholder string generally describing value format */
  placeholder: string;
  /** Hides caret when true, very useful for currency inputs */
  blockCursor?: boolean;
}

/**
 * Inputs that have a specific value structure for certain kinds of data.
 *
 * They need a mask plugin and custom logic to work hence it should be used as a controlled input.
 *
 * To know more about controlled components, check https://reactjs.org/docs/forms.html#controlled-components
 */
function MaskedInput({
  ref,
  style,
  error = '',
  validated = false,
  disabled = false,
  touched = false,
  size = 'medium',
  blockCursor = false,
  onBlur,
  onFocus,
  onChangeText,
  label,
  testID = 'MaskedInput.Input',
  helperText,
  startIcon,
  endIcon,
  ...props
}: MaskedInputProps) {
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const theme = useTheme();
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

  const handleInputFocus: NonNullable<RNTextInputProps['onFocus']> = (event) => {
    setHasFocus(true);
    onFocus?.(event);
  };

  const handleInputBlur: NonNullable<RNTextInputProps['onBlur']> = (event) => {
    setHasFocus(false);
    onBlur?.(event);
  };

  return (
    <FieldFrame
      name="MaskedInput"
      field={field}
      style={style}
      label={label}
      hasFocus={hasFocus}
      disabled={disabled}
      validated={validated}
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
        caretHidden={blockCursor}
        placeholderTextColor={theme.text.secondary}
        testID={testID}
        editable={!disabled}
        style={[styles.input, field.inputStyle]}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        ref={inputRef}
        onChangeText={onChangeText}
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

export default MaskedInput;
export type { MaskedInputProps };
