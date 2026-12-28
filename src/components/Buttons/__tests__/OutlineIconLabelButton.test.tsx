import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { colors } from '@magnetis/astro-galaxy-tokens';

import OutlineIconLabelButton from '../OutlineIconLabelButton';

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'OutlineIconLabelButton',
};

describe('Outline Icon Label Button', () => {
  it('renders correctly with default props', async () => {
    const { getByText, getByTestId } = await render(<OutlineIconLabelButton text="MyButton" {...props} icon="Alert" />);
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');
    const icon = getByTestId('OutlineIconLabelButton.Icon');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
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
        color: colors.uranus500,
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
      <OutlineIconLabelButton color="mars" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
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
        color: colors.mars500,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Venus', async () => {
    const { getByText, getByTestId } = await render(
      <OutlineIconLabelButton color="venus" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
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
        color: colors.venus400,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Uranus', async () => {
    const { getByText, getByTestId } = await render(
      <OutlineIconLabelButton color="uranus" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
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
        color: colors.uranus500,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly with color Earth', async () => {
    const { getByText, getByTestId } = await render(
      <OutlineIconLabelButton color="earth" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
        borderColor: colors.earth600,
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
        color: colors.earth600,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly when loading is true', async () => {
    const { getByTestId, rerender } = await render(
      <OutlineIconLabelButton text="MyButton" loading {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
        borderColor: colors.uranus500,
      })
    );

    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.uranus500);

    // loading and Earth color
    await rerender(<OutlineIconLabelButton text="MyButton" color="earth" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.earth600);

    // loading and Venus color
    await rerender(<OutlineIconLabelButton text="MyButton" color="venus" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.venus400);

    // loading and Mars color
    await rerender(<OutlineIconLabelButton text="MyButton" color="mars" loading {...props} icon="Alert" />);
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toEqual(colors.mars500);
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(
      <OutlineIconLabelButton text="MyButton" disabled {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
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
        color: colors.moon300,
        fontSize: 16,
        lineHeight: 24,
      })
    );
  });

  it('renders correctly when iconPosition is right', async () => {
    const { getByTestId, getByText } = await render(
      <OutlineIconLabelButton text="MyButton" disabled {...props} icon="Alert" iconPosition="right" />
    );
    const button = getByTestId('OutlineIconLabelButton');
    const buttonStyle = Object.assign({}, ...button.props.style);
    const text = getByText('MyButton');
    const icon = getByTestId('OutlineIconLabelButton.Icon');

    expect(buttonStyle).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 2,
        paddingVertical: 8,
        paddingHorizontal: 23,
        backgroundColor: 'transparent',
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
        color: colors.moon300,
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
    const { getByTestId } = await render(
      <OutlineIconLabelButton color="earth" text="MyButton" {...props} icon="Alert" />
    );
    const button = getByTestId('OutlineIconLabelButton');

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
