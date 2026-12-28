import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import InputErrorMessage from '../InputErrorMessage';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

describe('InputErrorMessage', () => {
  it('shows the error below the input', async () => {
    const { getByText, getByTestId } = await render(<InputErrorMessage error="Error" hasError />);

    expect(StyleSheet.flatten(getByTestId('InputErrorMessage').props.style)).toEqual({
      paddingTop: 4,
      paddingHorizontal: 4,
    });
    expect(StyleSheet.flatten(getByText('Error').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: light.feedback.danger.text,
      })
    );
  });

  it('takes no space without an error, and stays mounted to announce one', async () => {
    const { queryByText, getByTestId } = await render(<InputErrorMessage error="Error" hasError={false} />);

    expect(getByTestId('InputErrorMessage', { includeHiddenElements: true }).props.style).toBe(false);
    expect(queryByText('Error', { includeHiddenElements: true })).toBeNull();
  });
});
