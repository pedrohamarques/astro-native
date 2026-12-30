import React, { ComponentRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput as RNTextInput } from 'react-native';
import type { TextInputProps as RNTextInputProps } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import CloseIcon from '../../icons/CloseIcon';
import SearchIcon from '../../icons/SearchIcon';
import { useTheme } from '../../theme';
import { getWebFocusStyle, getWebTargetStyle } from '../web';
import useInputHandle from '../../hooks/useInputHandle';
import FieldFrame from './FieldFrame';
import type { BaseInputProps } from './types';
import useField, { ICON_SIZE } from './useField';
import { useStrings } from '../StringsProvider';

interface SearchInputProps extends Omit<BaseInputProps, 'value' | 'defaultValue'> {
  /** Text of a controlled input */
  value?: string;
  /** Text an uncontrolled input starts with */
  defaultValue?: string;
  /** Called when the user clears the input, after `onChangeText` */
  onClear?: () => void;
  /** Accessible name of the clear button. Defaults to `"Clear search"`. */
  clearLabel?: string;
}

/**
 * A text input for searching, with a search icon and a button that clears it. Search as the user types with
 * `onChangeText`, or when they confirm with `onSubmitEditing`.
 */
function SearchInput({
  ref,
  style,
  value,
  defaultValue = '',
  error = '',
  helperText,
  startIcon = SearchIcon,
  endIcon,
  validated = false,
  disabled = false,
  touched = false,
  size = 'medium',
  onBlur,
  onFocus,
  onChangeText,
  onClear,
  clearLabel,
  label,
  testID = 'SearchInput.Input',
  ...props
}: SearchInputProps) {
  const inputRef = useRef<ComponentRef<typeof RNTextInput>>(null);

  const strings = useStrings();
  const theme = useTheme();
  const [text, setText] = useControllableState(value, defaultValue);
  useInputHandle(ref, inputRef, () => setText(''));
  const [hasFocus, setHasFocus] = useState(false);
  const clearable = Boolean(text) && !disabled;
  const field = useField({
    size,
    error,
    touched,
    validated,
    disabled,
    helperText,
    hasStartIcon: Boolean(startIcon),
    hasEndIcon: Boolean(endIcon),
    hasAction: clearable,
  });

  function change(next: string) {
    setText(next);
    onChangeText?.(next);
  }

  function clear() {
    change('');
    onClear?.();
    inputRef.current?.focus();
  }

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
      name="SearchInput"
      field={field}
      style={style}
      label={label}
      hasFocus={hasFocus}
      disabled={disabled}
      validated={validated}
      isEmpty={!text}
      error={error}
      helperText={helperText}
      startIcon={startIcon}
      endIcon={endIcon}
      onPress={() => inputRef.current?.focus()}
      action={
        clearable && (
          <Pressable
            testID="SearchInput.Clear"
            role="button"
            aria-label={clearLabel ?? strings.clearSearch}
            onPress={clear}
            hitSlop={12}
            style={[
              styles.clear,
              getWebTargetStyle(),
              getWebFocusStyle(theme.border.focus),
              { top: field.large ? sizes[20] : sizes[16] },
            ]}
          >
            <CloseIcon width={ICON_SIZE} height={ICON_SIZE} color={theme.text.secondary} />
          </Pressable>
        )
      }
    >
      <RNTextInput
        role="searchbox"
        aria-label={label}
        returnKeyType="search"
        {...field.accessibilityProps}
        {...props}
        value={text}
        testID={testID}
        editable={!disabled}
        style={[styles.input, field.inputStyle]}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        ref={inputRef}
        onChangeText={change}
      />
    </FieldFrame>
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
    zIndex: 1,
  },
  clear: { position: 'absolute', end: sizes[16], zIndex: 2, alignItems: 'center' },
});

export default SearchInput;
export type { SearchInputProps };
