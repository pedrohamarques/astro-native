import type { Theme } from '../../theme';

export type StatusIntent = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'inverse';

export type StatusVariant = 'subtle' | 'solid';

/** Background and text colors of a `Tag` or `Badge`. */
export function getStatusColors(theme: Theme, intent: StatusIntent, variant: StatusVariant) {
  if (intent === 'neutral' || intent === 'inverse') {
    const colors = theme.action[intent];

    return variant === 'solid'
      ? { backgroundColor: colors.background, color: colors.text }
      : { backgroundColor: colors.backgroundSubtle, color: colors.foreground };
  }

  const colors = theme.feedback[intent];

  return variant === 'solid'
    ? { backgroundColor: colors.solid, color: colors.onSolid }
    : { backgroundColor: colors.background, color: colors.text };
}
