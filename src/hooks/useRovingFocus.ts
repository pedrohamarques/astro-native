import { ComponentRef, useRef } from 'react';
import { Platform, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';

import { getWebKeyProps } from '../components/web';

interface Item {
  disabled?: boolean;
}

/** Arrow keys only work on the web, where `I18nManager` does not say the direction of the page. */
function isRightToLeft(event: GestureResponderEvent) {
  // Typed here, because apps compile this file without the DOM types.
  const { getComputedStyle } = globalThis as { getComputedStyle?: (element: unknown) => { direction: string } };
  const target = event.target as unknown;

  return Boolean(target) && getComputedStyle?.(target).direction === 'rtl';
}

/**
 * Keyboard behavior of radio groups and tab lists on the web: the group is one tab stop, and the arrow, Home and
 * End keys move the selection and the focus together.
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
    function goTo(next: number, event: GestureResponderEvent) {
      (refs.current[next] as unknown as { focus?: () => void } | null)?.focus?.();
      select(next, event);
    }

    function move(offset: number, event: GestureResponderEvent) {
      goTo(enabled[(enabled.indexOf(index) + offset + enabled.length) % enabled.length], event);
    }

    return {
      ref: (node: ComponentRef<typeof View> | null) => {
        refs.current[index] = node;
      },
      ...(Platform.OS === 'web' ? { tabIndex: index === tabStop ? (0 as const) : (-1 as const) } : {}),
      ...getWebKeyProps({
        ' ': (event) => select(index, event),
        ArrowRight: (event) => move(isRightToLeft(event) ? -1 : 1, event),
        ArrowDown: (event) => move(1, event),
        ArrowLeft: (event) => move(isRightToLeft(event) ? 1 : -1, event),
        ArrowUp: (event) => move(-1, event),
        Home: (event) => goTo(enabled[0], event),
        End: (event) => goTo(enabled[enabled.length - 1], event),
      }),
    };
  };
}
