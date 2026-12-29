export type TooltipPlacement = 'top' | 'bottom' | 'start' | 'end';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Size {
  width: number;
  height: number;
}

/**
 * Where to put a tooltip next to its trigger, in window coordinates. It goes to the opposite side when it does not fit
 * the one asked for, and it never leaves the window.
 */
export function getTooltipPosition(
  anchor: Rect,
  bubble: Size,
  window: Size,
  placement: TooltipPlacement,
  { gap, rtl }: { gap: number; rtl: boolean }
) {
  const above = anchor.y - gap - bubble.height;
  const below = anchor.y + anchor.height + gap;
  const before = anchor.x - gap - bubble.width;
  const after = anchor.x + anchor.width + gap;
  const fitsAbove = above >= gap;
  const fitsBelow = below + bubble.height <= window.height - gap;
  const fitsBefore = before >= gap;
  const fitsAfter = after + bubble.width <= window.width - gap;

  let left = anchor.x + (anchor.width - bubble.width) / 2;
  let top = anchor.y + (anchor.height - bubble.height) / 2;

  if (placement === 'top' || placement === 'bottom') {
    const useAbove = placement === 'top' ? fitsAbove || !fitsBelow : !fitsBelow && fitsAbove;
    top = useAbove ? above : below;
  } else {
    const wantsBefore = (placement === 'start') !== rtl;
    const useBefore = wantsBefore ? fitsBefore || !fitsAfter : !fitsAfter && fitsBefore;
    left = useBefore ? before : after;
  }

  const clamp = (value: number, max: number) => Math.min(Math.max(value, gap), Math.max(gap, max - gap));

  return { left: clamp(left, window.width - bubble.width), top: clamp(top, window.height - bubble.height) };
}
