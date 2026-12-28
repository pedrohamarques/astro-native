import React, { ComponentRef, ComponentType, Ref } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import type { ColorValue, GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import type { IconProps } from '../Icons/types';
import useControllableState from '../../hooks/useControllableState';
import useRovingFocus from '../../hooks/useRovingFocus';
import { getSecondaryTextFromSize } from '../Text/utils';
import { getFontSize } from '../sizes';
import type { Size } from '../sizes';
import { useTheme } from '../../theme';
import { getWebFocusStyle, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';

interface TabItem {
  /** Text to be shown inside tab */
  label: string;
  /** Value that will be returned when tab is selected */
  value: string;
  /** When provided, shows the icon aside the tab text. */
  icon?: ComponentType<IconProps>;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Items' backgroundColor color when active */
  activeColor?: ColorValue;
  /** Items' text color when active */
  activeTextColor?: ColorValue;
}

interface TabsProps {
  ref?: Ref<ComponentRef<typeof ScrollView>>;
  style?: StyleProp<ViewStyle>;
  /** List of tab items */
  items: TabItem[];
  /** Selected value of controlled tabs */
  value?: string;
  /** Value uncontrolled tabs start with. Defaults to the first item. */
  defaultValue?: string;
  /** Called when the user selects another tab */
  onValueChange?: (value: string, event: GestureResponderEvent) => void;
  /** Name of the tab list read by screen readers */
  accessibilityLabel?: string;
  /** Items' text color when not active */
  textColor?: ColorValue;
  /** Items' text color when disabled */
  disabledColor?: ColorValue;
  /** Items' text color when active */
  activeTextColor?: ColorValue;
  /** Items' backgroundColor color when active */
  activeItemColor?: ColorValue;
  /** Items' backgroundColor color when not active */
  backgroundColor?: ColorValue;
  /** Define items borderBottom if true */
  borderBottom?: boolean;
  /** Used to locate this component in end-to-end tests. Defaults to `"Tabs"`. */
  testID?: string;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Define which size tab will have. Defaults to `"medium"`. */
  size?: Size;
  /** Tab border color */
  borderColor?: ColorValue;
  /** When provided, defines tab alignemt */
  alignment?: 'left' | 'center' | 'right';
}

const ALIGNMENT = { left: 'flex-start', center: 'center', right: 'flex-end' } as const;

/**
 * Tabs are used when the user can quickly navigate and switch between views and states of the same context.
 */
function Tabs({
  ref,
  style,
  items,
  value,
  defaultValue,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  activeItemColor = 'transparent',
  activeTextColor: activeTextColorProp,
  backgroundColor = 'transparent',
  borderBottom = false,
  disabledColor: disabledColorProp,
  textColor: textColorProp,
  borderColor = 'transparent',
  size = 'medium',
  testID = 'Tabs',
  alignment = 'left',
}: TabsProps) {
  const theme = useTheme();
  const TextComponent = getSecondaryTextFromSize(size);
  const [selected, setSelected] = useControllableState(value, defaultValue ?? items[0]?.value);

  const textColor = textColorProp ?? theme.text.primary;
  const activeTextColor = activeTextColorProp ?? theme.action.foreground;
  const disabledColor = disabledColorProp ?? theme.text.disabled;
  const enabledItems = items.map((item) => ({ disabled: disabled || item.disabled }));

  function select(index: number, event: GestureResponderEvent) {
    const next = items[index].value;
    if (next === selected) return;

    setSelected(next);
    onValueChange?.(next, event);
  }

  const getItemProps = useRovingFocus(
    enabledItems,
    items.findIndex((item) => item.value === selected),
    select
  );

  return (
    <ScrollView
      ref={ref}
      testID={testID}
      role="tablist"
      aria-label={accessibilityLabel}
      style={[styles.container, { backgroundColor, borderColor }, style]}
      horizontal
      contentContainerStyle={{
        flexGrow: 1,
        flexDirection: 'row',
        justifyContent: ALIGNMENT[alignment],
        paddingEnd: Math.max(items.length * 2 - 1, 0),
      }}
      showsHorizontalScrollIndicator={false}
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        const active = selected === item.value;
        const itemDisabled = disabled || Boolean(item.disabled);
        const itemBackgroundColor =
          itemDisabled || borderBottom
            ? 'transparent'
            : active
              ? (item.activeColor ?? activeItemColor)
              : backgroundColor;
        const color = itemDisabled ? disabledColor : active ? (item.activeTextColor ?? activeTextColor) : textColor;
        const iconSize = getFontSize(size) * 1.5;

        return (
          <Pressable
            {...getItemProps(index)}
            testID={`Tabs.Item.Pressable-${item.value}`}
            key={item.value}
            role="tab"
            aria-label={item.label}
            aria-selected={active}
            aria-disabled={itemDisabled}
            style={({ hovered }: PressState) => [
              styles.item,
              borderBottom && styles.itemWithBorderBottom,
              {
                backgroundColor: itemBackgroundColor,
                paddingHorizontal: iconSize,
                borderBottomColor: color,
              },
              getWebTargetStyle(),
              getWebFocusStyle(theme.border.focus),
              hovered && { opacity: HOVER_OPACITY },
            ]}
            onPress={(event) => select(index, event)}
            disabled={itemDisabled}
          >
            {Icon && <Icon testID={`Tabs.Item.Icon-${item.value}`} color={color} size={iconSize} />}
            <TextComponent style={{ marginStart: Icon ? 8 : 0 }} color={color}>
              {item.label}
            </TextComponent>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', flexGrow: 0, flexShrink: 0, padding: 4, borderRadius: 24, borderWidth: 1 },
  item: {
    minWidth: 68,
    paddingVertical: 4,
    paddingBottom: 6,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 0,
    flexShrink: 0,
  },
  itemWithBorderBottom: {
    borderRadius: 0,
    paddingBottom: 12,
    paddingVertical: 0,
    borderBottomWidth: 2,
  },
});

export default Tabs;
export type { TabsProps, TabItem };
