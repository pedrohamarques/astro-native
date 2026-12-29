import React, { ComponentRef, Ref } from 'react';
import { Platform, StyleSheet } from 'react-native';
import type { StyleProp, View, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import useReducedMotion from '../../hooks/useReducedMotion';
import Card from '../Content/Card';
import DialogContent, { DialogProps } from './DialogContent';
import Overlay from './Overlay';

/** The widest a dialog gets on large screens. */
const MAX_WIDTH = 480;

export interface ModalProps extends DialogProps {
  /** The panel of the dialog */
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Used to locate this component in end-to-end tests. Defaults to `"Modal"`. */
  testID?: string;
}

/**
 * A dialog over the screen, for a decision or a short task that must be finished or dismissed before going on. Give it
 * a `title`, or an `accessibilityLabel` without one. Use a `BottomSheet` for a list of choices on small screens, and a
 * `Banner` or a toast for a message that does not need an answer.
 */
function Modal({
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
  testID = 'Modal',
}: ModalProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Overlay
      testID={testID}
      visible={visible}
      onClose={onClose}
      dismissible={dismissible}
      accessibilityLabel={accessibilityLabel ?? title}
      animationType={reducedMotion ? 'none' : 'fade'}
      containerStyle={styles.container}
    >
      <Card
        ref={ref}
        testID={`${testID}.Panel`}
        elevation={4}
        padding={24}
        // Keeps screen readers inside the dialog. On the web, the dialog element says so already.
        aria-modal={Platform.OS === 'web' ? undefined : true}
        style={[styles.panel, style]}
      >
        <DialogContent
          testID={testID}
          title={title}
          footer={footer}
          onClose={onClose}
          dismissible={dismissible}
          closeLabel={closeLabel}
        >
          {children}
        </DialogContent>
      </Card>
    </Overlay>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: sizes[24] },
  panel: { width: '100%', maxWidth: MAX_WIDTH, maxHeight: '100%', gap: sizes[16] },
});

export default Modal;
