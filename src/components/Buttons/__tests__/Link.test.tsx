import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import Link from '../Link';
import { PrimaryTextMedium } from '../../Text';
import { getButtonMainColor } from '../utils';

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
        color: getButtonMainColor('uranus'),
      })
    );
  });

  it('renders correctly with mars color prop', async () => {
    const { getByText } = await render(
      <Link onPress={onPress} color="mars">
        <PrimaryTextMedium>this is a link</PrimaryTextMedium>
      </Link>
    );

    expect(getByText('this is a link').props.style).toEqual(
      expect.objectContaining({
        textDecorationLine: 'underline',
        color: getButtonMainColor('mars'),
      })
    );
  });

  it('renders correctly with string color prop', async () => {
    const { getByText } = await render(
      <Link onPress={onPress} color="yellow">
        <PrimaryTextMedium>this is a link</PrimaryTextMedium>
      </Link>
    );

    expect(getByText('this is a link').props.style).toEqual(
      expect.objectContaining({
        textDecorationLine: 'underline',
        color: 'yellow',
      })
    );
  });

  it('renders correctly with hexadecimal color prop', async () => {
    const { getByText } = await render(
      <Link onPress={onPress} color="#30458C">
        <PrimaryTextMedium>this is a link</PrimaryTextMedium>
      </Link>
    );

    expect(getByText('this is a link').props.style).toEqual(
      expect.objectContaining({
        textDecorationLine: 'underline',
        color: '#30458C',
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
