import React, { ComponentRef, useRef } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';
import { opacity, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import CheckIcon from '../../icons/CheckIcon';
import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import Text from '../Text/Text';
import { getWebFocusStyle, getWebKeyProps, HOVER_OPACITY, PressState } from '../web';
import { ICON_SIZE } from './useField';

export interface SelectOption {
  /** Text of the option */
  label: string;
  /** Value the option represents */
  value: string | number | boolean;
  /** Secondary text, under the label */
  description?: string;
  /** Disables any user interaction with the option. Defaults to `false`. */
  disabled?: boolean;
}

interface SelectOptionsProps {
  options: SelectOption[];
  selected: SelectOption['value'] | null;
  onSelect: (value: SelectOption['value'], event: GestureResponderEvent) => void;
  accessibilityLabel: string;
}

/**
 * The list of a `Select`. On the web, it is one tab stop, the arrow keys move the focus, and Enter or Space choose.
 */
function SelectOptions({ options, selected, onSelect, accessibilityLabel }: SelectOptionsProps) {
  const theme = useTheme();
  const refs = useRef<(ComponentRef<typeof View> | null)[]>([]);
  const enabled = options.flatMap((option, index) => (option.disabled ? [] : [index]));
  const selectedIndex = options.findIndex((option) => option.value === selected);
  const tabStop = enabled.includes(selectedIndex) ? selectedIndex : enabled[0];

  function focus(index: number, offset: number) {
    const next = enabled[(enabled.indexOf(index) + offset + enabled.length) % enabled.length];
    (refs.current[next] as unknown as { focus?: () => void } | null)?.focus?.();
  }

  return (
    // React Native does not type the `listbox` role, which the web needs around options.
    <View {...({ role: 'listbox' } as object)} aria-label={accessibilityLabel}>
      {options.map((option, index) => {
        const isSelected = index === selectedIndex;
        const color = option.disabled ? theme.text.disabled : theme.text.primary;

        return (
          <Pressable
            key={`${typeof option.value}:${option.value}`}
            ref={(node) => {
              refs.current[index] = node;
            }}
            testID={`Select.Option.${option.value}`}
            role="option"
            aria-selected={isSelected}
            aria-disabled={option.disabled}
            disabled={option.disabled}
            onPress={(event) => onSelect(option.value, event)}
            {...(Platform.OS === 'web' ? { tabIndex: index === tabStop ? (0 as const) : (-1 as const) } : {})}
            {...getWebKeyProps({
              ' ': (event) => onSelect(option.value, event),
              ArrowDown: () => focus(index, 1),
              ArrowUp: () => focus(index, -1),
            })}
            style={({ hovered, pressed }: PressState) => [
              styles.option,
              isSelected && { backgroundColor: theme.background.subtle },
              getWebFocusStyle(theme.border.focus),
              hovered && { opacity: HOVER_OPACITY },
              pressed && { opacity: opacity.pressed },
            ]}
          >
            <View style={styles.texts}>
              <Text color={color}>{option.label}</Text>
              {option.description !== undefined && (
                <Text variant="bodySmall" color={option.disabled ? color : theme.text.secondary}>
                  {option.description}
                </Text>
              )}
            </View>
            {isSelected && <CheckIcon width={ICON_SIZE} height={ICON_SIZE} color={theme.action.foreground} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: sizes[12],
    minHeight: MIN_HIT_SLOP,
    paddingHorizontal: sizes[12],
    paddingVertical: sizes[8],
    borderRadius: radius[8],
  },
  texts: { flex: 1 },
});

export default SelectOptions;
