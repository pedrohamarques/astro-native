import React, { ComponentProps, useState } from 'react';
import { ImageURISource, Platform, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import RNSlider from '@react-native-community/slider';
import type { SliderProps as RNSliderProps } from '@react-native-community/slider';

import useControllableState from '../../hooks/useControllableState';
import Text from '../Text/Text';
import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import { getWebFocusStyle, getWebKeyProps } from '../web';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

type Unit = string | { singular: string; plural: string };

const MAX_DECIMALS = 10;

function countDecimals(value: number) {
  const [digits, exponent = '0'] = String(value).split('e');

  return Math.max(0, (digits.split('.')[1]?.length ?? 0) - Number(exponent));
}

interface SliderProps extends Omit<RNSliderProps, 'value' | 'style' | 'ref' | 'onValueChange'> {
  // The slider's own type, which differs between React type versions.
  ref?: ComponentProps<typeof RNSlider>['ref'];
  /** Style of the component's container */
  style?: StyleProp<ViewStyle>;
  /** Mininum range value */
  minimumValue: number;
  /** Maximum range value */
  maximumValue: number;
  /** Value of a controlled slider */
  value?: number;
  /** Value an uncontrolled slider starts with. Defaults to `minimumValue`. */
  defaultValue?: number;
  /** Called while the user moves the slider. Use `onSlidingComplete` for the value they release it at. */
  onValueChange?: (value: number) => void;
  /** Text to be rendered on top of slider, which also names it for screen readers */
  label?: string;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Unit used for range values. Can be either a single string or an object with `singular` and `plural` keys */
  unit?: Unit;
  /** Fills entire slider with color when set to true. Defaults to `false` */
  fullFill?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Slider"`. */
  testID?: string;
  /** Hides the header when is needed to display only the slider */
  hideHeader?: boolean;
  /** Assigns a maximum track image. Only static images are supported.*/
  maximumTrackImage?: ImageURISource;
  /** Assigns a minimum track image. Only static images are supported. */
  minimumTrackImage?: ImageURISource;
  /** Sets an image for the thumb. Only static images are supported. */
  thumbImage?: ImageURISource;
  /** Assigns a single image for the track. */
  trackImage?: ImageURISource;
}

/**
 * Sliders give users a visual indication of adjustable content, mostly numerical (for time, money, etc). They can be used with or without text labels.
 *
 * Adjust `minimumValue` and `maximumValue` attributes to set the value range.
 */
function Slider({
  ref,
  style,
  value: valueProp,
  defaultValue,
  onValueChange,
  onSlidingComplete,
  disabled = false,
  fullFill = false,
  hideHeader = false,
  label = '',
  unit = '',
  testID = 'Slider',
  step = 1,
  minimumValue,
  maximumValue,
  accessibilityLabel,
  ...props
}: SliderProps) {
  const theme = useTheme();
  const [value, setValue] = useControllableState(valueProp, defaultValue ?? minimumValue);
  const [slidingValue, setSlidingValue] = useState<number | null>(null);
  const shownValue = slidingValue ?? value;
  const unitString = typeof unit === 'string' ? unit : shownValue === 1 ? unit.singular : unit.plural;
  const valueText = `${shownValue} ${unitString}`.trim();
  const trackColor = disabled ? theme.border.disabled : theme.control.trackActive;
  const textColor = disabled ? theme.text.disabled : theme.text.primary;

  function handleValueChange(next: number) {
    setSlidingValue(next);
    onValueChange?.(next);
  }

  function handleSlidingComplete(next: number) {
    setSlidingValue(null);
    setValue(next);
    onSlidingComplete?.(next);
  }

  function moveTo(next: number) {
    // Adding steps drifts, as in 0.1 + 0.2, so this keeps the decimals that the numbers involved already have.
    const places = Math.max(...[keyStep, minimumValue, value].map(countDecimals));
    const rounded = Number(next.toFixed(Math.min(places, MAX_DECIMALS)));
    const clamped = Math.min(Math.max(rounded, minimumValue), maximumValue);
    if (disabled || clamped === value) return;

    onValueChange?.(clamped);
    handleSlidingComplete(clamped);
  }

  // The web slider cannot be reached or moved with the keyboard by itself.
  const keyStep = step || (maximumValue - minimumValue) / 100;
  const webProps =
    Platform.OS === 'web'
      ? ({
          tabIndex: disabled ? -1 : 0,
          role: 'slider',
          'aria-valuemin': minimumValue,
          'aria-valuemax': maximumValue,
          'aria-valuenow': shownValue,
          'aria-valuetext': valueText,
          'aria-disabled': disabled,
          ...getWebKeyProps({
            ArrowRight: () => moveTo(value + keyStep),
            ArrowUp: () => moveTo(value + keyStep),
            ArrowLeft: () => moveTo(value - keyStep),
            ArrowDown: () => moveTo(value - keyStep),
            PageUp: () => moveTo(value + keyStep * 10),
            PageDown: () => moveTo(value - keyStep * 10),
            Home: () => moveTo(minimumValue),
            End: () => moveTo(maximumValue),
          }),
        } as Partial<ComponentProps<typeof RNSlider>>)
      : {};

  return (
    <View testID="Slider.Container" style={[styles.container, style]}>
      {!hideHeader && (
        <View testID="Slider.LabelContainer" style={styles.labelContainer}>
          <Text variant="bodyMediumStrong" color={textColor}>
            {`${shownValue} ${unitString}`}
          </Text>
          {label !== '' && <Text color={textColor}>{label}</Text>}
        </View>
      )}
      <RNSlider
        // The iOS thumb is white by design. Elsewhere the default is a teal that is not in the theme.
        thumbTintColor={Platform.OS === 'ios' ? undefined : trackColor}
        {...props}
        {...webProps}
        ref={ref}
        accessibilityLabel={accessibilityLabel ?? (label || undefined)}
        accessibilityValue={{ min: minimumValue, max: maximumValue, now: shownValue, text: valueText }}
        minimumTrackTintColor={trackColor}
        maximumTrackTintColor={disabled || fullFill ? trackColor : theme.control.track}
        // Passing the committed value, not the one being dragged, keeps the thumb from jumping.
        value={value}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        testID={testID}
        step={step}
        disabled={disabled}
        onSlidingComplete={handleSlidingComplete}
        onValueChange={handleValueChange}
        style={[Platform.OS === 'web' && { minHeight: MIN_HIT_SLOP }, getWebFocusStyle(theme.border.focus)]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', justifyContent: 'center', width: '100%' },
  labelContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: sizes[4],
  },
});

export default Slider;
export type { SliderProps };
