import React, { ComponentRef, useId, useImperativeHandle, useRef, useState } from 'react';
import { Platform, TextInput as RNTextInput, Pressable, StyleSheet, View } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';

import { getFontSize } from '../sizes';
import { borders, radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';
import InputLabel from './InputLabel';
import type { BaseInputProps } from './types';
import InputStatusIcon from './InputStatusIcon';
import InputErrorMessage from './InputErrorMessage';
import { getInputBackgroundColor, getInputBorderColor } from './utils';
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
  large = false,
  blockCursor = false,
  onBlur,
  onFocus,
  onChangeText,
  label,
  testID = 'MaskedInput.Input',
  ...props
}: MaskedInputProps) {
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const theme = useTheme();
  const errorId = useId();
  const [hasFocus, setHasFocus] = useState(false);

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
  };

  const handleInputFocus: NonNullable<RNTextInputProps['onFocus']> = (event) => {
    setHasFocus(true);
    onFocus?.(event);
  };

  const handleInputBlur: NonNullable<RNTextInputProps['onBlur']> = (event) => {
    setHasFocus(false);
    onBlur?.(event);
  };

  return (
    <View testID="MaskedInput" style={[styles.wrapper, style]}>
      <Pressable
        testID="MaskedInput.Container"
        // The input is the accessible element. This only widens the area that focuses it.
        accessible={false}
        tabIndex={-1}
        disabled={disabled}
        onPress={() => inputRef.current?.focus()}
        style={[styles.container, computedContainerStyles]}
      >
        <InputLabel
          disableAnimation
          hasFocus={hasFocus}
          disabled={disabled}
          hasError={hasError}
          validated={validated}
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
          caretHidden={blockCursor}
          placeholderTextColor={theme.text.secondary}
          testID={testID}
          editable={!disabled}
          style={[styles.input, computedInputStyles]}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          ref={inputRef}
          onChangeText={onChangeText}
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

export default MaskedInput;
export type { MaskedInputProps };
