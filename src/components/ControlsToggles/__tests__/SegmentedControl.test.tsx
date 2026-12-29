import React, { ComponentRef, createRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import CakeIcon from '../../../icons/CakeIcon';
import SegmentedControl, { SegmentItem } from '../SegmentedControl';

const items: SegmentItem[] = [
  { label: 'Day', value: 'day', icon: CakeIcon },
  { label: 'Week', value: 'week', disabled: true },
  { label: 'A much longer month', value: 'month' },
];

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);
const { action, text } = themes.light;

afterEach(() => jest.restoreAllMocks());

describe('SegmentedControl', () => {
  it('gives every segment the same width', async () => {
    const { getAllByRole } = await render(<SegmentedControl items={items} />);

    for (const segment of getAllByRole('radio')) {
      expect(style(segment)).toMatchObject({ flexBasis: 0, flexGrow: 1, flexShrink: 1 });
    }
  });

  it('selects the first segment by default, and another when pressed', async () => {
    const onValueChange = jest.fn();
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole, getByTestId } = await render(
      <SegmentedControl ref={ref} items={items} onValueChange={onValueChange} style={{ marginTop: 7 }} />
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('SegmentedControl'))).toMatchObject({ marginTop: 7 });
    expect(style(getByRole('radio', { name: 'Day', checked: true }))).toMatchObject({
      backgroundColor: action.background,
    });

    await fireEvent.press(getByRole('radio', { name: 'Day' }));
    await fireEvent.press(getByRole('radio', { name: 'Week' }));
    expect(onValueChange).not.toHaveBeenCalled();

    await fireEvent.press(getByRole('radio', { name: 'A much longer month' }));
    expect(onValueChange).toHaveBeenCalledWith('month', expect.anything());
    expect(getByRole('radio', { name: 'A much longer month', checked: true })).toBeTruthy();
  });

  it('follows its value when controlled, and shows the selection while disabled', async () => {
    const onValueChange = jest.fn();
    const { getByRole } = await render(
      <SegmentedControl items={items} value="month" disabled onValueChange={onValueChange} />
    );

    await fireEvent.press(getByRole('radio', { name: 'Day', disabled: true }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(style(getByRole('radio', { checked: true }))).toMatchObject({ backgroundColor: text.disabled });
    expect(style(getByRole('radio', { name: 'Day' }))).toMatchObject({ backgroundColor: 'transparent' });
  });

  it('is moved by the arrow keys on the web, past disabled segments', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const { getByRole } = await render(<SegmentedControl items={items} />);

    await fireEvent(getByRole('radio', { name: 'Day' }), 'keyDown', { key: 'ArrowRight', preventDefault: jest.fn() });

    expect(getByRole('radio', { name: 'A much longer month', checked: true }).props.tabIndex).toBe(0);
  });

  it('renders nothing selected without items', async () => {
    const { queryByRole } = await render(<SegmentedControl items={[]} />);

    expect(queryByRole('radio')).toBeNull();
  });
});
