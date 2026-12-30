import React, { ReactNode } from 'react';
import { Animated, KeyboardAvoidingView, Modal as RNModal, Platform, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, ModalProps as RNModalProps, NativeSyntheticEvent, ViewStyle } from 'react-native';

import { useTheme } from '../../theme';
import ToastViewport from '../Feedback/ToastViewport';

/** The event that closed an overlay. Escape on the web has none. */
export type OverlayCloseEvent = GestureResponderEvent | NativeSyntheticEvent<unknown>;

interface OverlayProps {
  visible: boolean;
  onClose?: (event?: OverlayCloseEvent) => void;
  dismissible: boolean;
  /** Whether a touch on the scrim closes it too, when `dismissible`. Defaults to `true`. */
  closeOnBackdrop?: boolean;
  accessibilityLabel?: string;
  /** Called once it is gone, on iOS and the web */
  onDismiss?: () => void;
  animationType: RNModalProps['animationType'];
  /** Where the panel sits, and the space around it */
  containerStyle: ViewStyle;
  /** Fades the scrim together with a panel that animates itself */
  backdropOpacity?: Animated.Value;
  testID: string;
  children: ReactNode;
}

/**
 * The window shared by `Modal` and `BottomSheet`: a scrim over the screen, with a panel on it. React Native's `Modal`
 * handles the back button on Android, and `react-native-web` traps the focus, returns it on close and listens for
 * Escape.
 */
function Overlay({
  visible,
  onClose,
  dismissible,
  closeOnBackdrop = true,
  accessibilityLabel,
  onDismiss,
  animationType,
  containerStyle,
  backdropOpacity,
  testID,
  children,
}: OverlayProps) {
  const theme = useTheme();

  function close(event?: OverlayCloseEvent) {
    if (dismissible) onClose?.(event);
  }

  return (
    <RNModal
      testID={testID}
      visible={visible}
      transparent
      statusBarTranslucent
      animationType={animationType}
      onRequestClose={close}
      onDismiss={onDismiss}
      // Names the dialog element of `react-native-web`.
      aria-label={accessibilityLabel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'web' ? undefined : 'padding'}
        style={[styles.container, containerStyle]}
      >
        {/* A plain view, so that the focus trap of the web does not start on the scrim. */}
        <Animated.View
          testID={`${testID}.Backdrop`}
          aria-hidden
          style={[StyleSheet.absoluteFill, { backgroundColor: theme.overlay, opacity: backdropOpacity ?? 1 }]}
          onStartShouldSetResponder={() => dismissible && closeOnBackdrop}
          onResponderRelease={close}
        />
        {children}
      </KeyboardAvoidingView>
      {/* Toasts shown while the overlay is open belong above it. */}
      <View style={styles.toasts}>
        <ToastViewport />
      </View>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  toasts: { position: 'absolute', top: 0, bottom: 0, start: 0, end: 0, pointerEvents: 'box-none' },
});

export default Overlay;
