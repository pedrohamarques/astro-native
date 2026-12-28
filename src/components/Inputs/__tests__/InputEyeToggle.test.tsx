import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import React from 'react';

afterEach(() => {
  jest.clearAllMocks();
});

const onPress = jest.fn();

import InputEyeToggle from '../InputEyeToggle';
describe('InputEyeToggle', () => {
  it('renders correctly when visible is true', async () => {
    const { getByTestId, queryByTestId } = await render(
      <InputEyeToggle accessibilityLabel="Show password" visible onPress={onPress} large={false} />
    );

    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeOpen').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        position: 'absolute',
        end: 16,
      })
    );
    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeOpen').props.style)).toEqual(
      expect.objectContaining({
        top: 12,
      })
    );

    expect(queryByTestId('InputEyeToggle.EyeClosed')).toBeNull();
  });

  it('renders correctly when visible is false', async () => {
    const { getByTestId, queryByTestId } = await render(
      <InputEyeToggle accessibilityLabel="Show password" visible={false} onPress={onPress} large={false} />
    );

    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeClosed').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        position: 'absolute',
        end: 16,
      })
    );
    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeClosed').props.style)).toEqual(
      expect.objectContaining({
        top: 12,
      })
    );

    expect(queryByTestId('InputEyeToggle.EyeOpen')).toBeNull();
  });

  it('renders correctly when visible and large are true', async () => {
    const { getByTestId, queryByTestId } = await render(
      <InputEyeToggle accessibilityLabel="Show password" visible onPress={onPress} large />
    );

    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeOpen').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        position: 'absolute',
        end: 16,
      })
    );
    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeOpen').props.style)).toEqual(
      expect.objectContaining({
        top: 16,
      })
    );

    expect(queryByTestId('InputEyeToggle.EyeClosed')).toBeNull();
  });

  it('renders correctly when visible is false and large is true', async () => {
    const { getByTestId, queryByTestId } = await render(
      <InputEyeToggle accessibilityLabel="Show password" visible={false} onPress={onPress} large />
    );

    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeClosed').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        position: 'absolute',
        end: 16,
      })
    );
    expect(StyleSheet.flatten(getByTestId('InputEyeToggle.EyeClosed').props.style)).toEqual(
      expect.objectContaining({
        top: 16,
      })
    );

    expect(queryByTestId('InputEyeToggle.EyeOpen')).toBeNull();
  });
});
