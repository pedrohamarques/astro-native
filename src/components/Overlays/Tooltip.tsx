import React, {
  cloneElement,
  ComponentRef,
  ReactElement,
  Ref,
  useEffect,
  useId,
  useImperativeHandle,
  useState,
} from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import type { AccessibilityProps, GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import { radius, shadows, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import LibraryText from '../Text/Text';
import Popover from './Popover';
import type { Placement, Rect } from './popoverPosition';

export type TooltipPlacement = Placement;

const MAX_WIDTH = 240;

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
  // State rather than refs, which the handlers given to the trigger must not read.
  const [trigger, setTrigger] = useState<ComponentRef<typeof View> | null>(null);
  const [closing, setClosing] = useState(false);
  const descriptionId = useId();
  const theme = useTheme();
  const web = Platform.OS === 'web';

  useImperativeHandle(ref, () => trigger!, [trigger]);

  function open() {
    setClosing(false);
    trigger?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
  }

  function close() {
    setClosing(false);
    setAnchor(undefined);
  }

  function closeSoon() {
    setClosing(true);
  }

  useEffect(() => {
    if (!closing) return;

    const timeout = setTimeout(close, CLOSE_DELAY);

    return () => clearTimeout(timeout);
  }, [closing]);

  return (
    <View
      ref={setTrigger}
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
        <Popover
          testID={`${testID}.Bubble`}
          anchor={anchor}
          placement={placement}
          onClose={close}
          onPointerEnter={() => setClosing(false)}
          onPointerLeave={closeSoon}
          // Screen readers read the description of the trigger instead.
          aria-hidden
          style={[styles.bubble, { backgroundColor: theme.background.inverse, boxShadow: shadows[2].boxShadow }]}
        >
          <LibraryText variant="caption" color={theme.text.inverse}>
            {label}
          </LibraryText>
        </Popover>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'flex-start' },
  // Read through `aria-describedby`, which includes hidden elements.
  description: { display: 'none' },
  bubble: { maxWidth: MAX_WIDTH, paddingHorizontal: sizes[8], paddingVertical: sizes[4], borderRadius: radius[8] },
});

export default Tooltip;
