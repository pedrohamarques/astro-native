import React, { ComponentRef, Ref } from 'react';
import { Animated, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import type { StyleProp, View, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import useReducedMotion from '../../hooks/useReducedMotion';
import Card from '../Content/Card';
import DialogContent, { DialogProps } from './DialogContent';
import Overlay from './Overlay';
import useSlideIn from './useSlideIn';

/** The widest a sheet gets on large screens. */
const MAX_WIDTH = 640;

export interface BottomSheetProps extends DialogProps {
  /** The panel of the sheet */
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Space to leave under the content, such as the bottom safe area of the screen. Defaults to `0`. */
  bottomInset?: number;
  /** Used to locate this component in end-to-end tests. Defaults to `"BottomSheet"`. */
  testID?: string;
}

/** `BottomSheet`, plus what only the library's own components need. */
export function BottomSheetBase({
  ref,
  style,
  visible,
  onClose,
  title,
  accessibilityLabel,
  children,
  footer,
  dismissible = true,
  closeLabel,
  bottomInset = 0,
  testID = 'BottomSheet',
  ownScroll,
  onDismiss,
}: BottomSheetProps & { ownScroll?: boolean; onDismiss?: () => void }) {
  const reducedMotion = useReducedMotion();
  const { height } = useWindowDimensions();
  const { progress, mounted } = useSlideIn(visible, reducedMotion);
  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [height, 0] });

  return (
    <Overlay
      testID={testID}
      visible={mounted}
      onClose={onClose}
      onDismiss={onDismiss}
      dismissible={dismissible}
      accessibilityLabel={accessibilityLabel ?? title}
      // The sheet animates itself, so that only the panel slides.
      animationType="none"
      containerStyle={styles.container}
      backdropOpacity={progress}
    >
      <Animated.View style={[styles.slide, { transform: [{ translateY }] }]}>
        <Card
          ref={ref}
          testID={`${testID}.Panel`}
          elevation={4}
          padding={24}
          aria-modal={Platform.OS === 'web' ? undefined : true}
          style={[styles.panel, { paddingBottom: sizes[24] + bottomInset }, style]}
        >
          <DialogContent
            testID={testID}
            title={title}
            footer={footer}
            onClose={onClose}
            dismissible={dismissible}
            closeLabel={closeLabel}
            ownScroll={ownScroll}
          >
            {children}
          </DialogContent>
        </Card>
      </Animated.View>
    </Overlay>
  );
}

/**
 * A dialog that slides up from the bottom of the screen, for a list of choices or a short task close to the thumb. It
 * cannot be dragged. Give it a `title`, or an `accessibilityLabel` without one.
 */
function BottomSheet(props: BottomSheetProps) {
  return <BottomSheetBase {...props} />;
}

const styles = StyleSheet.create({
  // The space above keeps part of the screen behind in view.
  container: { alignItems: 'center', justifyContent: 'flex-end', paddingTop: sizes[64] },
  slide: { width: '100%', maxWidth: MAX_WIDTH, maxHeight: '100%' },
  panel: { flexShrink: 1, gap: sizes[16], borderBottomStartRadius: 0, borderBottomEndRadius: 0 },
});

export default BottomSheet;
