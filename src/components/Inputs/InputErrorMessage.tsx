import React from 'react';
import { View, StyleSheet } from 'react-native';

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
    <View
      testID="InputErrorMessage"
      aria-hidden={!hasError}
      aria-live="polite"
      style={[styles.errorContainer, { opacity: hasError ? 1 : 0 }]}
    >
      <Text nativeID={id} variant="caption" color={theme.feedback.danger.text}>
        {error}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    margin: 5,
  },
});

export default InputErrorMessage;
