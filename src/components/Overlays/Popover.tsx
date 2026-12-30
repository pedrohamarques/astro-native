import React, { ReactNode, useState } from 'react';
import { I18nManager, StyleSheet, useWindowDimensions, View } from 'react-native';
import type { LayoutChangeEvent, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import { getPopoverPosition, Placement, Rect } from './popoverPosition';
import ModalPortal, { ModalPortalProps } from './ModalPortal';
import Portal from './Portal';

export interface PopoverProps
  extends
    Pick<ViewProps, 'onPointerEnter' | 'onPointerLeave'>,
    Pick<ModalPortalProps, 'onClose' | 'aria-hidden' | 'visible' | 'onDismiss'> {
  /** Where the trigger is on the screen */
  anchor: Rect;
  /** Side of the trigger to show on, if it fits there */
  placement: Placement;
  /** Takes the focus, and blocks the rest of the app, on the web too. Needed for `visible` and `onDismiss`. */
  modal?: boolean;
  /** Look of the floating box */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  testID: string;
}

/** A box floating next to its trigger. It is measured before it shows, to be placed. */
function Popover({
  anchor,
  placement,
  modal = false,
  style,
  children,
  onClose,
  visible,
  onDismiss,
  testID,
  ...props
}: PopoverProps) {
  const window = useWindowDimensions();
  const [size, setSize] = useState<{ width: number; height: number }>();
  const position =
    size && getPopoverPosition(anchor, size, window, placement, { gap: sizes[8], rtl: I18nManager.isRTL });

  function handleLayout(event: LayoutChangeEvent) {
    const { width, height } = event.nativeEvent.layout;
    setSize({ width, height });
  }

  const box = (
    <View
      testID={testID}
      onPointerEnter={props.onPointerEnter}
      onPointerLeave={props.onPointerLeave}
      onLayout={handleLayout}
      // Laid out out of sight first, at the start of the window, so that it gets its full width.
      style={[styles.popover, style, position ?? styles.measuring]}
    >
      {children}
    </View>
  );

  return modal ? (
    <ModalPortal testID={testID} onClose={onClose} visible={visible} onDismiss={onDismiss}>
      {box}
    </ModalPortal>
  ) : (
    <Portal testID={testID} onClose={onClose} aria-hidden={props['aria-hidden']}>
      {box}
    </Portal>
  );
}

const styles = StyleSheet.create({
  popover: { position: 'absolute' },
  // It must not catch the pointer here, which would count as leaving once it moves into place.
  measuring: { left: 0, top: 0, opacity: 0, pointerEvents: 'none' },
});

export default Popover;
