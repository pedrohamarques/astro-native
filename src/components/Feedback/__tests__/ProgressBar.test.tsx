import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';

import ProgressBar from '../ProgressBar';

describe('ProgressBar', () => {
  it('is a progress bar with a name and a value', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole, getByTestId } = await render(<ProgressBar ref={ref} value={40} />);

    expect(getByRole('progressbar', { name: 'Progress' }).props).toMatchObject({
      'aria-valuemin': 0,
      'aria-valuemax': 100,
      'aria-valuenow': 40,
      'aria-valuetext': '40%',
    });
    expect(StyleSheet.flatten(getByTestId('ProgressBar.Fill').props.style).width).toBe('40%');
    expect(ref.current).not.toBeNull();
  });

  it('is named by its label, unless given an accessibilityLabel', async () => {
    const { getByRole, getByText, rerender } = await render(<ProgressBar value={1} label="Upload" showValue />);

    expect(getByRole('progressbar', { name: 'Upload' })).toBeTruthy();
    expect(getByText('Upload')).toBeTruthy();
    expect(getByText('1%')).toBeTruthy();

    await rerender(<ProgressBar value={1} label="Upload" accessibilityLabel="Uploading photo" />);

    expect(getByRole('progressbar', { name: 'Uploading photo' })).toBeTruthy();
  });

  it.each([
    [3, 4, 75],
    [0.57, 1, 57],
    [999, 1000, 99],
    [-5, 100, 0],
    [120, 100, 100],
    [Number.NaN, 100, 0],
    [0, 0, 0],
  ])('shows %p of %p as %p%%', async (value, maxValue, percentage) => {
    const { getByRole, getByText } = await render(<ProgressBar value={value} maxValue={maxValue} showValue />);

    expect(getByRole('progressbar').props['aria-valuenow']).toBe(percentage);
    expect(getByText(`${percentage}%`)).toBeTruthy();
  });
});
