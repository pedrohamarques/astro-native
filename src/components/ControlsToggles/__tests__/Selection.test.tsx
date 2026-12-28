import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import Selection, { SelectionItem } from '../Selection';
import CakeIcon from '../../../icons/CakeIcon';
import { themes, colors as palette } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

afterEach(() => jest.clearAllMocks());

const items: SelectionItem[] = [
  { label: 'Item #1', value: 'item-1', icon: CakeIcon },
  { label: 'Item #2', value: 'item-2', activeColor: palette.red500, activeTextColor: palette.neutral700 },
  { label: 'Item #3', value: 'item-3', disabled: true },
  { label: 'Item #4', value: 'item-4', activeColor: palette.pink500 },
  { label: 'Item #5', value: 'item-5', activeTextColor: palette.green500 },
  { label: 'Item #6', value: 'item-6' },
];

const onChange = jest.fn();

const props = {
  items,
  onValueChange: onChange,
  backgroundColor: palette.white,
  textColor: palette.neutral900,
  activeItemColor: palette.blue600,
  activeTextColor: palette.white,
  disabledColor: palette.neutral200,
};

describe('Selection', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId, getByText } = await render(<Selection {...props} />);

    // Check Container styles
    expect(StyleSheet.flatten(getByTestId('Selection').props.style)).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );

    // Check Pressable styles
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        alignItems: 'center',
        borderRadius: 8,
        flexGrow: 0,
        flexShrink: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 10,
        minWidth: '80%',
        paddingVertical: 8,
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
        paddingHorizontal: 16 * 1.5,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        color: palette.white,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-2').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #2').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-3').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #3').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-4').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #4').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-5').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #5').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-6').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #6').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders correctly when backgroundColor and activeItemColor are not passed', async () => {
    const { getByTestId, getByText } = await render(
      <Selection
        items={props.items}
        onValueChange={props.onValueChange}
        textColor={props.textColor}
        activeTextColor={props.activeTextColor}
        disabledColor={props.disabledColor}
      />
    );

    // Check container styles
    expect(StyleSheet.flatten(getByTestId('Selection').props.style)).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );

    // Check Pressable styles
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        minWidth: '80%',
        marginVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
        flexShrink: 0,
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
        paddingHorizontal: 24,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        color: palette.white,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders icon aside when option has it', async () => {
    const { queryByTestId } = await render(<Selection {...props} />);

    expect(queryByTestId('Selection.Item.Icon-item-1')).not.toBeNull();
  });

  it('changes color of active items', async () => {
    const { getByTestId, getByText } = await render(<Selection {...props} />);

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        color: palette.white,
      })
    );

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-2'));
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-2').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.red500,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #2').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral700,
      })
    );

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-3'));
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-3').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #3').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
      })
    );

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-4'));
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-4').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.pink500,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #4').props.style)).toEqual(
      expect.objectContaining({
        color: palette.white,
      })
    );

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-5'));
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-5').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #5').props.style)).toEqual(
      expect.objectContaining({
        color: palette.green500,
      })
    );

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-6'));
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-6').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #6').props.style)).toEqual(
      expect.objectContaining({
        color: palette.white,
      })
    );
  });

  it('renders correctly in every size', async () => {
    const { getByTestId, getByText, rerender } = await render(<Selection size="very-small" {...props} />);

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        paddingHorizontal: 12 * 1.5,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 12,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Icon-item-1').props.style)).toEqual(
      expect.objectContaining({
        width: 12 * 1.5,
        height: 12 * 1.5,
      })
    );

    await rerender(<Selection {...props} size="small" />);
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        paddingHorizontal: 14 * 1.5,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 14,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Icon-item-1').props.style)).toEqual(
      expect.objectContaining({
        width: 14 * 1.5,
        height: 14 * 1.5,
      })
    );

    await rerender(<Selection {...props} size="medium" />);
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        paddingHorizontal: 16 * 1.5,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Icon-item-1').props.style)).toEqual(
      expect.objectContaining({
        width: 16 * 1.5,
        height: 16 * 1.5,
      })
    );

    await rerender(<Selection {...props} size="large" />);
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        paddingHorizontal: 24 * 1.5,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 24,
      })
    );
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Icon-item-1').props.style)).toEqual(
      expect.objectContaining({
        width: 24 * 1.5,
        height: 24 * 1.5,
      })
    );
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(<Selection disabled {...props} />);

    // Check ScrolView styles
    expect(StyleSheet.flatten(getByTestId('Selection').props.style)).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );

    // Check Pressable styles
    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        minWidth: '80%',
        marginVertical: 10,
        paddingVertical: 8,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
        flexShrink: 0,
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-1').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
        paddingHorizontal: 16 * 1.5,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #1').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-2').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #2').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-3').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #3').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-4').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #4').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-5').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #5').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Selection.Item.Pressable-item-6').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
      })
    );
    expect(StyleSheet.flatten(getByText('Item #6').props.style)).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('does not call onChange if item is already selected', async () => {
    const { getByTestId } = await render(<Selection {...props} />);

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-1'));
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('does not call onChange if item is disabled', async () => {
    const { getByTestId } = await render(<Selection {...props} />);

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-3'));
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('does not call onChange when tab is disabled', async () => {
    const { getByTestId } = await render(<Selection disabled {...props} />);

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-3'));
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('calls onChange with pressed item value', async () => {
    const { getByTestId } = await render(<Selection {...props} />);

    await fireEvent.press(getByTestId('Selection.Item.Pressable-item-2'));
    expect(onChange).toHaveBeenCalledWith('item-2', expect.anything());
  });
});
