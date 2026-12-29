import React, { ComponentRef, createRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View } from 'react-native';
import { act, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Skeleton from '../Skeleton';

const preferReducedMotion = (reduced: boolean) =>
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(reduced);
const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

afterEach(() => jest.restoreAllMocks());

describe('Skeleton', () => {
  it('is hidden from screen readers', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId, queryByRole } = await render(<Skeleton ref={ref} testID="skeleton" />);

    expect(getByTestId('skeleton').props['aria-hidden']).toBe(true);
    expect(queryByRole('progressbar')).toBeNull();
    expect(ref.current).not.toBeNull();
  });

  it('is a named progress bar with an accessibilityLabel', async () => {
    const { getByRole } = await render(<Skeleton accessibilityLabel="Loading messages" />);

    expect(getByRole('progressbar', { name: 'Loading messages' })).toBeTruthy();
  });

  it.each([
    [{}, { width: '100%', height: 16 }],
    [
      { width: 120, height: 24 },
      { width: 120, height: 24 },
    ],
    [{ circle: true }, { width: 48, height: 48 }],
    [
      { circle: true, height: 32 },
      { width: 32, height: 32 },
    ],
    [
      { circle: true, width: 40 },
      { width: 40, height: 40 },
    ],
  ])('sizes %p as %p', async (props, size) => {
    const { getByTestId } = await render(<Skeleton {...props} testID="skeleton" />);

    expect(style(getByTestId('skeleton'))).toMatchObject({
      ...size,
      backgroundColor: themes.light.background.disabled,
    });
  });

  it('pulses', async () => {
    preferReducedMotion(false);
    const loop = jest.spyOn(Animated, 'loop');
    await render(<Skeleton />);
    await act(async () => {});

    expect(loop).toHaveBeenCalled();
  });

  // Virtualized lists wait for interactions before they render more rows.
  it('does not count its endless pulse as an interaction', async () => {
    preferReducedMotion(false);
    const timing = jest.spyOn(Animated, 'timing');
    await render(<Skeleton />);
    await act(async () => {});

    expect(timing).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ isInteraction: false }));
  });

  it('stands still when the system asks for reduced motion', async () => {
    preferReducedMotion(true);
    const loop = jest.spyOn(Animated, 'loop');
    const { getByTestId } = await render(<Skeleton testID="skeleton" />);
    await act(async () => {});
    loop.mockClear();

    expect(style(getByTestId('skeleton'))).toMatchObject({ opacity: 1 });
    expect(loop).not.toHaveBeenCalled();
  });
});
