import React, { createRef } from 'react';
import { ComponentRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Button from '../Button';
import { ThemeProvider } from '../../../theme';
import HeartIcon from '../../../icons/HeartIcon';
import type { ButtonIntent, ButtonSize } from '../types';

const { light, dark } = themes;
const style = (node: { props: Record<string, unknown> }) =>
  StyleSheet.flatten(node.props.style as object) as Record<string, unknown>;

const intents: ButtonIntent[] = ['primary', 'success', 'danger', 'neutral', 'inverse'];
const colorsOf = (intent: ButtonIntent) => (intent === 'primary' ? light.action : light.action[intent]);

describe('Button', () => {
  it.each(intents)('paints a solid %s button from the theme', async (intent) => {
    const { getByTestId, getByText } = await render(
      <Button testID="button" intent={intent}>
        Go
      </Button>
    );
    const { background, text } = colorsOf(intent);

    expect(style(getByTestId('button'))).toMatchObject({ backgroundColor: background, borderColor: background });
    expect(style(getByText('Go'))).toMatchObject({ color: text, fontFamily: 'Poppins-SemiBold' });
  });

  it.each(intents)('paints outline and ghost %s buttons with the foreground color', async (intent) => {
    const { getByTestId } = await render(
      <>
        <Button testID="outline" variant="outline" intent={intent}>
          Outline
        </Button>
        <Button testID="ghost" variant="ghost" intent={intent}>
          Ghost
        </Button>
      </>
    );

    expect(style(getByTestId('outline'))).toMatchObject({
      backgroundColor: 'transparent',
      borderColor: colorsOf(intent).foreground,
    });
    expect(style(getByTestId('ghost'))).toMatchObject({
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      paddingHorizontal: 8,
    });
  });

  it.each(intents)('paints a subtle %s button with the subtle background', async (intent) => {
    const { getByTestId, getByText } = await render(
      <Button testID="button" variant="subtle" intent={intent}>
        Go
      </Button>
    );
    const { backgroundSubtle, foreground } = colorsOf(intent);

    expect(style(getByTestId('button'))).toMatchObject({
      backgroundColor: backgroundSubtle,
      borderColor: backgroundSubtle,
    });
    expect(style(getByText('Go'))).toMatchObject({ color: foreground });
  });

  it('paints a disabled subtle button as disabled', async () => {
    const { getByTestId, getByText } = await render(
      <Button testID="button" variant="subtle" disabled>
        Go
      </Button>
    );

    expect(style(getByTestId('button'))).toMatchObject({ backgroundColor: light.background.disabled });
    expect(style(getByText('Go'))).toMatchObject({ color: light.text.disabled });
  });

  it.each([
    ['very-small', 20, 12],
    ['small', 24, 12],
    ['medium', 48, 24],
    ['large', 64, 32],
  ] as [ButtonSize, number, number][])('pads a %s button, less next to an icon', async (size, padding, withIcon) => {
    const { getByTestId } = await render(
      <>
        <Button testID="text" size={size}>
          Go
        </Button>
        <Button testID="icon" size={size} startIcon={HeartIcon}>
          Go
        </Button>
      </>
    );

    expect(style(getByTestId('text')).paddingHorizontal).toBe(padding);
    expect(style(getByTestId('icon')).paddingHorizontal).toBe(withIcon);
  });

  it('shows a link without a box, in regular text', async () => {
    const { getByTestId, getByText } = await render(
      <Button testID="button" variant="link" startIcon={HeartIcon}>
        Go
      </Button>
    );

    expect(style(getByTestId('button')).borderWidth).toBeUndefined();
    expect(style(getByText('Go'))).toMatchObject({ color: light.action.foreground, fontFamily: 'Poppins-Regular' });
  });

  it('places icons before and after the text', async () => {
    const { getByTestId } = await render(
      <Button startIcon={HeartIcon} endIcon={HeartIcon}>
        Go
      </Button>
    );

    expect(getByTestId('Button.StartIcon')).toBeTruthy();
    expect(getByTestId('Button.EndIcon')).toBeTruthy();
  });

  it('presses, and passes on the event', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(<Button onPress={onPress}>Go</Button>);
    await fireEvent.press(getByRole('button', { name: 'Go' }));

    expect(onPress).toHaveBeenCalledWith(expect.objectContaining({ nativeEvent: expect.anything() }));
  });

  it('cannot be pressed while disabled or loading, and says so', async () => {
    const onPress = jest.fn();
    const { getByRole, getByTestId, getByText } = await render(
      <>
        <Button disabled onPress={onPress}>
          Disabled
        </Button>
        <Button testID="loading" loading onPress={onPress}>
          Loading
        </Button>
      </>
    );

    await fireEvent.press(getByRole('button', { name: 'Disabled', disabled: true }));
    await fireEvent.press(getByTestId('loading'));

    expect(onPress).not.toHaveBeenCalled();
    expect(style(getByText('Disabled')).color).toBe(light.text.disabled);
    expect(getByRole('button', { busy: true })).toBeTruthy();
    expect(getByTestId('BaseButton.ActivityIndicator').props.color).toBe(light.action.text);
  });

  it('follows the theme', async () => {
    const { getByTestId } = await render(
      <ThemeProvider colorScheme="dark">
        <Button testID="button">Go</Button>
      </ThemeProvider>
    );

    expect(style(getByTestId('button')).backgroundColor).toBe(dark.action.background);
  });

  it('enlarges the touch area of a small button, unless given one', async () => {
    const layout = { nativeEvent: { layout: { width: 100, height: 28 } } };
    const onLayout = jest.fn();
    const { getByTestId, rerender } = await render(
      <Button testID="button" onLayout={onLayout}>
        Go
      </Button>
    );

    await fireEvent(getByTestId('button'), 'layout', layout);
    expect(getByTestId('button').props.hitSlop).toEqual({ top: 10, bottom: 10, left: 0, right: 0 });
    expect(onLayout).toHaveBeenCalledWith(layout);

    await rerender(
      <Button testID="button" hitSlop={4}>
        Go
      </Button>
    );
    expect(getByTestId('button').props.hitSlop).toBe(4);
  });

  it('forwards ref and accepts a style function', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId } = await render(
      <Button ref={ref} testID="button" style={() => ({ marginTop: 3 })}>
        Go
      </Button>
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('button')).marginTop).toBe(3);
  });
});
