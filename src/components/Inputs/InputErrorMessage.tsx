import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { textStyles } from '@pedrohalmeida/astro-tokens/native';
import { useTheme } from '../../theme';

interface InputErrorMessageProps {
  id?: string;
  error?: string;
  hasError: boolean;
}

function InputErrorMessage({ id, error, hasError }: InputErrorMessageProps) {
  const theme = useTheme();

  return (
    <View
      testID="InputErrorMessage"
      aria-hidden={!hasError}
      aria-live="polite"
      style={[styles.errorContainer, { opacity: hasError ? 1 : 0 }]}
    >
      <Text nativeID={id} style={[styles.error, { color: theme.feedback.danger.text }]}>
        {error}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    margin: 5,
  },
  error: {
    ...textStyles.caption,
  },
});

export default InputErrorMessage;
