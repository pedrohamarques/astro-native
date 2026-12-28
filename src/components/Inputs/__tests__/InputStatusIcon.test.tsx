import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import InputStatusIcon from '../InputStatusIcon';

describe('InputStatusIcon', () => {
  it('renders AlertIcon when hasError is true', async () => {
    const { getByTestId, queryByTestId } = await render(<InputStatusIcon hasError isValidated={false} large={false} />);

    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Error').props.style)).toEqual(
      expect.objectContaining({ position: 'absolute', end: 16 })
    );
    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Error').props.style)).toEqual(
      expect.objectContaining({ top: 12 })
    );
    expect(queryByTestId('InputStatusIcon.Validated')).toBeNull();
  });

  it('renders CircleCheckIcon when hasError is false and isValidated is true', async () => {
    const { getByTestId, queryByTestId } = await render(<InputStatusIcon hasError={false} isValidated large={false} />);

    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Validated').props.style)).toEqual(
      expect.objectContaining({ position: 'absolute', end: 16 })
    );
    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Validated').props.style)).toEqual(
      expect.objectContaining({ top: 12 })
    );
    expect(queryByTestId('InputStatusIcon.Error')).toBeNull();
  });

  it('renders AlertIcon when hasError and large are true', async () => {
    const { getByTestId, queryByTestId } = await render(<InputStatusIcon hasError isValidated={false} large />);

    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Error').props.style)).toEqual(
      expect.objectContaining({ position: 'absolute', end: 16 })
    );
    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Error').props.style)).toEqual(
      expect.objectContaining({ top: 16 })
    );
    expect(queryByTestId('InputStatusIcon.Validated')).toBeNull();
  });

  it('renders CircleCheckIcon when hasError is false and isValidated and large are true', async () => {
    const { getByTestId, queryByTestId } = await render(<InputStatusIcon hasError={false} isValidated large />);

    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Validated').props.style)).toEqual(
      expect.objectContaining({ position: 'absolute', end: 16 })
    );
    expect(StyleSheet.flatten(getByTestId('InputStatusIcon.Validated').props.style)).toEqual(
      expect.objectContaining({ top: 16 })
    );
    expect(queryByTestId('InputStatusIcon.Error')).toBeNull();
  });

  it('renders nothing when hasError and isValidated are false', async () => {
    const { queryByTestId } = await render(<InputStatusIcon hasError={false} isValidated={false} large={false} />);

    expect(queryByTestId('InputStatusIcon.Error')).toBeNull();
    expect(queryByTestId('InputStatusIcon.Validated')).toBeNull();
  });
});
