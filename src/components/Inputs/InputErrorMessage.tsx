import React from 'react';
import { View, StyleSheet } from 'react-native';

import { sizes } from '@pedrohalmeida/astro-tokens/native';

import Text from '../Text/Text';
import { useTheme } from '../../theme';

interface InputErrorMessageProps {
  id?: string;
  error?: string;
  hasError: boolean;
  /** Shown while there is no error */
  helperText?: string;
}

/** The message under a field: its error, or else its helper text. */
function InputErrorMessage({ id, error, hasError, helperText }: InputErrorMessageProps) {
  const theme = useTheme();
  const message = hasError ? error : helperText;

  return (
    // Stays mounted without a message, so that screen readers announce the error that appears in it. It takes no
    // space until then.
    <View
      testID="InputErrorMessage"
      aria-hidden={!message}
      aria-live="polite"
      style={Boolean(message) && styles.container}
    >
      {Boolean(message) && (
        <Text nativeID={id} variant="caption" color={hasError ? theme.feedback.danger.text : theme.text.secondary}>
          {message}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Separates the message from the input. There is none below it.
  container: { paddingTop: sizes[4], paddingHorizontal: sizes[4] },
});

export default InputErrorMessage;
