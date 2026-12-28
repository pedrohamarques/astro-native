import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import Checkbox from '../Checkbox';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onValueChange = jest.fn();

afterEach(() => {
  jest.clearAllMocks();
});

describe('Checkbox', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId, getByText } = await render(<Checkbox label="check this" onValueChange={onValueChange} />);

    expect(StyleSheet.flatten(getByTestId('Checkbox').props.style)).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.border.strong,
        backgroundColor: light.background.default,
      })
    );
    expect(StyleSheet.flatten(getByText('check this').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
      })
    );
  });

  it('renders correctly when defaultValue is true and changes to unchecked when pressed', async () => {
    const { getByTestId, getByText, queryByTestId } = await render(
      <Checkbox defaultValue testID="Checkbox" label="check this" onValueChange={onValueChange} />
    );

    expect(StyleSheet.flatten(getByTestId('Checkbox').props.style)).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.action.background,
        backgroundColor: light.action.background,
      })
    );
    expect(StyleSheet.flatten(getByText('check this').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
      })
    );
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();
    expect(queryByTestId('Checkbox.Check')).not.toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onValueChange).toHaveBeenLastCalledWith(false, expect.anything());

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.border.strong,
        backgroundColor: light.background.default,
      })
    );

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onValueChange).toHaveBeenLastCalledWith(true, expect.anything());
  });

  it('renders correctly when indeterminate is true and changes to indeterminate checked when pressed', async () => {
    const { getByTestId, getByText, queryByTestId } = await render(
      <Checkbox indeterminate testID="Checkbox" label="check this" onValueChange={onValueChange} />
    );

    expect(StyleSheet.flatten(getByTestId('Checkbox').props.style)).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.border.strong,
        backgroundColor: light.background.default,
      })
    );
    expect(StyleSheet.flatten(getByText('check this').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
      })
    );
    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onValueChange).toHaveBeenLastCalledWith(true, expect.anything());

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).not.toBeNull();
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.action.background,
        backgroundColor: light.action.background,
      })
    );

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onValueChange).toHaveBeenLastCalledWith(false, expect.anything());
  });

  it('renders correctly when disabled is true and do nothing when pressed', async () => {
    const { getByTestId, getByText, queryByTestId } = await render(
      <Checkbox disabled testID="Checkbox" label="check this" onValueChange={onValueChange} />
    );

    expect(StyleSheet.flatten(getByTestId('Checkbox').props.style)).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginEnd: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.border.disabled,
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('check this').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.disabled,
      })
    );
    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onValueChange).toHaveBeenCalledTimes(0);

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();
    expect(StyleSheet.flatten(getByTestId('Checkbox.Box').props.style)).toEqual(
      expect.objectContaining({
        borderColor: light.border.disabled,
        backgroundColor: light.background.disabled,
      })
    );
  });
});
