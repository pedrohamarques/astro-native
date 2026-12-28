import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import type { TextVariant } from './Text/Text';

export type Size = 'very-small' | 'small' | 'medium' | 'large';

const regularVariants = {
  'very-small': 'caption',
  small: 'bodySmall',
  medium: 'bodyMedium',
  large: 'bodyExtraLarge',
} as const satisfies Record<Size, TextVariant>;

const strongVariants = {
  'very-small': 'captionStrong',
  small: 'bodySmallStrong',
  medium: 'bodyMediumStrong',
  large: 'headingMedium',
} as const satisfies Record<Size, TextVariant>;

const itemPaddings = { 'very-small': sizes[16], small: sizes[20], medium: sizes[24], large: sizes[32] };

/** Horizontal padding of the items of `Tabs` and `Selection`. */
export function getItemPadding(size: Size): number {
  return itemPaddings[size];
}

export function getTextVariant(size: Size, { strong = false }: { strong?: boolean } = {}): TextVariant {
  return (strong ? strongVariants : regularVariants)[size];
}

export function getTextStyle(size: Size, options: { strong?: boolean } = {}) {
  return textStyles[getTextVariant(size, options)];
}

export function getFontSize(size: Size): number {
  return getTextStyle(size).fontSize;
}
