import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { colors } from '@magnetis/astro-galaxy-tokens';

import GhostIconButton from '../GhostIconButton';

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'GhostIconButton',
};

describe('Ghost Icon Button', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId } = await render(<GhostIconButton {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByTestId } = await render(<GhostIconButton color="mars" {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );
  });

  it('renders correctly with color Venus', async () => {
    const { getByTestId } = await render(<GhostIconButton color="venus" {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByTestId } = await render(<GhostIconButton color="uranus" {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByTestId } = await render(<GhostIconButton color="earth" {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(<GhostIconButton loading {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.uranus500);

    // loading and Earth color
    await rerender(<GhostIconButton color="earth" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.earth600);

    // loading and Venus color
    await rerender(<GhostIconButton color="venus" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.venus400);

    // loading and Mars color
    await rerender(<GhostIconButton color="mars" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.mars500);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId } = await render(<GhostIconButton disabled {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      })
    );
  });

  it('fires onPress prop when pressed', async () => {
    const { getByTestId } = await render(<GhostIconButton color="earth" {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
