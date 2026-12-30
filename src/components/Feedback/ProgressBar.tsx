import React, { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewProps } from 'react-native';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import Text from '../Text/Text';
import { useStrings } from '../StringsProvider';

export interface ProgressBarProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** How much is done, from `0` to `maxValue` */
  value: number;
  /** The value of a finished task. Defaults to `100`. */
  maxValue?: number;
  /** Text over the bar, which also names it for screen readers */
  label?: string;
  /** Shows the percentage over the bar. Defaults to `false`. */
  showValue?: boolean;
  /** Name read by screen readers. Defaults to `label`, or to `"Progress"` without one. */
  accessibilityLabel?: string;
}

/** Whole percentage, rounded down so that an unfinished task never shows 100%. */
function getPercentage(value: number, maxValue: number) {
  const ratio = value / maxValue;
  if (!(ratio > 0)) return 0;

  // The tolerance keeps 0.57 of 1, which is 56.99999999999999%, at 57%.
  return Math.min(Math.floor(ratio * 100 + 1e-9), 100);
}

/**
 * Shows how much of a task is done. Use a `Spinner` when the progress is not known.
 */
function ProgressBar({
  ref,
  value,
  maxValue = 100,
  label,
  showValue = false,
  accessibilityLabel,
  style,
  ...props
}: ProgressBarProps) {
  const strings = useStrings();
  const theme = useTheme();
  const percentage = getPercentage(value, maxValue);

  return (
    <View
      ref={ref}
      accessible
      role="progressbar"
      aria-label={accessibilityLabel ?? label ?? strings.progress}
      // A percentage, because Android only takes whole numbers.
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
      aria-valuetext={`${percentage}%`}
      {...props}
      style={[styles.container, style]}
    >
      {(label !== undefined || showValue) && (
        // Screen readers get both from the name and value of the bar.
        <View aria-hidden style={styles.header}>
          <View style={styles.label}>{label !== undefined && <Text variant="bodySmall">{label}</Text>}</View>
          {showValue && <Text variant="bodySmallStrong">{`${percentage}%`}</Text>}
        </View>
      )}
      <View testID="ProgressBar.Track" style={[styles.track, { backgroundColor: theme.background.disabled }]}>
        <View
          testID="ProgressBar.Fill"
          style={[styles.fill, { width: `${percentage}%`, backgroundColor: theme.action.background }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignSelf: 'stretch', gap: sizes[4] },
  header: { flexDirection: 'row', gap: sizes[8] },
  label: { flex: 1 },
  track: { height: sizes[8], borderRadius: radius.full, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.full },
});

export default ProgressBar;
