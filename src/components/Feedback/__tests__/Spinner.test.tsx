import React, { ComponentRef, createRef } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { act, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Spinner from '../Spinner';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

afterEach(() => jest.restoreAllMocks());

describe('Spinner', () => {
  it('is a named progress bar in the action color', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole } = await render(<Spinner ref={ref} />);
    const spinner = getByRole('progressbar', { name: 'Loading' });

    expect(ref.current).not.toBeNull();
    expect(spinner.props.color).toBe(themes.light.action.foreground);
    expect(spinner.props.size).toBe('small');
  });

  it('takes a name, size and color', async () => {
    const { getByRole } = await render(<Spinner accessibilityLabel="Saving" size="large" color="#000000" />);

    expect(getByRole('progressbar', { name: 'Saving' }).props).toMatchObject({ size: 'large', color: '#000000' });
  });

  it.each([
    ['small', 20],
    ['large', 36],
  ] as const)('stands still at the %s size when the system asks for reduced motion', async (size, diameter) => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole } = await render(<Spinner ref={ref} size={size} style={{ marginTop: 7 }} />);
    await act(async () => {});
    const spinner = getByRole('progressbar', { name: 'Loading' });

    expect(ref.current).not.toBeNull();
    expect(spinner.props.size).toBeUndefined();
    expect(style(spinner)).toMatchObject({ width: diameter, height: diameter, marginTop: 7 });
  });

  it('follows changes to the setting, until it is removed', async () => {
    const remove = jest.fn();
    const addEventListener = jest
      .spyOn(AccessibilityInfo, 'addEventListener')
      .mockReturnValue({ remove } as unknown as ReturnType<typeof AccessibilityInfo.addEventListener>);
    const { getByRole, unmount } = await render(<Spinner />);
    const change = addEventListener.mock.calls[0][1] as unknown as (reduced: boolean) => void;

    await act(async () => change(true));
    expect(getByRole('progressbar').props.size).toBeUndefined();

    await act(async () => change(false));
    expect(getByRole('progressbar').props.size).toBe('small');

    await unmount();
    expect(remove).toHaveBeenCalled();
  });
});
