import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import CakeIcon from '../../../icons/CakeIcon';
import Avatar from '../Avatar';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

// The initials are hidden from screen readers, so queries have to ask for hidden elements.
const hidden = { includeHiddenElements: true };

describe('Avatar', () => {
  it('is an image named after the person, showing their initials', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole, getByText } = await render(<Avatar ref={ref} name=" ana maria silva " />);

    expect(ref.current).not.toBeNull();
    expect(getByRole('img', { name: ' ana maria silva ' })).toBeTruthy();
    expect(getByText('AS', hidden)).toBeTruthy();
  });

  it.each([
    ['Ana', 'A'],
    ['𝒜na Silva', '𝒜S'],
  ])('shows the initials of %s', async (name, initials) => {
    const { getByText } = await render(<Avatar name={name} />);

    expect(getByText(initials, hidden)).toBeTruthy();
  });

  it.each([
    ['very-small', 24],
    ['small', 32],
    ['medium', 40],
    ['large', 56],
  ] as const)('is %s', async (size, diameter) => {
    const { getByRole } = await render(<Avatar name="Ana" size={size} />);

    expect(style(getByRole('img'))).toMatchObject({
      width: diameter,
      height: diameter,
      backgroundColor: themes.light.action.backgroundSubtle,
    });
  });

  it('shows the icon instead of the initials', async () => {
    const { getByTestId, queryByText } = await render(<Avatar name="Ana" icon={CakeIcon} />);

    expect(getByTestId('Avatar.Icon', hidden)).toBeTruthy();
    expect(queryByText('A', hidden)).toBeNull();
  });

  it('shows the initials when the picture does not load, and tries the next one', async () => {
    const { getByTestId, getByText, queryByTestId, queryByText, rerender } = await render(
      <Avatar name="Ana" source={{ uri: 'https://example.com/missing.png' }} />
    );

    expect(queryByText('A', hidden)).toBeNull();
    await fireEvent(getByTestId('Avatar.Image'), 'error');
    expect(getByText('A', hidden)).toBeTruthy();

    // The same source written again is not tried again.
    await rerender(<Avatar name="Ana" source={{ uri: 'https://example.com/missing.png' }} />);
    expect(queryByTestId('Avatar.Image')).toBeNull();

    await rerender(<Avatar name="Ana" source={{ uri: 'https://example.com/ana.png' }} />);
    expect(getByTestId('Avatar.Image')).toBeTruthy();
  });
});
