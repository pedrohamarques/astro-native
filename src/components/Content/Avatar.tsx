import React, { ComponentRef, ComponentType, Ref, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType, ViewProps } from 'react-native';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import { getTextVariant, Size } from '../sizes';
import Text from '../Text/Text';

const DIAMETERS = { 'very-small': sizes[24], small: sizes[32], medium: sizes[40], large: sizes[56] };

export interface AvatarProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Name of the person or thing shown, read by screen readers. Its initials show when there is no picture. */
  name: string;
  /** Picture to show */
  source?: ImageSourcePropType;
  /** Icon shown in place of the initials when there is no picture */
  icon?: ComponentType<IconProps>;
  /** Define which size the avatar will have. Defaults to `"medium"`. */
  size?: Size;
}

/** The first letter of the first and of the last word of a name. */
function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const ends = words.length > 1 ? [words[0], words[words.length - 1]] : words;

  // Not `word[0]`, which splits characters outside the basic plane in two.
  return ends
    .map((word) => Array.from(word)[0] ?? '')
    .join('')
    .toUpperCase();
}

/** Compares by value, so that a source written inline is not taken as a new one on every render. */
function isSameSource(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;

  const keys = Object.keys(a);

  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => isSameSource(a[key as keyof typeof a], b[key as keyof typeof b]))
  );
}

/**
 * A round picture of a person or thing. It shows the initials of the name when there is no picture, or when the picture
 * does not load. Hide it from screen readers with `aria-hidden` when the name is written next to it.
 */
function Avatar({ name, source, icon: Icon, size = 'medium', style, ...props }: AvatarProps) {
  const theme = useTheme();
  const [failedSource, setFailedSource] = useState<ImageSourcePropType>();
  const diameter = DIAMETERS[size];
  const color = theme.action.foreground;

  function renderContent() {
    if (source !== undefined && !isSameSource(source, failedSource)) {
      return (
        <Image testID="Avatar.Image" source={source} onError={() => setFailedSource(source)} style={styles.image} />
      );
    }

    if (Icon) {
      return <Icon testID="Avatar.Icon" size={diameter / 2} color={color} />;
    }

    return (
      // The initials have to stay inside the circle, and screen readers get the whole name.
      <Text
        variant={getTextVariant(size, { strong: true })}
        color={color}
        role="none"
        aria-hidden
        allowFontScaling={false}
      >
        {getInitials(name)}
      </Text>
    );
  }

  return (
    <View
      accessible
      role="img"
      aria-label={name}
      {...props}
      style={[
        styles.avatar,
        { width: diameter, height: diameter, backgroundColor: theme.action.backgroundSubtle },
        style,
      ]}
    >
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: radius.full },
  image: { width: '100%', height: '100%' },
});

export default Avatar;
