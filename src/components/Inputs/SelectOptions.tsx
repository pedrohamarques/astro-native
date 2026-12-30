import React, { ComponentRef, useEffect, useRef, useState } from 'react';
import { FlatList, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';
import { radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import CheckIcon from '../../icons/CheckIcon';
import { useTheme } from '../../theme';
import { MIN_HIT_SLOP } from '../constants';
import Text from '../Text/Text';
import { getWebKeyProps } from '../web';
import { ICON_SIZE } from './useField';
import Pressable from '../Pressable';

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
  /**
   * The option that the keys of an input act on. With it, the focus stays in that input, which names this option with
   * `aria-activedescendant`, and the options cannot be focused.
   */
  activeIndex?: number;
  /** ID of the list of the web. The one of each option adds its position. */
  id?: string;
}

/** How many heights of the list stay rendered, so that the arrow keys find the next options */
const WINDOW_SIZE = 5;
/** Options left in view above the selected one */
const OPTIONS_ABOVE = 2;

/** ID of an option of the list, on the web */
export function getOptionId(id: string, index: number) {
  return `${id}option${index}`;
}

/**
 * The height of each option and where it starts, which the list needs to open far down without rendering what is
 * above. Labels that wrap make an option taller than this, which only makes the scroll bar less exact.
 */
function getLayouts(options: SelectOption[], fontScale: number) {
  let offset = 0;

  return options.map((option, index) => {
    const description = option.description === undefined ? 0 : textStyles.bodySmall.lineHeight;
    const texts = (textStyles.bodyMedium.lineHeight + description) * fontScale;
    const length = Math.max(MIN_HIT_SLOP, texts + 2 * sizes[8]);
    offset += length;

    return { index, length, offset: offset - length };
  });
}

/**
 * The list of a `Select`, which opens on the selected option. It only renders the options near the visible ones. On the
 * web, it is one tab stop, the arrow keys move the focus, and Enter or Space choose.
 */
function SelectOptions({ options, selected, onSelect, accessibilityLabel, activeIndex, id }: SelectOptionsProps) {
  const theme = useTheme();
  const list = useRef<FlatList<SelectOption>>(null);
  const refs = useRef<(ComponentRef<typeof View> | null)[]>([]);
  // An option to focus once it is rendered
  const pendingFocus = useRef<number>(undefined);
  const enabled = options.flatMap((option, index) => (option.disabled ? [] : [index]));
  const selectedIndex = options.findIndex((option) => option.value === selected);
  const tabStop = enabled.includes(selectedIndex) ? selectedIndex : enabled[0];
  const { fontScale } = useWindowDimensions();
  const layouts = getLayouts(options, fontScale);
  const firstShown = Math.max(0, selectedIndex - OPTIONS_ABOVE);
  // While `initialScrollIndex` is set, the list renders nothing new at the very top, so it is dropped after the
  // first scroll.
  const [scrolled, setScrolled] = useState(false);
  const driven = activeIndex !== undefined;
  const offset = useRef(0);
  const height = useRef(0);
  const active = driven ? layouts[activeIndex] : undefined;
  const activeStart = active?.offset;
  const activeEnd = active && active.offset + active.length;

  // Keeps the active option in view, scrolling only as far as needed.
  useEffect(() => {
    if (activeStart === undefined || activeEnd === undefined || !height.current) return;

    let next: number;
    if (activeStart < offset.current) next = activeStart;
    else if (activeEnd > offset.current + height.current) next = activeEnd - height.current;
    else return;

    offset.current = next;
    list.current?.scrollToOffset({ offset: next, animated: false });
  }, [activeStart, activeEnd]);

  function focusNode(node: ComponentRef<typeof View> | null) {
    (node as unknown as { focus?: () => void } | null)?.focus?.();
  }

  function setOptionRef(index: number, node: ComponentRef<typeof View> | null) {
    refs.current[index] = node;
    if (node && pendingFocus.current === index) {
      pendingFocus.current = undefined;
      focusNode(node);
    }
  }

  function focus(index: number, offset: number) {
    const next = enabled[(enabled.indexOf(index) + offset + enabled.length) % enabled.length];
    const node = refs.current[next];
    if (node) {
      focusNode(node);
    } else {
      // Far away, as when going from the first option to the last.
      pendingFocus.current = next;
      list.current?.scrollToIndex({ index: next, viewPosition: 0.5, animated: false });
    }
  }

  function renderOption({ item: option, index }: { item: SelectOption; index: number }) {
    const isSelected = index === selectedIndex;
    const color = option.disabled ? theme.text.disabled : theme.text.primary;

    return (
      <Pressable
        ref={(node) => setOptionRef(index, node)}
        testID={`Select.Option.${option.value}`}
        nativeID={id === undefined ? undefined : getOptionId(id, index)}
        role="option"
        aria-selected={isSelected}
        aria-disabled={option.disabled}
        // Not every option is rendered, so screen readers cannot count them.
        {...(Platform.OS === 'web' ? { 'aria-posinset': index + 1, 'aria-setsize': options.length } : {})}
        disabled={option.disabled}
        onPress={(event) => onSelect(option.value, event)}
        {...(Platform.OS === 'web' ? { tabIndex: !driven && index === tabStop ? (0 as const) : (-1 as const) } : {})}
        {...getWebKeyProps({
          ' ': (event) => onSelect(option.value, event),
          ArrowDown: () => focus(index, 1),
          ArrowUp: () => focus(index, -1),
        })}
        style={[
          styles.option,
          (driven ? index === activeIndex : isSelected) && { backgroundColor: theme.background.subtle },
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
  }

  return (
    // React Native does not type the `listbox` role, which the web needs around options.
    <View {...({ role: 'listbox' } as object)} nativeID={id} aria-label={accessibilityLabel} style={styles.listbox}>
      <FlatList
        ref={list}
        testID="Select.List"
        data={options}
        keyExtractor={(option) => `${typeof option.value}:${option.value}`}
        renderItem={renderOption}
        extraData={`${selected}:${activeIndex}`}
        getItemLayout={(_, index) => layouts[index]}
        initialScrollIndex={!scrolled && firstShown > 0 ? firstShown : undefined}
        onLayout={(event) => {
          height.current = event.nativeEvent.layout.height;
        }}
        onScroll={(event) => {
          offset.current = event.nativeEvent.contentOffset.y;
          setScrolled(true);
        }}
        scrollEventThrottle={16}
        windowSize={WINDOW_SIZE}
        keyboardShouldPersistTaps="handled"
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listbox: { flexShrink: 1, minHeight: 0 },
  list: { flexGrow: 0 },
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
