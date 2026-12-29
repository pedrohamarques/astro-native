import React from 'react';
import { Modal, Pressable, StyleSheet } from 'react-native';

import TooltipBubble, { TooltipBubbleProps } from './TooltipBubble';

export type TooltipPortalProps = TooltipBubbleProps & { onClose: () => void };

/** Draws the tooltip in a window of its own, so that no parent clips it. A touch anywhere closes it. */
function TooltipPortal({ onClose, ...props }: TooltipPortalProps) {
  return (
    <Modal transparent statusBarTranslucent visible onRequestClose={onClose}>
      <Pressable testID={`${props.testID}.Backdrop`} style={StyleSheet.absoluteFill} onPress={onClose} />
      <TooltipBubble {...props} />
    </Modal>
  );
}

export default TooltipPortal;
