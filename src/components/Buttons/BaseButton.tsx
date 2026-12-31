import React, { ComponentRef, ReactNode, Ref, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import type { ColorValue, LayoutChangeEvent, PressableProps, ViewStyle } from 'react-native';
import { opacity as tokenOpacity } from '@pedrohalmeida/astro-tokens/native';

import Spinner from '../Feedback/Spinner';
import type { HitSlop } from '../types';
import { getFixedHitSlop, isSameHitSlop } from '../utils';
import { getWebTargetStyle, PressState } from '../web';
import Pressable from '../Pressable';

export interface BaseButtonProps extends Omit<PressableProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Renders the content in the colors of the current interaction state */
  children: (state: PressState) => ReactNode;
  containerStyle: ViewStyle;
  activityIndicatorColor: ColorValue;
  fill?: boolean;
  loading?: boolean;
  opacity?: number;
}

/**
 * Behavior shared by `Button` and `IconButton`.
 */
function BaseButton({
  activityIndicatorColor,
  children,
  containerStyle,
  disabled,
  fill = false,
  hitSlop,
  loading = false,
  onLayout,
  opacity = tokenOpacity.pressed,
  style,
  ...props
}: BaseButtonProps) {
  const [measuredHitSlop, setMeasuredHitSlop] = useState<HitSlop>(0);
  const unavailable = Boolean(disabled) || loading;

  function handleLayout(event: LayoutChangeEvent) {
    onLayout?.(event);
    if (hitSlop === undefined) {
      const next = getFixedHitSlop(event.nativeEvent.layout);
      // It is a new object each time, which would render the button again.
      if (!isSameHitSlop(measuredHitSlop, next)) setMeasuredHitSlop(next);
    }
  }

  return (
    <Pressable
      role="button"
      {...props}
      aria-disabled={unavailable}
      aria-busy={loading}
      disabled={unavailable}
      hitSlop={hitSlop === undefined ? (measuredHitSlop ?? undefined) : hitSlop}
      onLayout={handleLayout}
      pressedOpacity={opacity}
      style={(state: PressState) => [
        styles.button,
        containerStyle,
        fill ? styles.fill : styles.fit,
        getWebTargetStyle(),
        typeof style === 'function' ? style(state) : style,
      ]}
    >
      {(state) => (
        <View style={[styles.content, fill && styles.contentFill]}>
          <View style={[{ opacity: loading ? 0 : 1 }, fill && styles.childrenFill]}>{children(state)}</View>
          {loading && (
            <View style={styles.spinnerContainer}>
              {/* The button says it is busy, so the spinner stays out of its name. */}
              <Spinner
                aria-hidden
                testID="BaseButton.ActivityIndicator"
                style={styles.spinner}
                color={activityIndicatorColor}
              />
            </View>
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Not `flex: 0`, which collapses the element on the web.
  content: { alignItems: 'center', justifyContent: 'center', flexGrow: 0, flexShrink: 0 },
  // The same properties as above: Yoga gives them precedence over the `flex` shorthand.
  contentFill: { flexGrow: 1, flexShrink: 1 },
  // Gives the children the width of the button, so that a long label wraps.
  childrenFill: { alignSelf: 'stretch' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { alignSelf: 'stretch', width: '100%' },
  fit: { alignSelf: 'center' },
  spinnerContainer: { position: 'absolute', width: '100%' },
  spinner: { alignSelf: 'center' },
});

export default BaseButton;
