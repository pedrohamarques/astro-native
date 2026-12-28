import React from 'react';
import { render } from '@testing-library/react-native';

import { AlertIcon } from '../../Icons';

import {
  getButtonPadding,
  getIconSize,
  getBorderRadius,
  getIntentColors,
  getSolidColors,
  getForegroundColors,
  getIcon,
} from '../utils';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

describe('Button/utils', () => {
  it('getButtonPadding', async () => {
    let options = {
      noHorizontalPadding: false,
      hasIcon: false,
    };
    expect(getButtonPadding('very-small', options)).toEqual({ paddingVertical: 4, paddingHorizontal: 20 });
    expect(getButtonPadding('small', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 26 });
    expect(getButtonPadding('medium', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 46 });
    expect(getButtonPadding('large', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 64 });

    options = {
      noHorizontalPadding: true,
      hasIcon: false,
    };
    expect(getButtonPadding('very-small', options)).toEqual({ paddingVertical: 4, paddingHorizontal: 4 });
    expect(getButtonPadding('small', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 8 });
    expect(getButtonPadding('medium', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 8 });
    expect(getButtonPadding('large', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 8 });

    options = {
      noHorizontalPadding: false,
      hasIcon: true,
    };
    expect(getButtonPadding('very-small', options)).toEqual({ paddingVertical: 4, paddingHorizontal: 10 });
    expect(getButtonPadding('small', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 13 });
    expect(getButtonPadding('medium', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 23 });
    expect(getButtonPadding('large', options)).toEqual({ paddingVertical: 8, paddingHorizontal: 32 });
  });

  it('getIconSize', async () => {
    expect(getIconSize('very-small')).toEqual({ width: 24, height: 24 });
    expect(getIconSize('small')).toEqual({ width: 28, height: 28 });
    expect(getIconSize('medium')).toEqual({ width: 32, height: 32 });
    expect(getIconSize('large')).toEqual({ width: 48, height: 48 });
  });

  it('getBorderRadius', async () => {
    let options = {
      noHorizontalPadding: false,
      hasIcon: false,
    };
    expect(getBorderRadius('very-small', options)).toBe(16);
    expect(getBorderRadius('small', options)).toBe(22);
    expect(getBorderRadius('medium', options)).toBe(24);
    expect(getBorderRadius('large', options)).toBe(32);

    options = {
      noHorizontalPadding: true,
      hasIcon: false,
    };
    expect(getBorderRadius('very-small', options)).toBe(28);
    expect(getBorderRadius('small', options)).toBe(36);
    expect(getBorderRadius('medium', options)).toBe(40);
    expect(getBorderRadius('large', options)).toBe(56);

    options = {
      noHorizontalPadding: false,
      hasIcon: true,
    };
    expect(getBorderRadius('very-small', options)).toBe(16);
    expect(getBorderRadius('small', options)).toBe(22);
    expect(getBorderRadius('medium', options)).toBe(24);
    expect(getBorderRadius('large', options)).toBe(32);
  });

  it('getIntentColors', async () => {
    expect(getIntentColors(light, 'primary')).toBe(light.action);
    expect(getIntentColors(light, 'danger')).toBe(light.action.danger);
  });

  it('getSolidColors', async () => {
    expect(getSolidColors(light, 'success', false)).toEqual({
      backgroundColor: light.action.success.background,
      textColor: light.action.success.text,
    });
    expect(getSolidColors(light, 'success', true)).toEqual({
      backgroundColor: light.background.disabled,
      textColor: light.text.disabled,
    });
  });

  it('getForegroundColors', async () => {
    expect(getForegroundColors(light, 'neutral', false)).toEqual({
      borderColor: light.action.neutral.foreground,
      textColor: light.action.neutral.foreground,
    });
    expect(getForegroundColors(light, 'neutral', true)).toEqual({
      borderColor: light.border.disabled,
      textColor: light.text.disabled,
    });
  });

  describe('getIcon', () => {
    it('when iconName is valid, returns Icon', async () => {
      const Icon = getIcon('Alert');
      const { getByTestId: getIconByTestId } = await render(<Icon testID="Icon" />);
      const { getByTestId } = await render(<AlertIcon testID="Alert" />);

      expect(getIconByTestId('Icon').props.id).toEqual(getByTestId('Alert').props.id);
    });

    it('when iconName is not valid, returns null', async () => {
      const Icon = getIcon('NotValidIconName');
      const { queryByTestId } = await render(<Icon testID="NotValidIconName" />);

      expect(queryByTestId('Icon')).toBeNull();
    });
  });
});
