import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import OutlineIconButton from '../OutlineIconButton';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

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
        borderColor: light.action.foreground,
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByTestId } = await render(<OutlineIconButton intent="danger" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: light.action.danger.foreground,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByTestId } = await render(<OutlineIconButton intent="primary" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: light.action.foreground,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByTestId } = await render(<OutlineIconButton intent="success" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 40,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 8,
        backgroundColor: 'transparent',
        borderColor: light.action.success.foreground,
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
        borderColor: light.action.foreground,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.foreground);

    // loading and Earth color
    await rerender(<OutlineIconButton intent="success" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.success.foreground);

    // loading and Mars color
    await rerender(<OutlineIconButton intent="danger" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.danger.foreground);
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
        borderColor: light.border.disabled,
      })
    );
  });

  it('fires onPress prop when pressed', async () => {
    const { getByTestId } = await render(<OutlineIconButton intent="success" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
