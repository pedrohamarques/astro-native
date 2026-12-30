import React, { ComponentRef, Ref } from 'react';
import { Pressable as RNPressable } from 'react-native';
import type { ColorValue, PressableProps as RNPressableProps, StyleProp, View, ViewStyle } from 'react-native';
import { opacity } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../theme';
import { getWebFocusStyle, HOVER_OPACITY, PressState } from './web';

interface PressableProps extends Omit<RNPressableProps, 'style'> {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle> | ((state: PressState) => StyleProp<ViewStyle>);
  /** Color of the focus outline of the web. Defaults to the focus color of the theme. */
  focusColor?: ColorValue;
  /** Fades while the pointer is over it, on the web. Defaults to `true`. */
  hover?: boolean;
  /** Opacity while pressed, or `false` to keep it. Defaults to the pressed opacity of the tokens. */
  pressedOpacity?: number | false;
}

/** React Native's `Pressable`, with the hover, pressed and focus styles that the components share. */
function Pressable({ style, focusColor, hover = true, pressedOpacity = opacity.pressed, ...props }: PressableProps) {
  const theme = useTheme();

  return (
    <RNPressable
      {...props}
      style={(state: PressState) => [
        getWebFocusStyle((focusColor ?? theme.border.focus) as string),
        typeof style === 'function' ? style(state) : style,
        hover && state.hovered && { opacity: HOVER_OPACITY },
        pressedOpacity !== false && state.pressed && { opacity: pressedOpacity },
      ]}
    />
  );
}

export default Pressable;
export type { PressableProps };
