import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import Link from '../Link';
import { PrimaryTextMedium } from '../../Text';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onPress = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
});

describe('Link', () => {
  it('renders correctly with default props', async () => {
    const { getByText } = await render(
      <Link onPress={onPress}>
        <PrimaryTextMedium>this is a link</PrimaryTextMedium>
      </Link>
    );

    expect(getByText('this is a link').props.style).toEqual(
      expect.objectContaining({
        textDecorationLine: 'underline',
        color: light.action.foreground,
      })
    );
  });

  it('renders correctly with danger intent', async () => {
    const { getByText } = await render(
      <Link onPress={onPress} intent="danger">
        <PrimaryTextMedium>this is a link</PrimaryTextMedium>
      </Link>
    );

    expect(getByText('this is a link').props.style).toEqual(
      expect.objectContaining({
        textDecorationLine: 'underline',
        color: light.action.danger.foreground,
      })
    );
  });

  it('renders nothing when child is not valid', async () => {
    const { queryByText } = await render(
      <Link onPress={onPress}>
        <Text>this is a link</Text>
      </Link>
    );

    expect(queryByText('this is a link')).toBeNull();
  });
});
