import { createContext } from 'react';

import type { BannerIntent } from './Banner';
import type { FeedbackAction } from './FeedbackControls';

export interface ToastOptions {
  /** Text of the toast */
  message: string;
  /** Meaning of the message, which sets its colors and icon. Defaults to `"neutral"`. */
  intent?: BannerIntent;
  /** One thing the user can do about the message. Pressing it also closes the toast. */
  action?: FeedbackAction;
  /**
   * Time on screen, in milliseconds, or `0` to stay until it is closed. Defaults to `5000`, and to `0` with an
   * `action`, so that there is time to use it.
   */
  duration?: number;
}

export interface ToastItem extends ToastOptions {
  id: string;
  /** Time the toast has already counted, kept here because a toast can move to another viewport */
  elapsed: { current: number };
}

export interface ToastApi {
  /** Shows a toast, and returns its id. */
  show: (options: ToastOptions) => string;
  /** Closes a toast before its time. */
  dismiss: (id: string) => void;
}

export interface ToastState {
  toasts: ToastItem[];
  offset: number;
  dismissLabel?: string;
  /** The overlay that is on top of the others, which draws the toasts while it is open */
  topHost: string | undefined;
  addHost: (id: string) => () => void;
}

export const ToastApiContext = createContext<ToastApi | undefined>(undefined);
export const ToastStateContext = createContext<ToastState | undefined>(undefined);
