import { getTooltipPosition, Rect, TooltipPlacement } from '../tooltipPosition';

const window = { width: 400, height: 800 };
const bubble = { width: 80, height: 20 };
const middle = { x: 180, y: 390, width: 40, height: 20 };

const position = (anchor: Rect, placement: TooltipPlacement, rtl = false) =>
  getTooltipPosition(anchor, bubble, window, placement, { gap: 8, rtl });

describe('getTooltipPosition', () => {
  it('centers the tooltip on the side asked for', () => {
    expect(position(middle, 'top')).toEqual({ left: 160, top: 362 });
    expect(position(middle, 'bottom')).toEqual({ left: 160, top: 418 });
    expect(position(middle, 'start')).toEqual({ left: 92, top: 390 });
    expect(position(middle, 'end')).toEqual({ left: 228, top: 390 });
  });

  it('swaps start and end in right-to-left layouts', () => {
    expect(position(middle, 'start', true)).toEqual({ left: 228, top: 390 });
    expect(position(middle, 'end', true)).toEqual({ left: 92, top: 390 });
  });

  it('goes to the opposite side when it does not fit', () => {
    expect(position({ ...middle, y: 4 }, 'top')).toEqual({ left: 160, top: 32 });
    expect(position({ ...middle, y: 776 }, 'bottom')).toEqual({ left: 160, top: 748 });
    expect(position({ ...middle, x: 4 }, 'start')).toEqual({ left: 52, top: 390 });
    expect(position({ ...middle, x: 356 }, 'end')).toEqual({ left: 268, top: 390 });
  });

  it('stays inside the window', () => {
    expect(position({ ...middle, x: 0 }, 'top')).toMatchObject({ left: 8 });
    expect(position({ ...middle, x: 390 }, 'top')).toMatchObject({ left: 312 });
    expect(position({ ...middle, y: 0 }, 'start')).toMatchObject({ top: 8 });
    expect(position({ ...middle, y: 795 }, 'end')).toMatchObject({ top: 772 });
  });
});
