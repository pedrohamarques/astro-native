import React, { ComponentRef, useId, useImperativeHandle, useRef, useState } from 'react';
import { Platform, TextInput as RNTextInput, StyleSheet, View } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { borders, radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import { getInputBackgroundColor, getInputBorderColor } from './utils';
import type { BaseInputProps } from './types';
import { getFontSize } from '../sizes';
import InputLabel from './InputLabel';
import InputErrorMessage from './InputErrorMessage';
import InputStatusIcon from './InputStatusIcon';
import InputEyeToggle from './InputEyeToggle';
import { useTheme } from '../../theme';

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
  showPasswordLabel = 'Show password',
  hidePasswordLabel = 'Hide password',
  secureTextEntry,
  validated = false,
  disabled = false,
  touched = false,
  large = false,
  value,
  defaultValue,
  onBlur,
  onFocus,
  onChangeText,
  label,
  testID = 'TextInput.Input',
  ...props
}: TextInputProps) {
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const theme = useTheme();
  const errorId = useId();
  const [text, setText] = useState(defaultValue ?? '');
  const [hasFocus, setHasFocus] = useState(false);
  const [hidden, setHidden] = useState(true);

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
    paddingEnd: password || hasError || isValidated ? sizes[56] : baseSize,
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
    <View testID="TextInput" style={[styles.wrapper, style]}>
      <View>
        <View testID="TextInput.Container" style={[styles.container, computedContainerStyles]}>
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
            // The web has no accessibility hint, so point to the message there.
            {...(Platform.OS === 'web' && hasError ? { 'aria-invalid': true, 'aria-describedby': errorId } : {})}
            {...props}
            value={value}
            defaultValue={defaultValue}
            secureTextEntry={password ? hidden : secureTextEntry}
            testID={testID}
            editable={!disabled}
            style={[styles.input, computedInputStyles]}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            ref={inputRef}
            onChangeText={handleOnChangeText}
          />
          {!password && <InputStatusIcon hasError={hasError} isValidated={isValidated} large={large} />}
        </View>
        {password && (
          <InputEyeToggle
            hasError={hasError}
            hasFocus={hasFocus}
            large={large}
            visible={hidden}
            accessibilityLabel={hidden ? showPasswordLabel : hidePasswordLabel}
            onPress={() => setHidden((current) => !current)}
          />
        )}
      </View>
      {hasError && <InputErrorMessage id={errorId} error={error} hasError={hasError} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingBottom: 12 },
  container: {
    borderWidth: borders[1],
    borderRadius: radius[8],
    paddingTop: 0,
    paddingBottom: 0,
  },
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
