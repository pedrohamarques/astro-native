import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import CheckboxGroup from '../CheckboxGroup';

const options = [
  { label: 'Email', value: 'email' },
  { label: 'Phone', value: 'phone' },
  { label: 'Post', value: 'post', disabled: true },
];

describe('CheckboxGroup', () => {
  it('names the group and checks the values of an uncontrolled group', async () => {
    const onValueChange = jest.fn();
    const { getByTestId } = await render(
      <CheckboxGroup
        accessibilityLabel="Contact"
        options={options}
        defaultValue={['phone']}
        onValueChange={onValueChange}
      />
    );

    expect(getByTestId('CheckboxGroup').props['aria-label']).toBe('Contact');
    expect(getByTestId('CheckboxGroup.phone').props.accessibilityState.checked).toBe(true);

    await fireEvent.press(getByTestId('CheckboxGroup.email'));
    expect(onValueChange).toHaveBeenLastCalledWith(['email', 'phone'], expect.anything());
    expect(getByTestId('CheckboxGroup.email').props.accessibilityState.checked).toBe(true);

    await fireEvent.press(getByTestId('CheckboxGroup.phone'));
    expect(onValueChange).toHaveBeenLastCalledWith(['email'], expect.anything());
  });

  it('keeps the value of a controlled group', async () => {
    const onValueChange = jest.fn();
    const { getByTestId } = await render(<CheckboxGroup options={options} value={[]} onValueChange={onValueChange} />);

    await fireEvent.press(getByTestId('CheckboxGroup.email'));

    expect(onValueChange).toHaveBeenCalledWith(['email'], expect.anything());
    expect(getByTestId('CheckboxGroup.email').props.accessibilityState.checked).toBe(false);
  });

  it('disables options and can show them in a line', async () => {
    const { getByTestId } = await render(<CheckboxGroup options={options} inline />);

    expect(getByTestId('CheckboxGroup.post').props.accessibilityState.disabled).toBe(true);
    expect(StyleSheet.flatten(getByTestId('CheckboxGroup').props.style).flexDirection).toBe('row');
  });
});
