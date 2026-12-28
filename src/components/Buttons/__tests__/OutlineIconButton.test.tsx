import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { colors } from '@magnetis/astro-galaxy-tokens';

import OutlineIconButton from '../OutlineIconButton';

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'OutlineIconButton',
};

describe('Outline Icon Button', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId } = await render(<OutlineIconButton {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.uranus500,
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByTestId } = await render(<OutlineIconButton color="mars" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.mars500,
      })
    );
  });

  it('renders correctly with color Venus', async () => {
    const { getByTestId } = await render(<OutlineIconButton color="venus" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.venus400,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByTestId } = await render(<OutlineIconButton color="uranus" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.uranus500,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByTestId } = await render(<OutlineIconButton color="earth" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.earth600,
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(<OutlineIconButton loading {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.uranus500,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.uranus500);

    // loading and Earth color
    await rerender(<OutlineIconButton color="earth" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.earth600);

    // loading and Venus color
    await rerender(<OutlineIconButton color="venus" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.venus400);

    // loading and Mars color
    await rerender(<OutlineIconButton color="mars" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.mars500);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId } = await render(<OutlineIconButton disabled {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: colors.moon300,
      })
    );
  });

  it('fires onPress prop when pressed', async () => {
    const { getByTestId } = await render(<OutlineIconButton color="earth" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
