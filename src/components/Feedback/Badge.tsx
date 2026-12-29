import React, { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewProps } from 'react-native';
import { radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import Text from '../Text/Text';
import { getStatusColors, StatusIntent } from './status';

export interface BadgeProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Number to show. Without it, the badge is a dot. */
  count?: number;
  /** Larger counts show as this number followed by a `+`. Defaults to `99`. */
  max?: number;
  /** Meaning of the badge, which sets its color. Defaults to `"danger"`. */
  intent?: StatusIntent;
  /** Name read by screen readers in place of the count, such as `"3 unread messages"`. A dot needs one. */
  accessibilityLabel?: string;
}

/**
 * A count or a dot that draws attention to something, usually placed next to an icon or a label.
 */
function Badge({ count, max = 99, intent = 'danger', accessibilityLabel, style, ...props }: BadgeProps) {
  const theme = useTheme();
  const { backgroundColor, color } = getStatusColors(theme, intent, 'solid');
  const dot = count === undefined;
  // A dot without a name is decoration, so screen readers skip it.
  const accessibility = accessibilityLabel
    ? { accessible: true, role: 'img' as const, 'aria-label': accessibilityLabel }
    : { 'aria-hidden': dot };

  return (
    <View
      {...accessibility}
      {...props}
      style={[styles.badge, dot ? styles.dot : styles.count, { backgroundColor }, style]}
    >
      {!dot && (
        <Text variant="captionStrong" color={color} align="center">
          {count > max ? `${max}+` : count}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: radius.full },
  dot: { width: sizes[8], height: sizes[8] },
  count: { minWidth: textStyles.captionStrong.lineHeight, paddingHorizontal: sizes[4] },
});

export default Badge;
