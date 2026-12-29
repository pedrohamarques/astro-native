import { ComponentRef, useEffect, useRef } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';

/**
 * Scrolls a horizontal list, only as far as needed, when its selected item is out of view. It does not handle
 * right-to-left layouts.
 */
export default function useRevealSelected(selectedIndex: number) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const items = useRef<{ x: number; width: number }[]>([]);
  const width = useRef(0);
  const offset = useRef(0);

  function reveal() {
    const item = items.current[selectedIndex];
    if (!item || !width.current) return;

    const end = item.x + item.width;
    let x: number;
    if (item.x < offset.current) x = item.x;
    else if (end > offset.current + width.current) x = Math.min(item.x, end - width.current);
    else return;

    offset.current = x;
    // Without animation, which also respects reduced motion.
    ref.current?.scrollTo({ x, animated: false });
  }

  useEffect(reveal, [selectedIndex]);

  return {
    ref,
    scrollProps: {
      onLayout(event: LayoutChangeEvent) {
        width.current = event.nativeEvent.layout.width;
        reveal();
      },
      onScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
        offset.current = event.nativeEvent.contentOffset.x;
      },
      scrollEventThrottle: 16,
    },
    onItemLayout: (index: number) => (event: LayoutChangeEvent) => {
      const { x, width: itemWidth } = event.nativeEvent.layout;
      items.current[index] = { x, width: itemWidth };
      if (index === selectedIndex) reveal();
    },
  };
}
