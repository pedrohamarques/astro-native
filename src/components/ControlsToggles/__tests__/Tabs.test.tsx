import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import Tabs, { TabItem } from '../Tabs';
import { colors as palette } from '@pedrohalmeida/astro-tokens/native';

beforeEach(() => {
  jest.clearAllMocks();
});

const items: TabItem[] = [
  { label: 'Item #1', value: 'item-1', icon: 'Cake' },
  { label: 'Item #2', value: 'item-2', activeColor: palette.red500, activeTextColor: palette.neutral700 },
  { label: 'Item #3', value: 'item-3', disabled: true },
  { label: 'Item #4', value: 'item-4', activeColor: palette.pink500 },
  { label: 'Item #5', value: 'item-5', activeTextColor: palette.green500 },
  { label: 'Item #6', value: 'item-6' },
];

const onChange = jest.fn();

const props = {
  items,
  onChange,
  backgroundColor: palette.white,
  textColor: palette.neutral900,
  activeItemColor: palette.blue600,
  activeTextColor: palette.white,
  disabledColor: palette.neutral200,
};

describe('Tabs', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId, getByText } = await render(<Tabs {...props} />);

    // Check ScrolView styles
    expect(getByTestId('Tabs').props.style[0]).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );
    expect(getByTestId('Tabs').props.style[1]).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'transparent',
        backgroundColor: palette.white,
      })
    );

    // Check Pressable styles
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[0]).toEqual(
      expect.objectContaining({
        minWidth: 68,
        paddingVertical: 4,
        paddingBottom: 6,
        borderRadius: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
        flexShrink: 0,
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
        paddingHorizontal: 16 * 1.5,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        color: palette.white,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-2').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(getByText('Item #2').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-3').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #3').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-4').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(getByText('Item #4').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-5').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(getByText('Item #5').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-6').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.white,
      })
    );
    expect(getByText('Item #6').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral900,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders correctly when backgroundColor and activeItemColor are not passed', async () => {
    const { getByTestId, getByText } = await render(
      <Tabs
        items={props.items}
        onChange={props.onChange}
        textColor={props.textColor}
        activeTextColor={props.activeTextColor}
        disabledColor={props.disabledColor}
      />
    );

    // Check ScrolView styles
    expect(getByTestId('Tabs').props.style[0]).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );
    expect(getByTestId('Tabs').props.style[1]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'transparent',
      })
    );

    // Check Pressable styles
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[0]).toEqual(
      expect.objectContaining({
        minWidth: 68,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
        flexShrink: 0,
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        paddingHorizontal: 24,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        color: palette.white,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders icon aside when option has it', async () => {
    const { queryByTestId } = await render(<Tabs {...props} />);

    expect(queryByTestId('Tabs.Item.Icon-item-1')).not.toBeNull();
  });

  it('changes color of active items', async () => {
    const { getByTestId, getByText } = await render(<Tabs {...props} />);

    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        color: palette.white,
      })
    );

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-2'));
    expect(getByTestId('Tabs.Item.Pressable-item-2').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.red500,
      })
    );
    expect(getByText('Item #2').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral700,
      })
    );

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-3'));
    expect(getByTestId('Tabs.Item.Pressable-item-3').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #3').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
      })
    );

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-4'));
    expect(getByTestId('Tabs.Item.Pressable-item-4').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.pink500,
      })
    );
    expect(getByText('Item #4').props.style).toEqual(
      expect.objectContaining({
        color: palette.white,
      })
    );

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-5'));
    expect(getByTestId('Tabs.Item.Pressable-item-5').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
      })
    );
    expect(getByText('Item #5').props.style).toEqual(
      expect.objectContaining({
        color: palette.green500,
      })
    );

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-6'));
    expect(getByTestId('Tabs.Item.Pressable-item-6').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: palette.blue600,
      })
    );
    expect(getByText('Item #6').props.style).toEqual(
      expect.objectContaining({
        color: palette.white,
      })
    );
  });

  it('renders correctly in every size', async () => {
    const { getByTestId, getByText, rerender } = await render(<Tabs size="very-small" {...props} />);

    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        paddingHorizontal: 12 * 1.5,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        fontSize: 12,
      })
    );
    expect(getByTestId('Tabs.Item.Icon-item-1').props.style[1]).toEqual(
      expect.objectContaining({
        width: 12 * 1.5,
        height: 12 * 1.5,
      })
    );

    await rerender(<Tabs {...props} size="small" />);
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        paddingHorizontal: 14 * 1.5,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        fontSize: 14,
      })
    );
    expect(getByTestId('Tabs.Item.Icon-item-1').props.style[1]).toEqual(
      expect.objectContaining({
        width: 14 * 1.5,
        height: 14 * 1.5,
      })
    );

    await rerender(<Tabs {...props} size="medium" />);
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        paddingHorizontal: 16 * 1.5,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        fontSize: 16,
      })
    );
    expect(getByTestId('Tabs.Item.Icon-item-1').props.style[1]).toEqual(
      expect.objectContaining({
        width: 16 * 1.5,
        height: 16 * 1.5,
      })
    );

    await rerender(<Tabs {...props} size="large" />);
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        paddingHorizontal: 24 * 1.5,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        fontSize: 24,
      })
    );
    expect(getByTestId('Tabs.Item.Icon-item-1').props.style[1]).toEqual(
      expect.objectContaining({
        width: 24 * 1.5,
        height: 24 * 1.5,
      })
    );
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(<Tabs disabled {...props} />);

    // Check ScrolView styles
    expect(getByTestId('Tabs').props.style[0]).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );
    expect(getByTestId('Tabs').props.style[1]).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'transparent',
      })
    );

    // Check Pressable styles
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[0]).toEqual(
      expect.objectContaining({
        minWidth: 68,
        paddingVertical: 4,
        paddingBottom: 6,
        borderRadius: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
        flexShrink: 0,
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        paddingHorizontal: 16 * 1.5,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-2').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #2').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-3').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #3').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-4').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #4').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-5').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #5').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-6').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
      })
    );
    expect(getByText('Item #6').props.style).toEqual(
      expect.objectContaining({
        color: palette.neutral200,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders correctly when borderBottom is true', async () => {
    const { getByTestId, getByText } = await render(
      <Tabs {...props} disabledColor={palette.blue700} borderBottom={true} />
    );

    // Check ScrolView styles
    expect(getByTestId('Tabs').props.style[0]).toEqual(
      expect.objectContaining({
        width: '100%',
        flexGrow: 0,
        flexShrink: 0,
        padding: 4,
      })
    );
    expect(getByTestId('Tabs').props.style[1]).toEqual(
      expect.objectContaining({
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'transparent',
      })
    );

    // Check Pressable styles
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[0]).toEqual(
      expect.objectContaining({
        minWidth: 68,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
        flexShrink: 0,
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        paddingHorizontal: 24,
        borderBottomColor: palette.white,
      })
    );
    expect(getByTestId('Tabs.Item.Pressable-item-1').props.style[1]).toEqual(
      expect.objectContaining({
        borderRadius: 0,
        paddingBottom: 12,
        paddingVertical: 0,
        borderBottomWidth: 2,
      })
    );
    expect(getByText('Item #1').props.style).toEqual(
      expect.objectContaining({
        color: palette.white,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(getByTestId('Tabs.Item.Pressable-item-3').props.style[2]).toEqual(
      expect.objectContaining({
        backgroundColor: 'transparent',
        paddingHorizontal: 24,
        borderBottomColor: palette.blue700,
      })
    );
    expect(getByTestId('Tabs.Item.Pressable-item-3').props.style[1]).toEqual(
      expect.objectContaining({
        borderRadius: 0,
        paddingBottom: 12,
        paddingVertical: 0,
        borderBottomWidth: 2,
      })
    );
    expect(getByText('Item #3').props.style).toEqual(
      expect.objectContaining({
        color: palette.blue700,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('does not call onChange if item is already selected', async () => {
    const { getByTestId } = await render(<Tabs {...props} />);

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-1'));
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('does not call onChange if item is disabled', async () => {
    const { getByTestId } = await render(<Tabs {...props} />);

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-3'));
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('does not call onChange when tab is disabled', async () => {
    const { getByTestId } = await render(<Tabs disabled {...props} />);

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-3'));
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('calls onChange with pressed item value', async () => {
    const { getByTestId } = await render(<Tabs {...props} />);

    await fireEvent.press(getByTestId('Tabs.Item.Pressable-item-2'));
    expect(onChange).toHaveBeenCalledWith('item-2');
  });
});
