import React from 'react';
import { Modal, Pressable, StyleSheet } from 'react-native';

import type { PortalProps } from './Portal';

export interface ModalPortalProps extends PortalProps {
  /** Hides it without unmounting it, so that `onDismiss` is called. Defaults to `true`. */
  visible?: boolean;
  /** Called once it is gone, on iOS and the web */
  onDismiss?: () => void;
}

/**
 * Draws over the app in a modal of its own, which takes the focus. A touch outside, the back button of Android and
 * Escape on the web close it.
 */
function ModalPortal({ children, onClose, visible = true, onDismiss, testID }: ModalPortalProps) {
  return (
    <Modal transparent statusBarTranslucent visible={visible} onRequestClose={onClose} onDismiss={onDismiss}>
      {/* The keyboard of the web leaves with Escape, so it does not need the backdrop. */}
      <Pressable testID={`${testID}.Backdrop`} tabIndex={-1} style={StyleSheet.absoluteFill} onPress={onClose} />
      {children}
    </Modal>
  );
}

export default ModalPortal;
