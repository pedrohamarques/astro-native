import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Selection, { SelectionItem } from '../Selection';
import CakeIcon from '../../../icons/CakeIcon';
import { ThemeProvider } from '../../../theme';

beforeEach(() => jest.clearAllMocks());

const items: SelectionItem[] = [
  { label: 'Item #1', value: 'item-1', icon: CakeIcon },
  { label: 'Item #2', value: 'item-2' },
  { label: 'Item #3', value: 'item-3', disabled: true },
];
const onValueChange = jest.fn();
const props = { items, onValueChange };

const style = (node: { props: Record<string, unknown> }) =>
  StyleSheet.flatten(node.props.style as object) as Record<string, unknown>;

type Screen = Awaited<ReturnType<typeof render>>;

/** The text color and background of an item. */
function look({ getByTestId, getByText }: Screen, number: number) {
  const { backgroundColor } = style(getByTestId(`Selection.Item.Pressable-item-${number}`));
  const { color } = style(getByText(`Item #${number}`));

  return { color, backgroundColor };
}

describe('Selection', () => {
  describe.each(Object.entries(themes))('in the %s theme', (scheme, theme) => {
    const expected = {
      active: { color: theme.action.text, backgroundColor: theme.action.background },
      inactive: { color: theme.action.foreground, backgroundColor: theme.background.subtle },
      disabled: { color: theme.text.disabled, backgroundColor: theme.background.disabled },
    };
    const themed = (disabled = false) => (
      <ThemeProvider colorScheme={scheme as keyof typeof themes}>
        <Selection {...props} disabled={disabled} />
      </ThemeProvider>
    );

    it('colors the items by their state', async () => {
      const screen = await render(themed());

      expect(look(screen, 1)).toEqual(expect.objectContaining(expected.active));
      expect(look(screen, 2)).toEqual(expect.objectContaining(expected.inactive));
      expect(look(screen, 3)).toEqual(expect.objectContaining(expected.disabled));

      await fireEvent.press(screen.getByTestId('Selection.Item.Pressable-item-2'));

      expect(look(screen, 1)).toEqual(expect.objectContaining(expected.inactive));
      expect(look(screen, 2)).toEqual(expect.objectContaining(expected.active));
    });

    it('colors every item as disabled when the component is', async () => {
      const screen = await render(themed(true));

      for (const number of [1, 2, 3]) {
        expect(look(screen, number)).toEqual(expect.objectContaining(expected.disabled));
      }
    });
  });

  it.each([
    ['very-small', 12, 16],
    ['small', 14, 20],
    ['medium', 16, 24],
    ['large', 24, 32],
  ] as const)('sizes the text, icon and padding of a %s item', async (size, fontSize, padding) => {
    const { getByTestId, getByText } = await render(<Selection {...props} size={size} />);

    expect(style(getByText('Item #1')).fontSize).toBe(fontSize);
    expect(style(getByTestId('Selection.Item.Icon-item-1'))).toMatchObject({ width: fontSize * 1.5 });
    expect(style(getByTestId('Selection.Item.Pressable-item-1')).paddingHorizontal).toBe(padding);
  });

  it('calls onValueChange with the pressed value', async () => {
    const { getByTestId } = await render(<Selection {...props} />);

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-2'));
    expect(onValueChange).toHaveBeenCalledWith('item-2', expect.anything());
  });

  it.each([
    ['the selected item', false, 1],
    ['a disabled item', false, 3],
    ['an item of a disabled component', true, 2],
  ])('does not call onValueChange for %s', async (_, disabled, number) => {
    const { getByTestId } = await render(<Selection {...props} disabled={disabled} />);

    await fireEvent.press(getByTestId(`Selection.Item.Pressable-item-${number}`));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
