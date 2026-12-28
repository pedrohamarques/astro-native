import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ColorValue } from 'react-native';

import { IconID } from '../Icons/types';
import useDidMount from '../../hooks/useDidMount';
import { getSecondaryTextFromSize } from '../Text/utils';
import { getIcon } from '../Buttons/utils';
import { getFontSize } from '../sizes';
import type { Size } from '../sizes';
import { useTheme } from '../../theme';

interface SelectionItem {
  /** Text to be shown inside selection */
  label: string;
  /** Value that will be returned when selection is selected */
  value: string;
  /** When provided, shows Icon aside selection text. */
  icon?: IconID;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Items' backgroundColor color when active */
  activeColor?: ColorValue;
  /** Items' text color when active */
  activeTextColor?: ColorValue;
}

interface SelectionProps {
  /** List of selection items */
  items: SelectionItem[];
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
  /** Callback called when a selection is selected */
  onChange: (value: string) => void;
  /** When provided, defines which selection will be selected at first */
  defaultSelected?: string;
}

/**
 * Selection are used when the user wants to select and item in a short list.
 */
function Selection({
  disabled = false,
  activeItemColor: activeItemColorProp,
  activeTextColor: activeTextColorProp,
  backgroundColor: backgroundColorProp,
  defaultSelected,
  disabledColor: disabledColorProp,
  textColor: textColorProp,
  onChange,
  items,
  borderColor: borderColorProp,
  size = 'medium',
  testID = 'Selection',
}: SelectionProps) {
  const didMount = useDidMount();
  const theme = useTheme();
  const TextComponent = getSecondaryTextFromSize(size);
  const [selectedItem, setSelectedItem] = useState(defaultSelected || items[0].value);

  const activeItemColor = activeItemColorProp ?? theme.action.background;
  const activeTextColor = activeTextColorProp ?? theme.action.text;
  const backgroundColor = backgroundColorProp ?? theme.background.subtle;
  const textColor = textColorProp ?? theme.action.foreground;
  const disabledColor = disabledColorProp ?? theme.text.disabled;
  const borderColor = borderColorProp ?? theme.action.background;

  function handlePress(value: string) {
    return function () {
      if (value !== selectedItem) {
        setSelectedItem(value);
      }
    };
  }

  useEffect(() => {
    if (didMount) {
      onChange(selectedItem);
    }
  }, [selectedItem]);

  return (
    <View testID={testID} style={styles.container}>
      {items.map((item) => {
        const Icon = getIcon(item.icon ?? '');
        const active = selectedItem === item.value;
        const itemBackgroundColor =
          item.disabled || disabled
            ? theme.background.disabled
            : active
              ? (item.activeColor ?? activeItemColor)
              : backgroundColor;
        const color =
          item.disabled || disabled ? disabledColor : active ? (item.activeTextColor ?? activeTextColor) : textColor;
        const iconSize = getFontSize(size) * 1.5;
        const borderWidth = active ? 0 : 1;
        const itemBorderColor = item.disabled || disabled ? theme.border.disabled : borderColor;

        return (
          <Pressable
            testID={`${testID}.Item.Pressable-${item.value}`}
            key={item.value}
            style={[
              styles.item,
              {
                backgroundColor: itemBackgroundColor,
                borderColor: itemBorderColor,
                borderWidth,
                paddingHorizontal: iconSize,
              },
            ]}
            onPress={handlePress(item.value)}
            disabled={item.disabled || disabled}
          >
            <Icon testID={`Selection.Item.Icon-${item.value}`} color={color} width={iconSize} height={iconSize} />
            <TextComponent style={{ marginLeft: item.icon ? 8 : 0 }} color={color}>
              {item.label}
            </TextComponent>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', flexGrow: 0, flexShrink: 0, padding: 4 },
  item: {
    alignItems: 'center',
    borderRadius: 8,
    flexGrow: 0,
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
    minWidth: '80%',
    paddingVertical: 8,
  },
  itemWithBorderBottom: {
    borderBottomWidth: 2,
    borderRadius: 0,
    paddingBottom: 12,
    paddingVertical: 0,
  },
});

export default Selection;
export type { SelectionProps, SelectionItem };
