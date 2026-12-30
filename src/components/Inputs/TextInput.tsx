import React, { ComponentRef, useCallback, useRef, useState } from 'react';
import { TextInput as RNTextInput, StyleSheet } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useInputHandle from '../../hooks/useInputHandle';
import FieldFrame from './FieldFrame';
import type { BaseInputProps } from './types';
import useField from './useField';
import InputEyeToggle from './InputEyeToggle';
import { useStrings } from '../StringsProvider';

interface TextInputProps extends BaseInputProps {
  /** Behaves as a password input when true */
  password?: boolean;
  /** Accessible name of the button that reveals a password. Defaults to `"Show password"`. */
  showPasswordLabel?: string;
  /** Accessible name of the button that hides a password. Defaults to `"Hide password"`. */
  hidePasswordLabel?: string;
}

/**
 *
 * The regular input. Labels appear on the default state and slightly move upwards when the user starts interacting and typing on the component.
 */
function TextInput({
  ref,
  style,
  error = '',
  password = false,
  showPasswordLabel,
  hidePasswordLabel,
  secureTextEntry,
  validated = false,
  disabled = false,
  touched = false,
  size = 'medium',
  value,
  defaultValue,
  onBlur,
  onFocus,
  onChangeText,
  label,
  testID = 'TextInput.Input',
  helperText,
  startIcon,
  endIcon,
  ...props
}: TextInputProps) {
  const strings = useStrings();
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);

  // Only whether it is empty: storing the text would re-render on every keystroke.
  const [hasText, setHasText] = useState(Boolean(defaultValue));
  useInputHandle(
    ref,
    inputRef,
    useCallback(() => setHasText(false), [])
  );
  const [hasFocus, setHasFocus] = useState(false);
  const [hidden, setHidden] = useState(true);
  const field = useField({
    size,
    error,
    touched,
    validated,
    disabled,
    helperText,
    hasStartIcon: Boolean(startIcon),
    hasEndIcon: Boolean(endIcon),
    hasAction: password,
  });

  const isEmpty = value === undefined ? !hasText : !value;

  const handleInputFocus: NonNullable<RNTextInputProps['onFocus']> = (event) => {
    setHasFocus(true);
    onFocus?.(event);
  };

  const handleInputBlur: NonNullable<RNTextInputProps['onBlur']> = (event) => {
    setHasFocus(false);
    onBlur?.(event);
  };

  function handleOnChangeText(next: string) {
    setHasText(next !== '');
    onChangeText?.(next);
  }

  return (
    <FieldFrame
      name="TextInput"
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
      action={
        password && (
          <InputEyeToggle
            hasError={field.hasError}
            hasFocus={hasFocus}
            large={field.large}
            visible={hidden}
            accessibilityLabel={
              hidden ? (showPasswordLabel ?? strings.showPassword) : (hidePasswordLabel ?? strings.hidePassword)
            }
            onPress={() => setHidden((current) => !current)}
          />
        )
      }
    >
      <RNTextInput
        aria-label={label}
        {...field.accessibilityProps}
        {...props}
        value={value}
        defaultValue={defaultValue}
        secureTextEntry={password ? hidden : secureTextEntry}
        testID={testID}
        editable={!disabled}
        style={[styles.input, field.inputStyle]}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        ref={inputRef}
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
    flexGrow: 1,
    margin: 0,
    zIndex: 1,
  },
});

export default TextInput;
export type { TextInputProps };
