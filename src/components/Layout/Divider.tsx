import React, { ComponentRef, Ref } from 'react';
import { View } from 'react-native';
import type { ViewProps } from 'react-native';
import { borders } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import type { TokenStep } from '../types';

export interface DividerProps extends ViewProps {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Direction of the line. A vertical divider takes the height of its row. Defaults to `"horizontal"`. */
  orientation?: 'horizontal' | 'vertical';
  /** Width of the line, a step of the `borders` tokens. Defaults to `1`. */
  thickness?: TokenStep<keyof typeof borders>;
  /** For use on inverse backgrounds. Defaults to `false`. */
  inverse?: boolean;
}

/**
 * A line that separates groups of content. Prefer space alone where it already makes the groups clear.
 */
function Divider({ orientation = 'horizontal', thickness = 1, inverse = false, style, ...props }: DividerProps) {
  const theme = useTheme();
  const size = borders[thickness];
  // The subtle background of the inverse intent is the subtle border of the other theme.
  const backgroundColor = inverse ? theme.action.inverse.backgroundSubtle : theme.border.subtle;

  return (
    <View
      role="separator"
      // React Native does not type `aria-orientation`, which only the web reads.
      {...({ 'aria-orientation': orientation } as object)}
      {...props}
      style={[
        { alignSelf: 'stretch', backgroundColor },
        orientation === 'horizontal' ? { height: size } : { width: size },
        style,
      ]}
    />
  );
}

export default Divider;
