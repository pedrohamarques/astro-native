import React, { ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import { ToastApiContext, ToastStateContext } from './toastContext';
import type { ToastApi, ToastItem } from './toastContext';
import { RootViewport } from './ToastViewport';

export interface ToastProviderProps {
  children: ReactNode;
  /** Space between the toasts and the bottom of the screen, such as a safe area or a tab bar. Defaults to `16`. */
  offset?: number;
  /** Name of the close button of each toast. Defaults to `"Dismiss"`. */
  dismissLabel?: string;
}

/**
 * Shows the toasts of the app over its screens. Put it once, around the whole app and inside the `ThemeProvider`.
 */
export function ToastProvider({ children, offset = sizes[16], dismissLabel = 'Dismiss' }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hosts, setHosts] = useState<string[]>([]);
  const count = useRef(0);

  const api = useMemo<ToastApi>(
    () => ({
      show(options) {
        count.current += 1;
        const id = `toast-${count.current}`;

        setToasts((current) => [...current, { ...options, id, elapsed: { current: 0 } }]);
        // iOS has no live regions.
        if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(options.message);

        return id;
      },
      dismiss(id) {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      },
    }),
    []
  );

  const addHost = useCallback((id: string) => {
    setHosts((current) => [...current, id]);

    return () => setHosts((current) => current.filter((host) => host !== id));
  }, []);

  const state = useMemo(
    () => ({ toasts, offset, dismissLabel, addHost, topHost: hosts.at(-1) }),
    [toasts, offset, dismissLabel, addHost, hosts]
  );

  return (
    <ToastApiContext.Provider value={api}>
      <ToastStateContext.Provider value={state}>
        {children}
        <RootViewport />
      </ToastStateContext.Provider>
    </ToastApiContext.Provider>
  );
}

/**
 * Returns `show` and `dismiss` for the toasts of the `ToastProvider` around the component.
 */
export function useToast(): ToastApi {
  const api = useContext(ToastApiContext);
  if (!api) throw new Error('useToast needs a ToastProvider around the component.');

  return api;
}
