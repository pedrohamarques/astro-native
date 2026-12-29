import React, { ComponentRef, createRef } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import ChipGroup, { ChipItem } from '../ChipGroup';

const items: ChipItem[] = [
  { label: 'All', value: 'all' },
  { label: 'Paid', value: 'paid', disabled: true },
  { label: 'Pending', value: 'pending' },
];

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

afterEach(() => jest.restoreAllMocks());

describe('ChipGroup', () => {
  it('selects the first chip by default, and another when pressed', async () => {
    const onValueChange = jest.fn();
    const ref = createRef<ComponentRef<typeof ScrollView>>();
    const { getByRole, getByTestId } = await render(
      <ChipGroup ref={ref} items={items} onValueChange={onValueChange} style={{ marginTop: 7 }} />
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('ChipGroup'))).toMatchObject({ marginTop: 7 });
    expect(getByRole('radio', { name: 'All', checked: true })).toBeTruthy();

    await fireEvent.press(getByRole('radio', { name: 'All' }));
    await fireEvent.press(getByRole('radio', { name: 'Paid' }));
    expect(onValueChange).not.toHaveBeenCalled();

    await fireEvent.press(getByRole('radio', { name: 'Pending' }));
    expect(onValueChange).toHaveBeenCalledWith('pending', expect.anything());
    expect(getByRole('radio', { name: 'Pending', checked: true })).toBeTruthy();
  });

  it('follows its value when controlled, and can be disabled', async () => {
    const onValueChange = jest.fn();
    const { getByRole } = await render(
      <ChipGroup items={items} value="pending" disabled onValueChange={onValueChange} />
    );

    await fireEvent.press(getByRole('radio', { name: 'All', disabled: true }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(getByRole('radio', { name: 'Pending', checked: true })).toBeTruthy();
  });

  it('is one tab stop on the web, moved by the arrow keys past disabled chips', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const { getByRole } = await render(<ChipGroup items={items} />);

    expect(getByRole('radio', { name: 'All' }).props.tabIndex).toBe(0);
    expect(getByRole('radio', { name: 'Pending' }).props.tabIndex).toBe(-1);

    await fireEvent(getByRole('radio', { name: 'All' }), 'keyDown', { key: 'ArrowRight', preventDefault: jest.fn() });

    expect(getByRole('radio', { name: 'Pending', checked: true }).props.tabIndex).toBe(0);
  });

  it('renders nothing selected without items', async () => {
    const { queryByRole } = await render(<ChipGroup items={[]} />);

    expect(queryByRole('radio')).toBeNull();
  });
});
