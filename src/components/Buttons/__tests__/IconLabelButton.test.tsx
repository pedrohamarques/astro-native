import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { colors } from '@magnetis/astro-galaxy-tokens';

import IconLabelButton from '../IconLabelButton';

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'IconLabelButton',
};

describe('Icon Label Button', () => {
  it('renders correctly with default props', async () => {
    const { getByText, getByTestId } = await render(<IconLabelButton text="MyButton" {...props} icon="Alert" />);
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');
    const icon = getByTestId('IconLabelButton.Icon');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.uranus500,
        borderColor: colors.uranus500,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.space100,
        fontSize: 16,
        lineHeight: 24,
      })
    );

    expect(icon.props.style).toEqual(
      expect.objectContaining({
        marginLeft: 0,
        marginRight: 9,
      })
    );
  });

  it('renders correctly with color Mars', async () => {
    const { getByText, getByTestId } = await render(
      <IconLabelButton color="mars" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.mars500,
        borderColor: colors.mars500,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.space100,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Venus', async () => {
    const { getByText, getByTestId } = await render(
      <IconLabelButton color="venus" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.venus400,
        borderColor: colors.venus400,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.space100,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByText, getByTestId } = await render(
      <IconLabelButton color="uranus" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.uranus500,
        borderColor: colors.uranus500,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.space100,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByText, getByTestId } = await render(
      <IconLabelButton color="earth" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.earth400,
        borderColor: colors.earth400,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.moon900,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(<IconLabelButton text="MyButton" loading {...props} icon="Alert" />);
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.uranus500,
        borderColor: colors.uranus500,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.space100);

    // loading and Earth color
    await rerender(<IconLabelButton text="MyButton" color="earth" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.moon900);

    // loading and Venus color
    await rerender(<IconLabelButton text="MyButton" color="venus" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.space100);

    // loading and Mars color
    await rerender(<IconLabelButton text="MyButton" color="mars" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.space100);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(
      <IconLabelButton text="MyButton" disabled {...props} icon="Alert" />
    );
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.moon300,
        borderColor: colors.moon300,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.space100,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly when iconPosition is right', async () => {
    const { getByTestId, getByText } = await render(
      <IconLabelButton text="MyButton" disabled {...props} icon="Alert" iconPosition="right" />
    );
    const button = getByTestId('IconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');
    const icon = getByTestId('IconLabelButton.Icon');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: colors.moon300,
        borderColor: colors.moon300,
      })
    );

    expect(text.props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-SemiBold',
        alignItems: 'center',
      })
    );
    expect(text.props.style[1]).toEqual(
      expect.objectContaining({
        color: colors.space100,
        fontSize: 16,
        lineHeight: 24,
      })
    );

    expect(icon.props.style).toEqual(
      expect.objectContaining({
        marginLeft: 9,
        marginRight: 0,
      })
    );
  });

  it('fires onPress prop when pressed', async () => {
    const { getByTestId } = await render(<IconLabelButton color="earth" text="MyButton" {...props} icon="Alert" />);
    const button = getByTestId('IconLabelButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
