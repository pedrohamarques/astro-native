import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { colors } from '@magnetis/astro-galaxy-tokens';

import Checkbox from '../Checkbox';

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
        borderColor: colors.moon500,
        backgroundColor: colors.space100,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: colors.moon900,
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
        borderColor: colors.uranus500,
        backgroundColor: colors.uranus500,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: colors.moon900,
      })
    );
    expect(queryByTestId('Checkbox.Indeterminate')).toBeNull();
    expect(queryByTestId('Checkbox.Check')).not.toBeNull();

    await fireEvent.press(getByTestId('Checkbox'));
    expect(onPress).toHaveBeenCalledWith(false, false);

    expect(queryByTestId('Checkbox.Check')).toBeNull();
    expect(getByTestId('Checkbox.Box').props.style[1]).toEqual(
      expect.objectContaining({
        borderColor: colors.moon500,
        backgroundColor: colors.space100,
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
        borderColor: colors.moon500,
        backgroundColor: colors.space100,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: colors.moon900,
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
        borderColor: colors.uranus500,
        backgroundColor: colors.uranus500,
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
        borderColor: colors.moon200,
        backgroundColor: colors.space100,
      })
    );
    expect(getByText('check this').props.style).toEqual(
      expect.objectContaining({
        color: colors.moon200,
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
        borderColor: colors.moon200,
        backgroundColor: colors.space100,
      })
    );
  });
});
