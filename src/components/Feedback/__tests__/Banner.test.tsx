import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import StarIcon from '../../../icons/StarIcon';
import Banner from '../Banner';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

const { feedback } = themes.light;

describe('Banner', () => {
  it('shows a message in the colors and icon of its intent', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByText, getByTestId, queryByRole } = await render(
      <Banner ref={ref} style={{ marginTop: 7 }}>
        New statement
      </Banner>
    );

    expect(ref.current).not.toBeNull();
    expect(getByTestId('Banner').props.role).toBe('status');
    expect(style(getByTestId('Banner'))).toMatchObject({ backgroundColor: feedback.info.background, marginTop: 7 });
    expect(style(getByText('New statement'))).toMatchObject({ color: feedback.info.text });
    expect(getByTestId('Banner.Icon')).toBeTruthy();
    expect(queryByRole('button')).toBeNull();
  });

  it('is announced at once when something went wrong', async () => {
    const { getByTestId, getByText } = await render(
      <Banner intent="danger" title="Payment failed" icon={StarIcon}>
        Check your card.
      </Banner>
    );

    expect(getByTestId('Banner').props.role).toBe('alert');
    expect(getByText('Payment failed')).toBeTruthy();
  });

  it('has no icon when it is neutral', async () => {
    const { queryByTestId } = await render(<Banner intent="neutral">Note</Banner>);

    expect(queryByTestId('Banner.Icon')).toBeNull();
  });

  it('offers an action and a close button', async () => {
    const onPress = jest.fn();
    const onDismiss = jest.fn();
    const { getByRole } = await render(
      <Banner action={{ label: 'Pay now', onPress }} onDismiss={onDismiss}>
        Your payment is late.
      </Banner>
    );

    await fireEvent.press(getByRole('button', { name: 'Pay now' }), { nativeEvent: {} });
    await fireEvent.press(getByRole('button', { name: 'Dismiss' }), { nativeEvent: {} });

    expect(onPress).toHaveBeenCalledWith(expect.objectContaining({ nativeEvent: expect.anything() }));
    expect(onDismiss).toHaveBeenCalledWith(expect.objectContaining({ nativeEvent: expect.anything() }));
  });
});
