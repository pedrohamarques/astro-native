import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import Radio from '../Radio';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onValueChange = jest.fn();

describe('Radio', () => {
  it('renders correctly when selected', async () => {
    const { getByTestId, getByText } = await render(<Radio label="Radio" onValueChange={onValueChange} value />);

    expect(StyleSheet.flatten(getByTestId('Radio').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
      })
    );
    expect(StyleSheet.flatten(getByTestId('Radio.Circle').props.style)).toEqual(
      expect.objectContaining({
        width: 18,
        height: 18,
        borderRadius: 512,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Radio.Circle').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderWidth: 5,
        borderColor: light.action.background,
      })
    );
    expect(StyleSheet.flatten(getByText('Radio').props.style)).toEqual(
      expect.objectContaining({ color: light.text.primary })
    );
  });

  it('renders correctly when not selected', async () => {
    const { getByTestId, getByText } = await render(
      <Radio testID="MyRadio" label="Radio" onValueChange={onValueChange} value={false} />
    );

    expect(StyleSheet.flatten(getByTestId('MyRadio').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
      })
    );
    expect(StyleSheet.flatten(getByTestId('Radio.Circle').props.style)).toEqual(
      expect.objectContaining({
        width: 18,
        height: 18,
        borderRadius: 512,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Radio.Circle').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderWidth: 2,
        borderColor: light.border.strong,
      })
    );
    expect(StyleSheet.flatten(getByText('Radio').props.style)).toEqual(
      expect.objectContaining({ color: light.text.primary })
    );
  });

  it('renders correctly when disabled', async () => {
    const { getByTestId, getByText } = await render(
      <Radio testID="MyRadio" label="Radio" onValueChange={onValueChange} value={false} disabled />
    );

    expect(StyleSheet.flatten(getByTestId('MyRadio').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
      })
    );
    expect(StyleSheet.flatten(getByTestId('Radio.Circle').props.style)).toEqual(
      expect.objectContaining({
        width: 18,
        height: 18,
        borderRadius: 512,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Radio.Circle').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderWidth: 2,
        borderColor: light.border.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Radio').props.style)).toEqual(
      expect.objectContaining({ color: light.text.disabled })
    );
  });
});
