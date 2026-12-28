import React from 'react';
import { View, StyleSheet } from 'react-native';

import { sizes } from '@pedrohalmeida/astro-tokens/native';

import Text from '../Text/Text';
import { useTheme } from '../../theme';

interface InputErrorMessageProps {
  id?: string;
  error?: string;
  hasError: boolean;
}

function InputErrorMessage({ id, error, hasError }: InputErrorMessageProps) {
  const theme = useTheme();

  return (
    // Stays mounted without an error, so that screen readers announce the one that appears in it. It takes no
    // space until then.
    <View
      testID="InputErrorMessage"
      aria-hidden={!hasError}
      aria-live="polite"
      style={hasError && styles.errorContainer}
    >
      {hasError && (
        <Text nativeID={id} variant="caption" color={theme.feedback.danger.text}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Separates the message from the input. There is none below it.
  errorContainer: { paddingTop: sizes[4], paddingHorizontal: sizes[4] },
});

export default InputErrorMessage;
