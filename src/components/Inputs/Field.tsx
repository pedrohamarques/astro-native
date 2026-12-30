import React, { ComponentRef, ComponentType, ReactNode, Ref, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import type { IconProps } from '../Icons/types';
import FieldFrame from './FieldFrame';
import type { InputSize } from './types';
import useField from './useField';

/** What the input of a `Field` needs to look and be read like the library's. */
export interface FieldInputProps {
  style: StyleProp<TextStyle>;
  'aria-label': string;
  accessibilityHint?: string;
  'aria-disabled': boolean;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
  /** `false` while the field is disabled */
  editable: boolean;
  onFocus: () => void;
  onBlur: () => void;
}

export interface FieldProps {
  /** The element around the field and its message */
  ref?: Ref<ComponentRef<typeof View>>;
  /** Style of the component's container */
  style?: StyleProp<ViewStyle>;
  /** Label of the field, which is also the name of the input */
  label: string;
  /**
   * Renders the input, such as a `TextInput` of React Native. Spread the props it receives on it. To also listen to
   * the focus, call their `onFocus` and `onBlur` from yours.
   */
  children: (props: FieldInputProps) => ReactNode;
  /** Lets the label rest inside the field while the input is empty. Without it, the label stays on the border. */
  isEmpty?: boolean;
  /** Called on a press on the field outside the input. Focus the input there. */
  onPress?: () => void;
  /** Error message or empty string when no error */
  error?: string;
  /** Explains what to type. An error message takes its place. */
  helperText?: string;
  /** Does not show error message when false */
  touched?: boolean;
  /** Show validated visual feedback when true */
  validated?: boolean;
  /** Disable any user interaction with the input */
  disabled?: boolean;
  /** Size of the field. Defaults to `"medium"`. */
  size?: InputSize;
  /** Icon that decorates the start of the field */
  startIcon?: ComponentType<IconProps>;
  /** Icon that decorates the end of the field, before the status icon */
  endIcon?: ComponentType<IconProps>;
  /** Used to locate this component in end-to-end tests. Defaults to `"Field"`. */
  testID?: string;
}

/**
 * The frame of the library's inputs, to build one that looks like them: a bordered box with a floating label and icons,
 * and the helper text or error message under it.
 */
function Field({
  ref,
  style,
  label,
  children,
  isEmpty,
  onPress,
  error = '',
  helperText,
  touched = false,
  validated = false,
  disabled = false,
  size = 'medium',
  startIcon,
  endIcon,
  testID = 'Field',
}: FieldProps) {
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

  return (
    <FieldFrame
      ref={ref}
      name={testID}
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
      onPress={() => onPress?.()}
    >
      {children({
        ...field.accessibilityProps,
        'aria-label': label,
        editable: !disabled,
        style: [styles.input, field.inputStyle],
        onFocus: () => setHasFocus(true),
        onBlur: () => setHasFocus(false),
      })}
    </FieldFrame>
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
    margin: 0,
    zIndex: 1,
  },
});

export default Field;
