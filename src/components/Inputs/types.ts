import type { ComponentRef, ComponentType, Ref } from 'react';
import type { StyleProp, TextInput, TextInputProps, ViewStyle } from 'react-native';

import type { IconProps } from '../Icons/types';
import type { Size } from '../sizes';

export type InputSize = Extract<Size, 'medium' | 'large'>;

export interface BaseInputProps extends Omit<TextInputProps, 'style'> {
  /** The native text input, to focus it for example. */
  ref?: Ref<ComponentRef<typeof TextInput>>;
  /** Style of the component's container */
  style?: StyleProp<ViewStyle>;
  /** Input change callback, returns value as a parameter */
  onChangeText?: (value: string) => void;
  /** Label text to be displayed on input */
  label: string;
  /** Error message or empty string when no error */
  error?: string;
  /** Explains what to type. An error message takes its place. */
  helperText?: string;
  /** Icon that decorates the start of the input */
  startIcon?: ComponentType<IconProps>;
  /** Icon that decorates the end of the input, before the status icon */
  endIcon?: ComponentType<IconProps>;
  /** Show validated visual feedback when true */
  validated?: boolean;
  /** Disable any user interaction with input */
  disabled?: boolean;
  /** Does not show error message when false */
  touched?: boolean;
  /** Size of the input. Defaults to `"medium"`. */
  size?: InputSize;
  /** Used to locate this component in end-to-end tests */
  testID?: string;
}
