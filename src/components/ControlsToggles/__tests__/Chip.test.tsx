import React, { ComponentRef, createRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import CakeIcon from '../../../icons/CakeIcon';
import Chip from '../Chip';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);
const { action, background, text } = themes.light;

afterEach(() => jest.restoreAllMocks());

describe('Chip', () => {
  it('turns on and off when pressed, and reports it', async () => {
    const onValueChange = jest.fn();
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole } = await render(
      <Chip ref={ref} icon={CakeIcon} onValueChange={onValueChange} style={{ marginTop: 7 }}>
        Vegan
      </Chip>
    );
    const chip = getByRole('checkbox', { name: 'Vegan', checked: false });

    expect(ref.current).not.toBeNull();
    expect(style(chip)).toMatchObject({ backgroundColor: 'transparent', marginTop: 7 });

    await fireEvent.press(chip);

    expect(onValueChange).toHaveBeenLastCalledWith(true, expect.anything());
    expect(style(getByRole('checkbox', { checked: true }))).toMatchObject({ backgroundColor: action.background });
  });

  it('follows its value when controlled', async () => {
    const onValueChange = jest.fn();
    const { getByRole } = await render(
      <Chip value={false} onValueChange={onValueChange}>
        Vegan
      </Chip>
    );

    await fireEvent.press(getByRole('checkbox'));

    expect(onValueChange).toHaveBeenCalledWith(true, expect.anything());
    expect(getByRole('checkbox', { checked: false })).toBeTruthy();
  });

  it.each([
    [false, background.disabled],
    [true, text.disabled],
  ])('cannot be pressed while disabled, selected: %s', async (selected, backgroundColor) => {
    const onValueChange = jest.fn();
    const { getByRole } = await render(
      <Chip disabled defaultValue={selected} onValueChange={onValueChange}>
        Vegan
      </Chip>
    );

    await fireEvent.press(getByRole('checkbox', { disabled: true }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(style(getByRole('checkbox'))).toMatchObject({ backgroundColor });
  });

  it.each([
    ['very-small', 12],
    ['small', 14],
    ['medium', 16],
    ['large', 24],
  ] as const)('sizes the text and icon of a %s chip, and reaches 48 px', async (size, fontSize) => {
    const { getByRole, getByText, getByTestId } = await render(
      <Chip size={size} icon={CakeIcon}>
        Vegan
      </Chip>
    );
    const { paddingVertical, borderWidth } = style(getByRole('checkbox')) as Record<string, number>;
    const { lineHeight } = style(getByText('Vegan')) as Record<string, number>;
    const { top, bottom } = getByRole('checkbox').props.hitSlop;

    expect(style(getByText('Vegan'))).toMatchObject({ fontSize });
    expect(style(getByTestId('Chip.Icon'))).toMatchObject({ width: fontSize });
    expect(lineHeight + 2 * (paddingVertical + borderWidth) + top + bottom).toBeGreaterThanOrEqual(48);
  });

  it('is toggled with Space on the web', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const { getByRole } = await render(<Chip>Vegan</Chip>);

    await fireEvent(getByRole('checkbox'), 'keyDown', { key: ' ', preventDefault: jest.fn() });

    expect(getByRole('checkbox', { checked: true })).toBeTruthy();
  });
});
