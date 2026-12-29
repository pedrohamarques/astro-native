import { useSyncExternalStore } from 'react';
import { AccessibilityInfo } from 'react-native';

// One subscription for every component: `react-native-web` tells listeners apart by their source code, so with one
// for each component, removing one could remove another.
const listeners = new Set<() => void>();
let reduced = false;
let subscription: { remove: () => void } | undefined;

function update(next: boolean) {
  if (next === reduced) return;

  reduced = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (listeners.size === 1) {
    AccessibilityInfo.isReduceMotionEnabled().then(update);
    subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', update);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) subscription?.remove();
  };
}

/**
 * Whether the system asks apps to reduce motion.
 */
export default function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => reduced,
    () => false
  );
}
