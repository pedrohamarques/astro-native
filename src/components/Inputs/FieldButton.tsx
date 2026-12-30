import React, { ComponentRef, Ref } from 'react';
import { Pressable, PressableProps, StyleSheet, View } from 'react-native';
import type { StyleProp, TextStyle } from 'react-native';
import { radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import ArrowChevronDownIcon from '../../icons/ArrowChevronDownIcon';
import { useTheme } from '../../theme';
import Text from '../Text/Text';
import { getWebFocusStyle } from '../web';
import { ICON_SIZE } from './useField';

interface FieldButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** What the field holds */
  text?: string;
  /** Draws the text as a placeholder */
  placeholder: boolean;
  /** The `inputStyle` of `useField` */
  inputStyle: StyleProp<TextStyle>;
}

/** The control of a field that opens a list instead of being typed in. */
function FieldButton({ ref, text, placeholder, inputStyle, disabled, ...props }: FieldButtonProps) {
  const theme = useTheme();

  return (
    <Pressable ref={ref} {...props} disabled={disabled} style={[styles.control, getWebFocusStyle(theme.border.focus)]}>
      <Text
        numberOfLines={1}
        style={[
          styles.value,
          inputStyle,
          { color: disabled ? theme.text.disabled : placeholder ? theme.text.secondary : theme.text.primary },
        ]}
      >
        {/* A non-breaking space keeps the height of an empty field. The web collapses an ordinary one. */}
        {text || '\u00a0'}
      </Text>
    </Pressable>
  );
}

/** The arrow of a field that opens a list. */
export function FieldChevron({ large, disabled, testID }: { large: boolean; disabled: boolean; testID: string }) {
  const theme = useTheme();

  return (
    <View aria-hidden style={[styles.chevron, { top: large ? sizes[20] : sizes[16] }]} testID={testID}>
      <ArrowChevronDownIcon
        width={ICON_SIZE}
        height={ICON_SIZE}
        color={disabled ? theme.text.disabled : theme.text.secondary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  control: { borderRadius: radius[8] },
  value: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
  },
  chevron: { position: 'absolute', end: sizes[16], zIndex: 2, pointerEvents: 'none' },
});

export default FieldButton;
