import React from 'react';
import type { ViewStyle } from 'react-native';

import Box, { BoxProps, getSpace, Space } from './Box';

export interface StackProps extends BoxProps {
  /** Which way the children follow each other. Defaults to `"column"`. */
  direction?: 'column' | 'row';
  /** Space between the children. Defaults to `0`. */
  gap?: Space;
  /** Position of the children across the direction of the stack. */
  align?: ViewStyle['alignItems'];
  /** Position of the children along the direction of the stack. */
  justify?: ViewStyle['justifyContent'];
  /** Moves children that do not fit to the next line. Defaults to `false`. */
  wrap?: boolean;
}

/**
 * Places its children one after another, with the same space between them. Use it instead of margins on each child.
 */
function Stack({ direction = 'column', gap = 0, align, justify, wrap = false, style, ...props }: StackProps) {
  return (
    <Box
      {...props}
      style={[
        {
          flexDirection: direction,
          gap: getSpace(gap),
          alignItems: align,
          justifyContent: justify,
          flexWrap: wrap ? 'wrap' : 'nowrap',
        },
        style,
      ]}
    />
  );
}

export default Stack;
