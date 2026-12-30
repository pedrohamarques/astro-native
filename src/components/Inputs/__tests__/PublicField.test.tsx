import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import SearchIcon from '../../../icons/SearchIcon';
import Field from '../Field';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

describe('Field', () => {
  it('gives the input its name, message and spacing', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId, getByText } = await render(
      <Field ref={ref} label="Card" helperText="Help" startIcon={SearchIcon} endIcon={SearchIcon}>
        {(props) => <TextInput testID="input" {...props} />}
      </Field>
    );
    const input = getByTestId('input');

    expect(input.props['aria-label']).toBe('Card');
    expect(input.props.accessibilityHint).toBe('Help');
    expect(input.props.editable).toBe(true);
    expect(style(input)).toMatchObject({ paddingStart: 48, paddingEnd: 48 });
    expect(getByText('Help')).toBeTruthy();
    expect(ref.current).not.toBeNull();
  });

  it('shows the error and disables the input', async () => {
    const { getByTestId, getByText, rerender } = await render(
      <Field label="Card" error="Wrong" touched testID="card">
        {(props) => <TextInput testID="input" {...props} />}
      </Field>
    );

    expect(getByText('Wrong')).toBeTruthy();
    expect(getByTestId('card')).toBeTruthy();

    await rerender(
      <Field label="Card" disabled>
        {(props) => <TextInput testID="input" {...props} />}
      </Field>
    );
    expect(getByTestId('input').props.editable).toBe(false);
    expect(getByTestId('input').props['aria-disabled']).toBe(true);
  });

  it('marks the focus on its border, and calls onPress for a press outside the input', async () => {
    const onPress = jest.fn();
    const { getByTestId } = await render(
      <Field label="Card" onPress={onPress}>
        {(props) => <TextInput testID="input" {...props} />}
      </Field>
    );
    const border = () => style(getByTestId('Field.Container', { includeHiddenElements: true })) as object;

    await fireEvent(getByTestId('input'), 'focus');
    expect(border()).toMatchObject({ borderColor: themes.light.border.focus });
    await fireEvent(getByTestId('input'), 'blur');
    expect(border()).not.toMatchObject({ borderColor: themes.light.border.focus });

    await fireEvent.press(getByTestId('Field.Container', { includeHiddenElements: true }));
    expect(onPress).toHaveBeenCalled();
  });
});
