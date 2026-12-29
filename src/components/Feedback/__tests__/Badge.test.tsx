import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Badge from '../Badge';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

describe('Badge', () => {
  it('shows a count in the danger color', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId, getByText } = await render(
      <Badge ref={ref} testID="badge" count={3} style={{ marginTop: 7 }} />
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('badge'))).toMatchObject({
      backgroundColor: themes.light.feedback.danger.solid,
      marginTop: 7,
    });
    expect(style(getByText('3'))).toMatchObject({ color: themes.light.feedback.danger.onSolid });
  });

  it.each([
    [100, undefined, '99+'],
    [10, 9, '9+'],
    [0, undefined, '0'],
  ])('shows %s with a maximum of %s as %s', async (count, max, text) => {
    const { getByText } = await render(<Badge count={count} max={max} />);

    expect(getByText(text)).toBeTruthy();
  });

  it('can be named for screen readers', async () => {
    const { getByRole } = await render(<Badge count={3} accessibilityLabel="3 unread messages" />);

    expect(getByRole('img', { name: '3 unread messages' })).toBeTruthy();
  });

  it('is a dot without a count, hidden from screen readers unless named', async () => {
    const { getByTestId, getByRole } = await render(
      <>
        <Badge testID="dot" />
        <Badge accessibilityLabel="Online" intent="success" />
      </>
    );

    expect(getByTestId('dot').props['aria-hidden']).toBe(true);
    expect(style(getByTestId('dot'))).toMatchObject({ width: 8, height: 8 });
    expect(getByRole('img', { name: 'Online' })).toBeTruthy();
  });
});
