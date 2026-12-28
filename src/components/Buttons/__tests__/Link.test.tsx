import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Link from '../Link';
import { PrimaryTextMedium } from '../../Text';

const { light } = themes;

describe('Link', () => {
  it.each([
    ['a library text', PrimaryTextMedium],
    ['a plain Text', Text],
  ])('underlines and colors %s', async (_, Component) => {
    const onPress = jest.fn();
    const { getByRole } = await render(
      <Link onPress={onPress} intent="danger">
        <Component>this is a link</Component>
      </Link>
    );
    const link = getByRole('link', { name: 'this is a link' });

    expect(StyleSheet.flatten(link.props.style)).toMatchObject({
      textDecorationLine: 'underline',
      color: light.action.danger.foreground,
    });

    await fireEvent.press(link);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('merges its own style over the child style', async () => {
    const { getByRole } = await render(
      <Link onPress={jest.fn()} style={{ marginTop: 2 }}>
        <Text style={{ marginBottom: 2 }}>link</Text>
      </Link>
    );

    expect(StyleSheet.flatten(getByRole('link').props.style)).toMatchObject({
      color: light.action.foreground,
      marginTop: 2,
      marginBottom: 2,
    });
  });
});
