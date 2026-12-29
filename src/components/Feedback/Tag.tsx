import React, { ComponentRef, ComponentType, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewProps } from 'react-native';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import Text from '../Text/Text';
import { getStatusColors, StatusIntent, StatusVariant } from './status';

export interface TagProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Text of the tag, shown on one line */
  children: string;
  /** Meaning of the tag, which sets its colors. Defaults to `"neutral"`. */
  intent?: StatusIntent;
  /** How prominent the tag is. Defaults to `"subtle"`. */
  variant?: StatusVariant;
  /** Icon shown before the text */
  icon?: ComponentType<IconProps>;
}

/**
 * A short label that describes or categorizes something, such as the status of an order. It cannot be pressed; use a
 * `Chip` for that. Do not rely on the color alone to tell the meaning.
 */
function Tag({ children, intent = 'neutral', variant = 'subtle', icon: Icon, style, ...props }: TagProps) {
  const theme = useTheme();
  const { backgroundColor, color } = getStatusColors(theme, intent, variant);

  return (
    <View {...props} style={[styles.container, { backgroundColor }, style]}>
      {Icon && <Icon testID="Tag.Icon" size={sizes[16]} color={color} />}
      <Text variant="captionStrong" color={color} numberOfLines={1} style={styles.text}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: sizes[4],
    maxWidth: sizes[200],
    paddingHorizontal: sizes[8],
    paddingVertical: sizes[4],
    borderRadius: radius[8],
  },
  text: { flexShrink: 1 },
});

export default Tag;
