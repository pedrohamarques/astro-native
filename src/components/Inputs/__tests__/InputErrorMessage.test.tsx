import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import InputErrorMessage from '../InputErrorMessage';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

describe('InputErrorMessage', () => {
  it('renders correctly when hasError is true', async () => {
    const { getByText, getByTestId } = await render(<InputErrorMessage error="Error" hasError />);

    expect(StyleSheet.flatten(getByTestId('InputErrorMessage').props.style)).toEqual(
      expect.objectContaining({ margin: 5 })
    );
    expect(StyleSheet.flatten(getByTestId('InputErrorMessage').props.style)).toEqual(
      expect.objectContaining({ opacity: 1 })
    );
    expect(StyleSheet.flatten(getByText('Error').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: light.feedback.danger.text,
      })
    );
  });

  it('renders correctly when hasError is false', async () => {
    const { getByText, getByTestId } = await render(<InputErrorMessage error="Error" hasError={false} />);

    expect(StyleSheet.flatten(getByTestId('InputErrorMessage').props.style)).toEqual(
      expect.objectContaining({ margin: 5 })
    );
    expect(StyleSheet.flatten(getByTestId('InputErrorMessage').props.style)).toEqual(
      expect.objectContaining({ opacity: 0 })
    );
    expect(StyleSheet.flatten(getByText('Error').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: light.feedback.danger.text,
      })
    );
  });
});
