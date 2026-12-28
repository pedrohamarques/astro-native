import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import GhostIconButton from '../GhostIconButton';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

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
    const { getByTestId } = await render(<GhostIconButton intent="danger" {...props} icon="Alert" />);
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
    const { getByTestId } = await render(<GhostIconButton intent="primary" {...props} icon="Alert" />);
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
    const { getByTestId } = await render(<GhostIconButton intent="success" {...props} icon="Alert" />);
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

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.foreground);

    // loading and Earth color
    await rerender(<GhostIconButton intent="success" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.success.foreground);

    // loading and Mars color
    await rerender(<GhostIconButton intent="danger" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.danger.foreground);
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
    const { getByTestId } = await render(<GhostIconButton intent="success" {...props} icon="Alert" />);
    const button = getByTestId('GhostIconButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
