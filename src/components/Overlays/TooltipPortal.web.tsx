/// <reference lib="dom" />
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';
import { zIndex } from '@pedrohalmeida/astro-tokens/native';

import TooltipBubble from './TooltipBubble';
import type { TooltipPortalProps } from './TooltipPortal';

/** `react-native-web` draws its modals at this level, and a tooltip can be inside one. */
const MODAL_LEVEL = 9999;

/**
 * Draws the tooltip at the end of the page, so that no parent clips it or draws over it. Escape and scrolling close it.
 */
function TooltipPortal({ onClose, ...props }: TooltipPortalProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;

      // A modal closes when the key goes up, and the first Escape is for the tooltip.
      window.addEventListener('keyup', (up) => up.stopPropagation(), { capture: true, once: true });
      onClose();
    }

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('scroll', onClose, true);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('scroll', onClose, true);
    };
  }, [onClose]);

  return createPortal(
    // Hidden from screen readers, which read the description of the trigger.
    <View aria-hidden style={styles.layer}>
      <TooltipBubble {...props} />
    </View>,
    document.body
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'fixed' as ViewStyle['position'],
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: MODAL_LEVEL + zIndex.tooltip,
    pointerEvents: 'box-none',
  },
});

export default TooltipPortal;
