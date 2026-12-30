/// <reference lib="dom" />
import React, { ComponentRef, useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';
import { zIndex } from '@pedrohalmeida/astro-tokens/native';

import type { PortalProps } from './Portal';

/** `react-native-web` draws its modals at this level, and what floats can be inside one. */
const MODAL_LEVEL = 9999;

/** Draws at the end of the page, so that no parent clips it or draws over it. Escape and scrolling the page close it. */
function Portal({ children, onClose, 'aria-hidden': ariaHidden }: PortalProps) {
  const layer = useRef<ComponentRef<typeof View>>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;

      // A modal closes when the key goes up, and the first Escape is for what floats over it.
      window.addEventListener('keyup', (up) => up.stopPropagation(), { capture: true, once: true });
      onClose();
    }

    // What floats may scroll on its own, such as a long list.
    function handleScroll(event: Event) {
      const element = layer.current as unknown as { contains?: (node: unknown) => boolean } | null;
      if (!element?.contains?.(event.target)) onClose();
    }

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('scroll', handleScroll, true);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('scroll', handleScroll, true);
    };
  }, [onClose]);

  return createPortal(
    <View ref={layer} aria-hidden={ariaHidden} style={styles.layer}>
      {children}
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

export default Portal;
