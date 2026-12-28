import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import IconLinkButton from '../IconLinkButton';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onPress = jest.fn();

const props = {
  onPress,
  testID: 'IconLinkButton',
};

describe('Outline Icon Label Button', () => {
  it('renders correctly with default props', async () => {
    const { getByText, getByTestId } = await render(<IconLinkButton text="MyButton" {...props} icon="Alert" />);
    const text = getByText('MyButton');
    const icon = getByTestId('IconLinkButton.Icon');

    expect(text.props.style).toEqual(
      expect.objectContaining({
        color: light.action.foreground,
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
      })
    );

    expect(icon.props.style).toEqual(
      expect.objectContaining({
        marginLeft: 0,
        marginRight: 9,
      })
    );
  });

  it('renders correctly when disabled is true', async () => {
    const { getByText } = await render(<IconLinkButton disabled text="MyButton" {...props} icon="Alert" />);
    const text = getByText('MyButton');

    expect(text.props.style).toEqual(
      expect.objectContaining({
        color: light.text.disabled,
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
      })
    );
  });

  it('renders correctly when iconPosition is right', async () => {
    const { getByText, getByTestId } = await render(
      <IconLinkButton iconPosition="right" text="MyButton" {...props} icon="Alert" />
    );
    const text = getByText('MyButton');
    const icon = getByTestId('IconLinkButton.Icon');

    expect(text.props.style).toEqual(
      expect.objectContaining({
        color: light.action.foreground,
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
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
    const { getByTestId } = await render(<IconLinkButton text="MyButton" {...props} icon="Alert" />);
    const button = getByTestId('IconLinkButton');

    await fireEvent.press(button);
  });
});
