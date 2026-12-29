import React, { ComponentType } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import { ICON_SIZE } from './useField';

interface FieldIconProps {
  icon: ComponentType<IconProps>;
  position: ViewStyle;
  disabled: boolean;
  large: boolean;
  testID: string;
}

/** An icon that decorates a field. Presses go through it, to the field. */
function FieldIcon({ icon: Icon, position, disabled, large, testID }: FieldIconProps) {
  const theme = useTheme();

  return (
    <View testID={testID} aria-hidden style={[styles.icon, { top: large ? sizes[20] : sizes[16] }, position]}>
      <Icon width={ICON_SIZE} height={ICON_SIZE} color={disabled ? theme.text.disabled : theme.text.secondary} />
    </View>
  );
}

const styles = StyleSheet.create({
  icon: { position: 'absolute', zIndex: 2, pointerEvents: 'none' },
});

export default FieldIcon;
