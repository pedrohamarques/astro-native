import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import ControlInput from '../ControlInput';
import CurrencyInput from '../CurrencyInput';
import MaskedInput from '../MaskedInput';
import TextAreaInput from '../TextAreaInput';
import TextInput from '../TextInput';
import SearchIcon from '../../../icons/SearchIcon';

const inputs = [
  ['TextInput', 'TextInput', (props: object) => <TextInput label="Label" testID="input" {...props} />],
  ['TextAreaInput', 'TextAreaInput', (props: object) => <TextAreaInput label="Label" testID="input" {...props} />],
  [
    'MaskedInput',
    'MaskedInput',
    (props: object) => <MaskedInput label="Label" placeholder="" testID="input" {...props} />,
  ],
  [
    'CurrencyInput',
    'MaskedInput',
    (props: object) => <CurrencyInput label="Label" placeholder="" testID="input" {...props} />,
  ],
  [
    'ControlInput',
    'ControlInput',
    (props: object) => <ControlInput label="Label" step={1} testID="input" {...props} />,
  ],
] as const;

afterEach(() => {
  Platform.OS = 'ios';
});

describe.each(inputs)('%s in a field', (_component, name, element) => {
  it('shows its helper text and hints it', async () => {
    const { getByText, getByTestId } = await render(element({ helperText: 'Help' }));

    expect(getByText('Help')).toBeTruthy();
    expect(getByTestId('input').props.accessibilityHint).toBe('Help');
  });

  it('shows the error in place of the helper text', async () => {
    const { getByText, queryByText, getByTestId } = await render(
      element({ helperText: 'Help', error: 'Wrong', touched: true })
    );

    expect(getByText('Wrong')).toBeTruthy();
    expect(queryByText('Help')).toBeNull();
    expect(getByTestId('input').props.accessibilityHint).toBe('Wrong');
  });

  it('describes the input with the message on the web', async () => {
    Platform.OS = 'web';
    const { getByText, getByTestId } = await render(element({ error: 'Wrong', touched: true }));

    expect(getByTestId('input').props['aria-describedby']).toBe(getByText('Wrong').props.nativeID);
    expect(getByTestId('input').props['aria-invalid']).toBe(true);
  });

  it('makes room for a start icon', async () => {
    const { getByTestId } = await render(element({ startIcon: SearchIcon }));

    expect(getByTestId(`${name}.StartIcon`, { includeHiddenElements: true })).toBeTruthy();
    expect(StyleSheet.flatten(getByTestId('input').props.style).paddingStart).toBe(48);
    expect(StyleSheet.flatten(getByTestId('InputLabel', { includeHiddenElements: true }).props.style).start).toBe(48);
  });
});

describe('end icon', () => {
  const endOf = (node: { props: Record<string, unknown> }) =>
    StyleSheet.flatten(node.props.style as object) as { end: number };

  it('sits at the end of the field', async () => {
    const { getByTestId } = await render(<TextInput label="Label" testID="input" endIcon={SearchIcon} />);

    expect(endOf(getByTestId('TextInput.EndIcon', { includeHiddenElements: true })).end).toBe(16);
    expect(StyleSheet.flatten(getByTestId('input').props.style).paddingEnd).toBe(48);
  });

  it.each([
    ['a status icon', { validated: true }],
    ['the password button', { password: true }],
  ])('leaves room for %s', async (_case, props) => {
    const { getByTestId } = await render(<TextInput label="Label" testID="input" endIcon={SearchIcon} {...props} />);

    expect(endOf(getByTestId('TextInput.EndIcon', { includeHiddenElements: true })).end).toBe(56);
    expect(StyleSheet.flatten(getByTestId('input').props.style).paddingEnd).toBe(88);
  });
});
