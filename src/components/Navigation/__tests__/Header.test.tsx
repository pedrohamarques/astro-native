import React, { ComponentRef, createRef } from 'react';
import { I18nManager, StyleSheet, Text, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import ArrowLeftIcon from '../../../icons/ArrowLeftIcon';
import ArrowRightIcon from '../../../icons/ArrowRightIcon';
import Header from '../Header';

afterEach(() => jest.restoreAllMocks());

describe('Header', () => {
  it('has the title as a level 1 heading', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const screen = await render(<Header ref={ref} title="Settings" />);

    expect(screen.getByRole('heading', { name: 'Settings' }).props['aria-level']).toBe(1);
    expect(screen.queryByRole('button')).toBeNull();
    expect(ref.current).not.toBeNull();
  });

  it('shows a subtitle and actions', async () => {
    const screen = await render(<Header title="Ana" subtitle="Online" trailing={<Text>Edit</Text>} />);

    expect(screen.getByText('Online')).toBeTruthy();
    expect(screen.getByText('Edit')).toBeTruthy();
  });

  it('has a named back button when it can go back', async () => {
    const onBack = jest.fn();
    const screen = await render(<Header title="Ana" onBack={onBack} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));

    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('takes another name for the back button', async () => {
    const screen = await render(<Header title="Ana" onBack={() => {}} backLabel="Voltar" />);

    expect(screen.getByRole('button', { name: 'Voltar' })).toBeTruthy();
  });

  it.each([
    [false, ArrowLeftIcon],
    [true, ArrowRightIcon],
  ])('points the back arrow to where the previous screen is, with right-to-left %s', async (isRTL, Icon) => {
    jest.replaceProperty(I18nManager, 'isRTL', isRTL);
    const paths = (screen: Awaited<ReturnType<typeof render>>) =>
      screen.container.queryAll((node) => typeof node.props.d === 'string').map((node) => node.props.d);
    const expected = paths(await render(<Icon />));
    const screen = await render(<Header title="Ana" onBack={() => {}} />);

    expect(expected).not.toHaveLength(0);
    expect(paths(screen)).toEqual(expected);
  });

  it('shows the leading content in place of the back button', async () => {
    const screen = await render(<Header title="Home" onBack={() => {}} leading={<Text>Menu</Text>} />);

    expect(screen.getByText('Menu')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();
  });

  it('leaves room for the safe area and merges the style', async () => {
    const screen = await render(<Header title="Home" topInset={44} style={{ marginBottom: 7 }} />);

    expect(StyleSheet.flatten(screen.getByTestId('Header').props.style)).toMatchObject({
      paddingTop: 44,
      marginBottom: 7,
      backgroundColor: themes.light.background.default,
    });
  });
});
