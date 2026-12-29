import React, { useState } from 'react';
import { I18nManager, StyleSheet, useWindowDimensions, View } from 'react-native';
import type { LayoutChangeEvent, ViewProps } from 'react-native';
import { radius, shadows, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import Text from '../Text/Text';
import { getTooltipPosition, Rect, TooltipPlacement } from './tooltipPosition';

export interface TooltipBubbleProps extends Pick<ViewProps, 'onPointerEnter' | 'onPointerLeave'> {
  label: string;
  /** Where the trigger is on the screen */
  anchor: Rect;
  placement: TooltipPlacement;
  testID: string;
}

const MAX_WIDTH = 240;

/** The floating part of a `Tooltip`. It is measured before it shows, to be placed next to its trigger. */
function TooltipBubble({ label, anchor, placement, testID, ...props }: TooltipBubbleProps) {
  const theme = useTheme();
  const window = useWindowDimensions();
  const [size, setSize] = useState<{ width: number; height: number }>();
  const position =
    size && getTooltipPosition(anchor, size, window, placement, { gap: sizes[8], rtl: I18nManager.isRTL });

  function handleLayout(event: LayoutChangeEvent) {
    const { width, height } = event.nativeEvent.layout;
    setSize({ width, height });
  }

  return (
    <View
      testID={testID}
      {...props}
      onLayout={handleLayout}
      style={[
        styles.bubble,
        { backgroundColor: theme.background.inverse, boxShadow: shadows[2].boxShadow },
        // Laid out out of sight first, at the start of the window, so that it gets its full width.
        position ?? styles.measuring,
      ]}
    >
      <Text variant="caption" color={theme.text.inverse}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    maxWidth: MAX_WIDTH,
    paddingHorizontal: sizes[8],
    paddingVertical: sizes[4],
    borderRadius: radius[8],
  },
  // It must not catch the pointer here, which would count as leaving once it moves into place.
  measuring: { left: 0, top: 0, opacity: 0, pointerEvents: 'none' },
});

export default TooltipBubble;
