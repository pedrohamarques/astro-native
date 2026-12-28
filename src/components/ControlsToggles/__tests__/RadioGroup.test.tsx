import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import RadioGroup from '../RadioGroup';

const onValueChange = jest.fn();
const options = [
  { label: 'Pizza', value: 'pizza' },
  { label: 'Hamburguer', value: 'hamburguer' },
  { label: 'Salad', value: 'salad', disabled: true },
];

afterEach(() => {
  jest.clearAllMocks();
});

describe('RadioGroup', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId } = await render(<RadioGroup options={options} onValueChange={onValueChange} />);

    expect(StyleSheet.flatten(getByTestId('RadioGroup').props.style)).toEqual(
      expect.objectContaining({ flexDirection: 'column' })
    );

    expect(getByTestId('RadioGroup.Pizza'));
    expect(getByTestId('RadioGroup.Hamburguer'));
    expect(getByTestId('RadioGroup.Salad'));

    expect(StyleSheet.flatten(getByTestId('RadioGroup.Wrapper.Pizza').props.style)).toEqual(
      expect.objectContaining({ marginVertical: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('RadioGroup.Wrapper.Hamburguer').props.style)).toEqual(
      expect.objectContaining({ marginVertical: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('RadioGroup.Wrapper.Salad').props.style)).toEqual(
      expect.objectContaining({ marginVertical: 12 })
    );
  });

  it('renders correctly with inline as true', async () => {
    const { getByTestId } = await render(<RadioGroup inline options={options} onValueChange={onValueChange} />);

    expect(StyleSheet.flatten(getByTestId('RadioGroup').props.style)).toEqual(
      expect.objectContaining({ flexDirection: 'row' })
    );

    expect(getByTestId('RadioGroup.Pizza'));
    expect(getByTestId('RadioGroup.Hamburguer'));
    expect(getByTestId('RadioGroup.Salad'));

    expect(StyleSheet.flatten(getByTestId('RadioGroup.Wrapper.Pizza').props.style)).toEqual(
      expect.objectContaining({ marginHorizontal: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('RadioGroup.Wrapper.Hamburguer').props.style)).toEqual(
      expect.objectContaining({ marginHorizontal: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('RadioGroup.Wrapper.Salad').props.style)).toEqual(
      expect.objectContaining({ marginHorizontal: 12 })
    );
  });

  it('calls onValueChange when a diferent option is selected', async () => {
    const { getByTestId } = await render(
      <RadioGroup defaultValue="pizza" options={options} onValueChange={onValueChange} />
    );

    await fireEvent.press(getByTestId('RadioGroup.Hamburguer'));
    expect(onValueChange).toHaveBeenCalledWith('hamburguer', expect.anything());
  });

  it('does nothing when a already selected option is pressed', async () => {
    const { getByTestId } = await render(
      <RadioGroup defaultValue="pizza" options={options} onValueChange={onValueChange} />
    );

    await fireEvent.press(getByTestId('RadioGroup.Pizza'));
    expect(onValueChange).toHaveBeenCalledTimes(0);
  });

  it('does nothing when a disabled option is pressed', async () => {
    const { getByTestId } = await render(
      <RadioGroup testID="RadioGroup" defaultValue="pizza" options={options} onValueChange={onValueChange} />
    );

    await fireEvent.press(getByTestId('RadioGroup.Salad'));
    expect(onValueChange).toHaveBeenCalledTimes(0);
  });
});
