import React, { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet } from 'react-native';

export interface PortalProps {
  children: ReactNode;
  /** Called when the user asks to close what floats */
  onClose: () => void;
  /** Hides it from screen readers on the web, for what they read elsewhere */
  'aria-hidden'?: boolean;
  testID: string;
}

/** Draws over the app in a window of its own, so that no parent clips it. A touch outside closes it. */
function Portal({ children, onClose, testID }: PortalProps) {
  return (
    <Modal transparent statusBarTranslucent visible onRequestClose={onClose}>
      <Pressable testID={`${testID}.Backdrop`} style={StyleSheet.absoluteFill} onPress={onClose} />
      {children}
    </Modal>
  );
}

export default Portal;
