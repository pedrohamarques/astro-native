import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import Slider from '../Slider';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const mockOnValueChange = jest.fn();

describe('Slider', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', async () => {
    const { getByTestId, getByText } = await render(
      <Slider onValueChange={mockOnValueChange} label="Deadline" minimumValue={1} maximumValue={10} />
    );

    expect(getByTestId('Slider').props.minimumTrackTintColor).toEqual(light.control.trackActive);
    expect(getByTestId('Slider').props.maximumTrackTintColor).toEqual(light.control.track);

    expect(StyleSheet.flatten(getByText('1 ').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
        fontFamily: 'Poppins-SemiBold',
      })
    );
    expect(StyleSheet.flatten(getByText('Deadline').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders correctly with unit as string', async () => {
    const { getByTestId, getByText } = await render(
      <Slider unit="days" onValueChange={mockOnValueChange} label="Deadline" minimumValue={1} maximumValue={10} />
    );

    expect(getByTestId('Slider').props.minimumTrackTintColor).toEqual(light.control.trackActive);
    expect(getByTestId('Slider').props.maximumTrackTintColor).toEqual(light.control.track);

    expect(StyleSheet.flatten(getByText('1 days').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
        fontFamily: 'Poppins-SemiBold',
      })
    );
    expect(StyleSheet.flatten(getByText('Deadline').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('renders correctly when fullFill is true', async () => {
    const { getByTestId, getByText } = await render(
      <Slider
        fullFill
        onValueChange={mockOnValueChange}
        label="Deadline"
        minimumValue={1}
        maximumValue={10}
        unit={{ singular: 'day', plural: 'days' }}
      />
    );

    expect(getByTestId('Slider').props.minimumTrackTintColor).toEqual(light.control.trackActive);
    expect(getByTestId('Slider').props.maximumTrackTintColor).toEqual(light.control.trackActive);

    expect(StyleSheet.flatten(getByText('1 day').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
        fontFamily: 'Poppins-SemiBold',
      })
    );
    expect(StyleSheet.flatten(getByText('Deadline').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.primary,
        fontFamily: 'Poppins-Regular',
      })
    );

    expect(StyleSheet.flatten(getByTestId('Slider.Container').props.style)).toEqual(
      expect.objectContaining({ flex: 1, flexDirection: 'column', justifyContent: 'center', width: '100%' })
    );

    expect(StyleSheet.flatten(getByTestId('Slider.LabelContainer').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 4,
      })
    );
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(
      <Slider
        disabled
        fullFill
        onValueChange={mockOnValueChange}
        label="Deadline"
        minimumValue={1}
        maximumValue={10}
        unit={{ singular: 'day', plural: 'days' }}
      />
    );

    expect(getByTestId('Slider').props.minimumTrackTintColor).toEqual(light.border.disabled);
    expect(getByTestId('Slider').props.maximumTrackTintColor).toEqual(light.border.disabled);
    expect(getByTestId('Slider').props.disabled).toBe(true);

    expect(StyleSheet.flatten(getByText('1 day').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.disabled,
        fontFamily: 'Poppins-SemiBold',
      })
    );
    expect(StyleSheet.flatten(getByText('Deadline').props.style)).toEqual(
      expect.objectContaining({
        color: light.text.disabled,
        fontFamily: 'Poppins-Regular',
      })
    );
  });

  it('changes value label on value change', async () => {
    const { queryByText, getByTestId, getByText } = await render(
      <Slider
        testID="Slider"
        fullFill
        onValueChange={mockOnValueChange}
        label="Deadline"
        minimumValue={1}
        maximumValue={10}
        unit={{ singular: 'day', plural: 'days' }}
      />
    );

    expect(getByText('1 day')).toBeTruthy();

    await fireEvent(getByTestId('Slider'), 'onChange', { nativeEvent: { value: 5 } });

    expect(queryByText('1 day')).toBeNull();
    expect(getByText('5 days')).toBeTruthy();
  });

  it('keeps the released value and reports only live changes to onValueChange', async () => {
    const { queryByText, getByTestId, getByText } = await render(
      <Slider
        testID="Slider"
        fullFill
        onValueChange={mockOnValueChange}
        label="Deadline"
        minimumValue={1}
        maximumValue={10}
        unit={{ singular: 'day', plural: 'days' }}
      />
    );

    expect(getByText('1 day')).toBeTruthy();

    await fireEvent(getByTestId('Slider'), 'onChange', { nativeEvent: { value: 6 } });
    await fireEvent(getByTestId('Slider'), 'onSlidingComplete', 6);

    expect(mockOnValueChange).toHaveBeenCalledTimes(1);

    expect(mockOnValueChange).toHaveBeenCalledWith(6);

    expect(queryByText('1 day')).toBeNull();
    expect(getByText('6 days')).toBeTruthy();
  });

  it('renders correctly without header', async () => {
    const { queryByText } = await render(
      <Slider
        unit={{ singular: 'day', plural: 'days' }}
        hideHeader
        onValueChange={mockOnValueChange}
        label="Deadline"
        minimumValue={1}
        maximumValue={10}
      />
    );

    expect(queryByText('1 day')).toBeNull();
    expect(queryByText('Deadline')).toBeNull();
  });

  it('renders correctly without label', async () => {
    const { getByText, queryByLabelText } = await render(
      <Slider
        unit={{ singular: 'day', plural: 'days' }}
        onValueChange={mockOnValueChange}
        minimumValue={1}
        maximumValue={10}
      />
    );

    expect(getByText('1 day')).toBeDefined();
    expect(queryByLabelText('tipo de valor')).toBeNull();
  });

  it('calls function mockHandleOnSlidingComplete when a slide/scroll is executed and prop onSlidingComplete is valid', async () => {
    const mockHandleOnSlidingComplete = jest.fn();
    const { getByTestId } = await render(
      <Slider
        testID="Slider"
        fullFill
        onValueChange={mockOnValueChange}
        onSlidingComplete={mockHandleOnSlidingComplete}
        label="Deadline"
        minimumValue={1}
        maximumValue={10}
        unit={{ singular: 'day', plural: 'days' }}
      />
    );
    await fireEvent(getByTestId('Slider'), 'onSlidingComplete', 9);

    expect(mockHandleOnSlidingComplete).toHaveBeenCalledTimes(1);
    expect(mockHandleOnSlidingComplete).toHaveBeenCalledWith(9);
  });

  it('colors the thumb from the theme where the default is not white', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    const { getByTestId } = await render(<Slider minimumValue={0} maximumValue={10} onValueChange={jest.fn()} />);

    expect(getByTestId('Slider').props.thumbTintColor).toEqual(light.control.trackActive);
    jest.restoreAllMocks();
  });
});
