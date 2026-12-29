import React, { ComponentRef, ReactNode, Ref } from 'react';
import { Text as RNText } from 'react-native';
import type { ColorValue, TextProps as RNTextProps, TextStyle } from 'react-native';
import { textStyles } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';

export type TextVariant = keyof typeof textStyles;

/** The variants that are headings, with their level. */
const HEADING_LEVELS: Partial<Record<TextVariant, number>> = {
  display: 1,
  headingExtraLarge: 2,
  headingLarge: 3,
  headingMedium: 4,
  headingSmall: 5,
};

export interface TextProps extends RNTextProps {
  ref?: Ref<ComponentRef<typeof RNText>>;
  /** Text style of the tokens. Defaults to `"bodyMedium"`. */
  variant?: TextVariant;
  /** Defaults to the primary text color of the theme. */
  color?: ColorValue;
  /** Horizontal alignment. Without it, text starts where the layout direction does. */
  align?: TextStyle['textAlign'];
  /** Level of a heading on the web, from 1 to 6. Each heading variant has its own. */
  'aria-level'?: number;
  children: ReactNode;
}

/**
 * Text in one of the token text styles.
 *
 * `display` and the `heading…` variants are headings, from level 1 to 5. Set `aria-level` when the outline of the
 * screen needs another level, or `role="none"` when the text is not a heading, such as a large number.
 */
function Text({ variant = 'bodyMedium', color, align, style, ...props }: TextProps) {
  const theme = useTheme();
  const level = HEADING_LEVELS[variant];

  return (
    <RNText
      // React Native does not type `aria-level`, so it is passed along with the role.
      {...((level ? { role: 'heading', 'aria-level': level } : {}) as object)}
      {...props}
      style={[textStyles[variant], { color: color ?? theme.text.primary }, align && { textAlign: align }, style]}
    />
  );
}

export default Text;
