import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import IconButton from '../IconButton';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'IconButton',
};

describe('Icon Button', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId } = await render(<IconButton {...props} icon="Alert" />);
    const button = getByTestId('IconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: light.action.background,
        borderColor: light.action.background,
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByTestId } = await render(<IconButton intent="danger" {...props} icon="Alert" />);
    const button = getByTestId('IconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: light.action.danger.background,
        borderColor: light.action.danger.background,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByTestId } = await render(<IconButton intent="primary" {...props} icon="Alert" />);
    const button = getByTestId('IconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: light.action.background,
        borderColor: light.action.background,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByTestId } = await render(<IconButton intent="success" {...props} icon="Alert" />);
    const button = getByTestId('IconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: light.action.success.background,
        borderColor: light.action.success.background,
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(<IconButton loading {...props} icon="Alert" />);
    const button = getByTestId('IconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: light.action.background,
        borderColor: light.action.background,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.text);

    // loading and Earth color
    await rerender(<IconButton intent="success" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.success.text);

    // loading and Mars color
    await rerender(<IconButton intent="danger" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.danger.text);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId } = await render(<IconButton disabled {...props} icon="Alert" />);
    const button = getByTestId('IconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: light.background.disabled,
        borderColor: light.background.disabled,
      })
    );
  });

  it('fires onPress prop when pressed', async () => {
    const { getByTestId } = await render(<IconButton intent="success" {...props} icon="Alert" />);
    const button = getByTestId('IconButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
