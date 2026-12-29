import React, { cloneElement, ComponentRef, ReactElement, Ref, useEffect, useId, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import type { AccessibilityProps, GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import type { Rect, TooltipPlacement } from './tooltipPosition';
import TooltipPortal from './TooltipPortal';

/** Time to move the pointer from the trigger to the tooltip before it closes. */
const CLOSE_DELAY = 100;

type TriggerProps = {
  onLongPress?: ((event: GestureResponderEvent) => void) | null;
  accessibilityHint?: AccessibilityProps['accessibilityHint'];
};

export interface TooltipProps {
  /** The element around the trigger */
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Short text that explains the trigger. It cannot hold anything to press. */
  label: string;
  /** The control the tooltip is about, such as an `IconButton`. It has to accept `onLongPress`. */
  children: ReactElement<TriggerProps>;
  /** Side of the trigger to show on, if it fits there. Defaults to `"top"`. */
  placement?: TooltipPlacement;
  /** Used to locate this component in end-to-end tests. Defaults to `"Tooltip"`. */
  testID?: string;
}

/**
 * Explains a control in a few words. It shows while the pointer is over the trigger or the keyboard focus is on it, and
 * on a touch screen after a long press. Never put in it what the user needs to do the task, since many will not see it.
 */
function Tooltip({ ref, style, label, children, placement = 'top', testID = 'Tooltip' }: TooltipProps) {
  const [anchor, setAnchor] = useState<Rect>();
  const trigger = useRef<ComponentRef<typeof View>>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const descriptionId = useId();
  const web = Platform.OS === 'web';

  useEffect(() => () => clearTimeout(closing.current), []);

  function open() {
    clearTimeout(closing.current);
    trigger.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
  }

  function close() {
    clearTimeout(closing.current);
    setAnchor(undefined);
  }

  function closeSoon() {
    clearTimeout(closing.current);
    closing.current = setTimeout(close, CLOSE_DELAY);
  }

  function setRef(node: ComponentRef<typeof View> | null) {
    trigger.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }

  return (
    <View
      ref={setRef}
      testID={testID}
      collapsable={false}
      style={[styles.wrapper, style]}
      {...(web ? { onPointerEnter: open, onPointerLeave: closeSoon, onFocus: open, onBlur: close } : {})}
    >
      {cloneElement(children, {
        // The web reads the description of the trigger, and native screen readers its hint.
        ...(web ? { 'aria-describedby': descriptionId } : {}),
        accessibilityHint: children.props.accessibilityHint ?? (web ? undefined : label),
        onLongPress: (event: GestureResponderEvent) => {
          children.props.onLongPress?.(event);
          open();
        },
      })}
      {web && (
        <Text nativeID={descriptionId} style={styles.description}>
          {label}
        </Text>
      )}
      {anchor && (
        <TooltipPortal
          testID={`${testID}.Bubble`}
          label={label}
          anchor={anchor}
          placement={placement}
          onClose={close}
          onPointerEnter={() => clearTimeout(closing.current)}
          onPointerLeave={closeSoon}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'flex-start' },
  // Read through `aria-describedby`, which includes hidden elements.
  description: { display: 'none' },
});

export default Tooltip;
