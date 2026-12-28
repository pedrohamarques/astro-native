import { ComponentRef, useRef } from 'react';
import { Platform, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';

import { getWebKeyProps } from '../components/web';

interface Item {
  disabled?: boolean;
}

/**
 * Keyboard behavior of radio groups and tab lists on the web: the group is one tab stop, and the arrow keys move
 * the selection and the focus together.
 */
export default function useRovingFocus(
  items: Item[],
  selectedIndex: number,
  select: (index: number, event: GestureResponderEvent) => void
) {
  const refs = useRef<(ComponentRef<typeof View> | null)[]>([]);
  const enabled = items.flatMap((item, index) => (item.disabled ? [] : [index]));
  const tabStop = enabled.includes(selectedIndex) ? selectedIndex : enabled[0];

  return function getItemProps(index: number) {
    function move(offset: number) {
      return (event: GestureResponderEvent) => {
        const position = enabled.indexOf(index);
        const next = enabled[(position + offset + enabled.length) % enabled.length];
        (refs.current[next] as unknown as { focus?: () => void } | null)?.focus?.();
        select(next, event);
      };
    }

    return {
      ref: (node: ComponentRef<typeof View> | null) => {
        refs.current[index] = node;
      },
      ...(Platform.OS === 'web' ? { tabIndex: index === tabStop ? (0 as const) : (-1 as const) } : {}),
      ...getWebKeyProps({
        ' ': (event) => select(index, event),
        ArrowRight: move(1),
        ArrowDown: move(1),
        ArrowLeft: move(-1),
        ArrowUp: move(-1),
      }),
    };
  };
}
