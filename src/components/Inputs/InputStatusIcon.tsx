import React from 'react';
import { StyleSheet, View } from 'react-native';

import AlertIcon from '../../icons/AlertIcon';
import CircleCheckIcon from '../../icons/CircleCheckIcon';
import { useTheme } from '../../theme';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

interface InputStatusIconProps {
  hasError: boolean;
  isValidated: boolean;
  large: boolean;
}

function InputStatusIcon({ hasError, isValidated, large }: InputStatusIconProps) {
  const theme = useTheme();

  return (
    <>
      {hasError && (
        <View testID="InputStatusIcon.Error" style={[styles.iconView, { top: large ? sizes[16] : sizes[12] }]}>
          <AlertIcon color={theme.feedback.danger.text} width={32} height={32} />
        </View>
      )}
      {!hasError && isValidated && (
        <View testID="InputStatusIcon.Validated" style={[styles.iconView, { top: large ? sizes[16] : sizes[12] }]}>
          <CircleCheckIcon color={theme.feedback.success.text} width={32} height={32} />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  iconView: {
    position: 'absolute',
    end: sizes[16],
    zIndex: 2,
  },
});

export default InputStatusIcon;
