import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import BottomSheet from '../BottomSheet';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

const finishAnimations = () => act(() => jest.advanceTimersByTime(1000));

describe('BottomSheet', () => {
  it('shows its content, leaving room for the safe area', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole, getByText, getByTestId } = await render(
      <BottomSheet ref={ref} visible title="Share" bottomInset={16} footer={<Text>Actions</Text>}>
        <Text>Copy link</Text>
      </BottomSheet>
    );
    await finishAnimations();

    expect(ref.current).not.toBeNull();
    expect(getByRole('heading', { name: 'Share' })).toBeTruthy();
    expect(getByText('Copy link')).toBeTruthy();
    expect(getByText('Actions')).toBeTruthy();
    expect(style(getByTestId('BottomSheet.Panel'))).toMatchObject({ paddingBottom: 40 });
  });

  it('closes with its button and its scrim', async () => {
    const onClose = jest.fn();
    const { getByRole, getByTestId } = await render(<BottomSheet visible title="Share" onClose={onClose} />);

    await fireEvent.press(getByRole('button', { name: 'Close' }));
    await fireEvent(getByTestId('BottomSheet.Backdrop'), 'responderRelease');

    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('stays until it has slid out of the screen', async () => {
    const { rerender, queryByText } = await render(<BottomSheet visible={false} title="Share" />);
    expect(queryByText('Share')).toBeNull();

    await rerender(<BottomSheet visible title="Share" />);
    await finishAnimations();
    await rerender(<BottomSheet visible={false} title="Share" />);
    expect(queryByText('Share')).not.toBeNull();

    await finishAnimations();
    expect(queryByText('Share')).toBeNull();
  });
});
