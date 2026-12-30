import React, {
  Children,
  cloneElement,
  ComponentRef,
  ComponentType,
  createContext,
  isValidElement,
  ReactElement,
  ReactNode,
  Ref,
  useContext,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import type { AccessibilityProps, GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
import { borders, radius, shadows, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import type { IconProps } from '../Icons/types';
import Pressable from '../Pressable';
import Text from '../Text/Text';
import { getWebKeyProps } from '../web';
import { BottomSheetBase } from './BottomSheet';
import Popover from './Popover';
import type { Placement, Rect } from './popoverPosition';

/** Screens narrower than this show the actions in a sheet. */
const SHEET_BREAKPOINT = 600;
const MIN_WIDTH = 160;
const MAX_WIDTH = 280;

interface MenuContextValue {
  choose: (action: () => void) => void;
  close: () => void;
  move: (from: number, offset: number) => void;
  focusEdge: (edge: 'first' | 'last') => void;
  setRef: (index: number, node: ComponentRef<typeof View> | null) => void;
}

const MenuContext = createContext<MenuContextValue | null>(null);
const IndexContext = createContext(0);

export interface MenuItemProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Name of the action, starting with a verb */
  children: string;
  /** Called when the user chooses it, after the menu closes */
  onPress?: (event: GestureResponderEvent) => void;
  /** Use `"danger"` for an action that destroys something */
  intent?: 'neutral' | 'danger';
  /** Icon before the name */
  icon?: ComponentType<IconProps>;
  disabled?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Menu.Item"`. */
  testID?: string;
}

/** One action of a `Menu`. */
function MenuItem({
  ref,
  style,
  children,
  onPress,
  intent = 'neutral',
  icon: Icon,
  disabled = false,
  testID = 'Menu.Item',
}: MenuItemProps) {
  const theme = useTheme();
  const menu = useContext(MenuContext)!;
  const index = useContext(IndexContext);
  const color = disabled ? theme.text.disabled : intent === 'danger' ? theme.feedback.danger.text : theme.text.primary;

  const view = useRef<ComponentRef<typeof View>>(null);
  useImperativeHandle(ref, () => view.current!, []);

  function choose(event: GestureResponderEvent) {
    menu.choose(() => onPress?.(event));
  }

  return (
    <Pressable
      ref={(node) => {
        view.current = node;
        menu.setRef(index, node);
      }}
      testID={testID}
      role="menuitem"
      aria-disabled={disabled}
      disabled={disabled}
      onPress={choose}
      // The arrow keys move between the actions, and Tab leaves the menu.
      {...(Platform.OS === 'web' ? { tabIndex: -1 as const } : {})}
      {...getWebKeyProps({
        ' ': choose,
        ArrowDown: () => menu.move(index, 1),
        ArrowUp: () => menu.move(index, -1),
        Home: () => menu.focusEdge('first'),
        End: () => menu.focusEdge('last'),
        Tab: menu.close,
      })}
      style={[styles.item, style]}
    >
      {Icon && <Icon width={sizes[24]} height={sizes[24]} color={color} />}
      <Text color={color} style={styles.label}>
        {children}
      </Text>
    </Pressable>
  );
}

type TriggerProps = {
  onPress?: ((event: GestureResponderEvent) => void) | null;
  accessibilityLabel?: AccessibilityProps['accessibilityLabel'];
  'aria-label'?: string;
  children?: ReactNode;
};

export interface MenuProps {
  /** The element around the trigger */
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** The control that opens the menu, such as an `IconButton`. It has to accept `onPress`. */
  trigger: ReactElement<TriggerProps>;
  /** The actions, each a `Menu.Item` */
  children: ReactNode;
  /** Name of the menu, also the title of the sheet. Defaults to the label of the trigger. */
  accessibilityLabel?: string;
  /** Side of the trigger to show on, on wide screens, if it fits there. Defaults to `"bottom"`. */
  placement?: Placement;
  /** Name of the button that closes the sheet. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Space to leave under the actions in the sheet, such as the bottom safe area of the screen. Defaults to `0`. */
  bottomInset?: number;
  /** Used to locate this component in end-to-end tests. Defaults to `"Menu"`. */
  testID?: string;
}

/**
 * Actions for one control: next to it on wide screens, and in a `BottomSheet` on narrow ones. To choose a value rather
 * than an action, use a `Select`.
 */
function Menu({
  ref,
  style,
  trigger,
  children,
  accessibilityLabel,
  placement = 'bottom',
  closeLabel,
  bottomInset,
  testID = 'Menu',
}: MenuProps) {
  const theme = useTheme();
  const window = useWindowDimensions();
  const [open, setOpen] = useState(false);
  // Kept after closing, so that the popover stays mounted long enough to say it is gone.
  const [anchor, setAnchor] = useState<Rect>();
  // State rather than a ref, which the handlers given to the trigger must not read.
  const [wrapper, setWrapper] = useState<ComponentRef<typeof View> | null>(null);
  useImperativeHandle(ref, () => wrapper!, [wrapper]);
  const refs = useRef<(ComponentRef<typeof View> | null)[]>([]);
  const pending = useRef<() => void>(undefined);

  const items = Children.toArray(children).filter((child) => isValidElement<MenuItemProps>(child));
  const enabled = items.flatMap((item, index) => (item.props.disabled ? [] : [index]));
  const sheet = window.width < SHEET_BREAKPOINT;
  const label =
    accessibilityLabel ??
    trigger.props.accessibilityLabel ??
    trigger.props['aria-label'] ??
    (typeof trigger.props.children === 'string' ? trigger.props.children : undefined);

  function focus(index: number) {
    (refs.current[index] as unknown as { focus?: () => void } | null)?.focus?.();
  }

  function focusEdge(edge: 'first' | 'last') {
    focus(enabled[edge === 'first' ? 0 : enabled.length - 1]);
  }

  function show() {
    wrapper?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
    setOpen(true);
  }

  function close() {
    setOpen(false);
  }

  function runPending() {
    const action = pending.current;
    pending.current = undefined;
    action?.();
  }

  const menu: MenuContextValue = {
    choose(action) {
      // iOS cannot open a dialog while this one is closing, and the web would give the focus back to an action that is
      // gone. Android has no event for the end.
      if (Platform.OS === 'android') action();
      else pending.current = action;
      close();
    },
    close,
    move: (from, offset) => focus(enabled[(enabled.indexOf(from) + offset + enabled.length) % enabled.length]),
    focusEdge,
    setRef: (index, node) => {
      refs.current[index] = node;
    },
  };

  const list = (
    <MenuContext.Provider value={menu}>
      <View
        testID={`${testID}.List`}
        role="menu"
        aria-label={label}
        // Once laid out, the modal of the web has noted where to give the focus back.
        onLayout={() => Platform.OS === 'web' && focusEdge('first')}
      >
        {items.map((item, index) => (
          <IndexContext.Provider key={item.key} value={index}>
            {item}
          </IndexContext.Provider>
        ))}
      </View>
    </MenuContext.Provider>
  );

  return (
    <View ref={setWrapper} testID={testID} collapsable={false} style={[styles.wrapper, style]}>
      {cloneElement(trigger, {
        'aria-expanded': open,
        ...(Platform.OS === 'web' ? { 'aria-haspopup': 'menu' } : {}),
        ...getWebKeyProps({ ArrowDown: show }),
        onPress: (event: GestureResponderEvent) => {
          trigger.props.onPress?.(event);
          show();
        },
      } as TriggerProps)}
      {sheet ? (
        <BottomSheetBase
          testID={`${testID}.Sheet`}
          visible={open}
          title={label}
          closeLabel={closeLabel}
          bottomInset={bottomInset}
          onClose={close}
          onDismiss={runPending}
        >
          {list}
        </BottomSheetBase>
      ) : (
        anchor && (
          <Popover
            modal
            testID={`${testID}.Popover`}
            visible={open}
            anchor={anchor}
            placement={placement}
            onClose={close}
            onDismiss={runPending}
            style={[
              styles.popover,
              {
                maxHeight: window.height - sizes[16],
                backgroundColor: theme.background.elevated,
                boxShadow: shadows[3].boxShadow,
              },
            ]}
          >
            <ScrollView keyboardShouldPersistTaps="handled">{list}</ScrollView>
          </Popover>
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'flex-start' },
  popover: { minWidth: MIN_WIDTH, maxWidth: MAX_WIDTH, padding: sizes[4], borderRadius: radius[8] },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: sizes[12],
    minHeight: MIN_HIT_SLOP,
    paddingHorizontal: sizes[12],
    paddingVertical: sizes[8],
    borderRadius: radius[8],
    // Inside the item, where the scroll view around the list does not cut it.
    outlineOffset: -borders[2],
  },
  label: { flexShrink: 1 },
});

Menu.Item = MenuItem;

export default Menu;
