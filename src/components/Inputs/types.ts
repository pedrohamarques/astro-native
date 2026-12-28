import type { ComponentRef, Ref } from 'react';
import type { StyleProp, TextInput, TextInputProps, ViewStyle } from 'react-native';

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
