import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import IconButton from '../IconButton';
import TrashIcon from '../../../icons/TrashIcon';

const { light } = themes;

describe('IconButton', () => {
  it('takes its name from accessibilityLabel', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(<IconButton icon={TrashIcon} accessibilityLabel="Delete" onPress={onPress} />);

    await fireEvent.press(getByRole('button', { name: 'Delete' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['solid', light.action.background, light.action.background],
    ['outline', 'transparent', light.action.foreground],
    ['ghost', 'transparent', 'transparent'],
  ] as const)('paints the %s variant', async (variant, backgroundColor, borderColor) => {
    const { getByTestId } = await render(
      <IconButton testID="button" variant={variant} icon={TrashIcon} accessibilityLabel="Delete" />
    );

    expect(StyleSheet.flatten(getByTestId('button').props.style)).toMatchObject({ backgroundColor, borderColor });
  });
});
