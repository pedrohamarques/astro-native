import { textStyles } from '@pedrohalmeida/astro-tokens/native';

export type Size = 'very-small' | 'small' | 'medium' | 'large';

const regularTextStyles = {
  'very-small': textStyles.caption,
  small: textStyles.bodySmall,
  medium: textStyles.bodyMedium,
  large: textStyles.bodyExtraLarge,
};

const strongTextStyles = {
  'very-small': textStyles.captionStrong,
  small: textStyles.bodySmallStrong,
  medium: textStyles.bodyMediumStrong,
  large: textStyles.headingMedium,
};

export function getTextStyle(size: Size, { strong = false }: { strong?: boolean } = {}) {
  return (strong ? strongTextStyles : regularTextStyles)[size];
}

export function getFontSize(size: Size): number {
  return regularTextStyles[size].fontSize;
}
