import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import React from 'react';
import BaseText from '../BaseText';

const props = {
  color: 'red',
  textStyle: { fontFamily: 'Poppins-Regular', fontSize: 16 },
};

describe('BaseText', () => {
  it('renders correctly', async () => {
    const { getByText } = await render(
      <BaseText align="right" {...props}>
        Sample Text
      </BaseText>
    );

    expect(StyleSheet.flatten(getByText('Sample Text').props.style)).toEqual(
      expect.objectContaining({
        color: 'red',
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
        textAlign: 'right',
      })
    );
  });

  it('forwards valid Text props', async () => {
    const { getByText } = await render(
      <BaseText accessibilityLabel="label test" align="right" {...props}>
        Sample Text
      </BaseText>
    );

    expect(getByText('Sample Text').props.accessibilityLabel).toEqual('label test');
  });
});
