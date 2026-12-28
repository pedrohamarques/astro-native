import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import OutlineButton from '../OutlineButton';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'OutlineButton',
};

describe('Outline Button', () => {
  it('renders correctly with default props', async () => {
    const { getByText, getByTestId } = await render(<OutlineButton text="MyButton" {...props} />);
    const button = getByTestId('OutlineButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: 'transparent',
        borderColor: light.action.foreground,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        color: light.action.foreground,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByText, getByTestId } = await render(<OutlineButton intent="danger" text="MyButton" {...props} />);
    const button = getByTestId('OutlineButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: 'transparent',
        borderColor: light.action.danger.foreground,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        color: light.action.danger.foreground,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByText, getByTestId } = await render(<OutlineButton intent="primary" text="MyButton" {...props} />);
    const button = getByTestId('OutlineButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: 'transparent',
        borderColor: light.action.foreground,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        color: light.action.foreground,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByText, getByTestId } = await render(<OutlineButton intent="success" text="MyButton" {...props} />);
    const button = getByTestId('OutlineButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: 'transparent',
        borderColor: light.action.success.foreground,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        color: light.action.success.foreground,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(<OutlineButton text="MyButton" loading {...props} />);
    const button = getByTestId('OutlineButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: 'transparent',
        borderColor: light.action.foreground,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.foreground);

    // loading and Earth color
    await rerender(<OutlineButton text="MyButton" intent="success" loading {...props} />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.success.foreground);

    // loading and Mars color
    await rerender(<OutlineButton text="MyButton" intent="danger" loading {...props} />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.danger.foreground);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(<OutlineButton text="MyButton" disabled {...props} />);
    const button = getByTestId('OutlineButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: 'transparent',
        borderColor: light.border.disabled,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        color: light.text.disabled,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('fires onPress prop when pressed', async () => {
    const { getByTestId } = await render(<OutlineButton intent="success" text="MyButton" {...props} />);
    const button = getByTestId('OutlineButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
