import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import PrimaryButton from '../PrimaryButton';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'PrimaryButton',
};

describe('Primary Button', () => {
  it('renders correctly with default props', async () => {
    const { getByText, getByTestId } = await render(<PrimaryButton text="MyButton" {...props} />);
    const button = getByTestId('PrimaryButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: light.action.background,
        borderColor: light.action.background,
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
        color: light.action.text,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByText, getByTestId } = await render(<PrimaryButton intent="danger" text="MyButton" {...props} />);
    const button = getByTestId('PrimaryButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: light.action.danger.background,
        borderColor: light.action.danger.background,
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
        color: light.action.danger.text,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByText, getByTestId } = await render(<PrimaryButton intent="primary" text="MyButton" {...props} />);
    const button = getByTestId('PrimaryButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: light.action.background,
        borderColor: light.action.background,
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
        color: light.action.text,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByText, getByTestId } = await render(<PrimaryButton intent="success" text="MyButton" {...props} />);
    const button = getByTestId('PrimaryButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: light.action.success.background,
        borderColor: light.action.success.background,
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
        color: light.action.success.text,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(<PrimaryButton text="MyButton" loading {...props} />);
    const button = getByTestId('PrimaryButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: light.action.background,
        borderColor: light.action.background,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.text);

    // loading and Earth color
    await rerender(<PrimaryButton text="MyButton" intent="success" loading {...props} />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.success.text);

    // loading and Mars color
    await rerender(<PrimaryButton text="MyButton" intent="danger" loading {...props} />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(light.action.danger.text);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(<PrimaryButton text="MyButton" disabled {...props} />);
    const button = getByTestId('PrimaryButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 46,
        backgroundColor: light.background.disabled,
        borderColor: light.background.disabled,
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
    const { getByTestId } = await render(<PrimaryButton intent="success" text="MyButton" {...props} />);
    const button = getByTestId('PrimaryButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
