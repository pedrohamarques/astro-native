import { Platform } from 'react-native';
import type { GestureResponderEvent, PressableStateCallbackType, ViewStyle } from 'react-native';

import { MIN_HIT_SLOP } from './constants';

/** `react-native-web` also reports whether the pointer is over a `Pressable`. */
export type PressState = PressableStateCallbackType & { hovered?: boolean };

export const HOVER_OPACITY = 0.85;

interface WebKeyEvent {
  key: string;
  preventDefault: () => void;
}

/** The web ignores `hitSlop`, so there the element itself has to be large enough. */
export function getWebTargetStyle(): ViewStyle | undefined {
  return Platform.OS === 'web' ? { minHeight: MIN_HIT_SLOP, minWidth: MIN_HIT_SLOP } : undefined;
}

/** Colors the focus outline that browsers draw for keyboard users. */
export function getWebFocusStyle(color: string): ViewStyle | undefined {
  return Platform.OS === 'web' ? { outlineColor: color } : undefined;
}

/**
 * Key handling that `react-native-web` leaves out. It only presses on Space for buttons, so checkboxes, switches,
 * radios and tabs have to do it themselves.
 */
export function getWebKeyProps(handlers: { [key: string]: (event: GestureResponderEvent) => void }): object {
  if (Platform.OS !== 'web') return {};

  return {
    onKeyDown: (event: WebKeyEvent) => {
      const handler = handlers[event.key];
      if (handler) {
        event.preventDefault();
        handler(event as unknown as GestureResponderEvent);
      }
    },
  };
}
