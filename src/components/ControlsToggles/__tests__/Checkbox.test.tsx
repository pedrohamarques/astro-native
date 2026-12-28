import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import Checkbox from '../Checkbox';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onPress = jest.fn();

afterEach(() => {
  jest.clearAllMocks();
});

describe('Checkbox', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId, getByText } = await render(<Checkbox label="check this" onPress={onPress} />);

    expect(getByTestId('Checkbox').props.style).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(getByTestId('Checkbox.Box').props.style[0]).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginRight: 8,
      })
    );
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.border.strong,
        backgroundColor: light.background.default,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: light.text.primary,
      })
    );
  });

  it('renders correctly when startChecked is true and changes to unchecked when pressed', async () => {
    const { getByTestId, getByText, queryByTestId } = await render(
      <Checkbox startChecked testID="Checkbox" label="check this" onPress={onPress} />
    );

    expect(getByTestId('Checkbox').props.style).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(getByTestId('Checkbox.Box').props.style[0]).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginRight: 8,
      })
    );
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.action.background,
        backgroundColor: light.action.background,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: light.text.primary,
      })
    );
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();
    expect(queryByTestId('Checkbox.Check')).not.toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onPress).toHaveBeenCalledWith(false, false);

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.border.strong,
        backgroundColor: light.background.default,
      })
    );

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onPress).toHaveBeenCalledWith(true, false);
  });

  it('renders correctly when indeterminate is true and changes to indeterminate checked when pressed', async () => {
    const { getByTestId, getByText, queryByTestId } = await render(
      <Checkbox indeterminate testID="Checkbox" label="check this" onPress={onPress} />
    );

    expect(getByTestId('Checkbox').props.style).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(getByTestId('Checkbox.Box').props.style[0]).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginRight: 8,
      })
    );
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.border.strong,
        backgroundColor: light.background.default,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: light.text.primary,
      })
    );
    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onPress).toHaveBeenCalledWith(true, true);

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).not.toBeNull();
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.action.background,
        backgroundColor: light.action.background,
      })
    );

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onPress).toHaveBeenCalledWith(false, true);
  });

  it('renders correctly when disabled is true and do nothing when pressed', async () => {
    const { getByTestId, getByText, queryByTestId } = await render(
      <Checkbox disabled testID="Checkbox" label="check this" onPress={onPress} />
    );

    expect(getByTestId('Checkbox').props.style).toEqual(
      expect.objectContaining({ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' })
    );
    expect(getByTestId('Checkbox.Box').props.style[0]).toEqual(
      expect.objectContaining({
        width: 16,
        height: 16,
        borderRadius: 2,
        borderWidth: 2,
        marginRight: 8,
      })
    );
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.border.disabled,
        backgroundColor: light.background.default,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: light.text.disabled,
      })
    );
    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onPress).toHaveBeenCalledTimes(0);

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: light.border.disabled,
        backgroundColor: light.background.default,
      })
    );
  });
});
