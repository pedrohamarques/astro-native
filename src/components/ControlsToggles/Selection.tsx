import React, { ComponentRef, ComponentType, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ColorValue, GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import type { IconProps } from '../Icons/types';
import useControllableState from '../../hooks/useControllableState';
import useRovingFocus from '../../hooks/useRovingFocus';
import Text from '../Text/Text';
import { getFontSize, getItemPadding, getTextVariant } from '../sizes';
import type { Size } from '../sizes';
import { useTheme } from '../../theme';
import { getWebFocusStyle, getWebTargetStyle, HOVER_OPACITY, PressState } from '../web';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

interface SelectionItem {
  /** Text to be shown inside selection */
  label: string;
  /** Value that will be returned when selection is selected */
  value: string;
  /** When provided, shows the icon aside the selection text. */
  icon?: ComponentType<IconProps>;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Items' backgroundColor color when active */
  activeColor?: ColorValue;
  /** Items' text color when active */
  activeTextColor?: ColorValue;
}

interface SelectionProps {
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** List of selection items */
  items: SelectionItem[];
  /** Selected value of a controlled selection */
  value?: string;
  /** Value an uncontrolled selection starts with. Defaults to the first item. */
  defaultValue?: string;
  /** Called when the user selects another item */
  onValueChange?: (value: string, event: GestureResponderEvent) => void;
  /** Name of the group read by screen readers */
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
  /** Used to locate this component in end-to-end tests. Defaults to `"Selection"`. */
  testID?: string;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Define which size selection will have. Defaults to `"medium"`. */
  size?: Size;
  /** Selection border color */
  borderColor?: ColorValue;
}

/**
 * Selection are used when the user wants to select and item in a short list.
 */
function Selection({
  ref,
  style,
  items,
  value,
  defaultValue,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  activeItemColor: activeItemColorProp,
  activeTextColor: activeTextColorProp,
  backgroundColor: backgroundColorProp,
  disabledColor: disabledColorProp,
  textColor: textColorProp,
  borderColor: borderColorProp,
  size = 'medium',
  testID = 'Selection',
}: SelectionProps) {
  const theme = useTheme();
  const [selected, setSelected] = useControllableState(value, defaultValue ?? items[0]?.value);

  const activeItemColor = activeItemColorProp ?? theme.action.background;
  const activeTextColor = activeTextColorProp ?? theme.action.text;
  const backgroundColor = backgroundColorProp ?? theme.background.subtle;
  const textColor = textColorProp ?? theme.action.foreground;
  const disabledColor = disabledColorProp ?? theme.text.disabled;
  const borderColor = borderColorProp ?? theme.action.background;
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
    <View ref={ref} testID={testID} role="radiogroup" aria-label={accessibilityLabel} style={[styles.container, style]}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const active = selected === item.value;
        const itemDisabled = disabled || Boolean(item.disabled);
        const itemBackgroundColor = itemDisabled
          ? theme.background.disabled
          : active
            ? (item.activeColor ?? activeItemColor)
            : backgroundColor;
        const color = itemDisabled ? disabledColor : active ? (item.activeTextColor ?? activeTextColor) : textColor;
        const iconSize = getFontSize(size) * 1.5;

        return (
          <Pressable
            {...getItemProps(index)}
            testID={`${testID}.Item.Pressable-${item.value}`}
            key={item.value}
            role="radio"
            aria-label={item.label}
            aria-checked={active}
            aria-disabled={itemDisabled}
            style={({ hovered }: PressState) => [
              styles.item,
              {
                backgroundColor: itemBackgroundColor,
                borderColor: itemDisabled ? theme.border.disabled : borderColor,
                borderWidth: active ? 0 : 1,
                paddingHorizontal: getItemPadding(size),
              },
              getWebTargetStyle(),
              getWebFocusStyle(theme.border.focus),
              hovered && { opacity: HOVER_OPACITY },
            ]}
            onPress={(event) => select(index, event)}
            disabled={itemDisabled}
          >
            {Icon && <Icon testID={`Selection.Item.Icon-${item.value}`} color={color} size={iconSize} />}
            <Text
              variant={getTextVariant(size)}
              style={{ marginStart: Icon ? sizes[8] : 0 }}
              color={color}
              align="center"
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', flexGrow: 0, flexShrink: 0, padding: sizes[4] },
  item: {
    alignItems: 'center',
    borderRadius: radius[8],
    flexGrow: 0,
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
    minWidth: '80%',
    paddingVertical: sizes[8],
  },
});

export default Selection;
export type { SelectionProps, SelectionItem };
