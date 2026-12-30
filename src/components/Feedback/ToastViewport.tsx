import React, { useContext, useEffect, useId, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { sizes, zIndex } from '@pedrohalmeida/astro-tokens/native';

import Toast from './Toast';
import { ToastApiContext, ToastStateContext } from './toastContext';
import type { ToastItem, ToastState } from './toastContext';

const DEFAULT_DURATION = 5000;

/** More toasts than this wait for their turn. */
const MAX_VISIBLE = 3;

function TimedToast({ toast, dismissLabel }: { toast: ToastItem; dismissLabel?: string }) {
  const api = useContext(ToastApiContext)!;
  const { id, message, intent, action, elapsed, duration = action ? 0 : DEFAULT_DURATION } = toast;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Gives time to read or use a toast that the user points at.
  const paused = hovered || focused;

  useEffect(() => {
    if (duration === 0 || paused) return;

    const start = Date.now();
    const timer = setTimeout(() => api.dismiss(id), duration - elapsed.current);

    return () => {
      clearTimeout(timer);
      elapsed.current += Date.now() - start;
    };
  }, [api, id, duration, elapsed, paused]);

  return (
    <Toast
      message={message}
      intent={intent}
      action={
        action && {
          label: action.label,
          onPress: (event) => {
            action.onPress(event);
            api.dismiss(id);
          },
        }
      }
      dismissLabel={dismissLabel}
      onDismiss={() => api.dismiss(id)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

type RegionProps = Pick<ToastState, 'toasts' | 'offset' | 'dismissLabel'>;

function Region({ toasts, offset, dismissLabel }: RegionProps) {
  return (
    // Stays in place while empty, because screen readers only announce what is added to a region they know.
    <View testID="ToastViewport" aria-live="polite" style={[styles.region, { bottom: offset }]}>
      {toasts.slice(0, MAX_VISIBLE).map((toast) => (
        <TimedToast key={toast.id} toast={toast} dismissLabel={dismissLabel} />
      ))}
    </View>
  );
}

function HostViewport({ state }: { state: ToastState }) {
  const id = useId();
  const { addHost, topHost, ...region } = state;

  useEffect(() => addHost(id), [addHost, id]);

  return topHost === id ? <Region {...region} /> : null;
}

/**
 * Draws the toasts inside an overlay, because an open `Modal` covers everything else. It draws nothing without a
 * `ToastProvider`.
 */
function ToastViewport() {
  const state = useContext(ToastStateContext);

  return state ? <HostViewport state={state} /> : null;
}

/** The viewport of the provider, which draws the toasts while no overlay is open. */
export function RootViewport() {
  const { toasts, offset, dismissLabel, topHost } = useContext(ToastStateContext)!;

  return <Region toasts={topHost === undefined ? toasts : []} offset={offset} dismissLabel={dismissLabel} />;
}

const styles = StyleSheet.create({
  region: {
    // Stays on screen when the page of a browser scrolls.
    position: (Platform.OS === 'web' ? 'fixed' : 'absolute') as ViewStyle['position'],
    start: sizes[16],
    end: sizes[16],
    alignItems: 'center',
    gap: sizes[8],
    zIndex: zIndex.toast,
    pointerEvents: 'box-none',
  },
});

export default ToastViewport;
