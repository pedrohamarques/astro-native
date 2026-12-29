import React from 'react';
import { Platform } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import Select from '../Select';
import SearchIcon from '../../../icons/SearchIcon';

const options = [
  { label: 'Brazil', value: 'br' },
  { label: 'Chile', value: 'cl', description: 'South America' },
  { label: 'Peru', value: 'pe', disabled: true },
  { label: 'Spain', value: 'es' },
];

afterEach(() => {
  Platform.OS = 'ios';
});

describe('Select', () => {
  it('shows the placeholder, then the label of the selected option', async () => {
    const { getByText, getByTestId, rerender } = await render(
      <Select label="Country" placeholder="Choose one" options={options} />
    );

    expect(getByText('Choose one')).toBeTruthy();
    expect(getByTestId('Select.Input').props.accessibilityValue.text).toBe('Choose one');

    await rerender(<Select label="Country" options={options} value="cl" />);
    expect(getByTestId('Select.Input').props.accessibilityValue.text).toBe('Chile');
  });

  it('keeps its height while empty', async () => {
    const { getByText } = await render(<Select label="Country" options={options} />);

    expect(getByText('\u00a0', { normalizer: (text) => text })).toBeTruthy();
  });

  it('opens the options, and chooses one', async () => {
    const onValueChange = jest.fn();
    const { getByTestId, queryByTestId } = await render(
      <Select label="Country" options={options} onValueChange={onValueChange} />
    );

    expect(queryByTestId('Select.Option.br')).toBeNull();
    await fireEvent.press(getByTestId('Select.Input'));
    await fireEvent.press(getByTestId('Select.Option.cl'));

    expect(onValueChange).toHaveBeenCalledWith('cl', expect.anything());
    expect(getByTestId('Select.Input').props.accessibilityValue.text).toBe('Chile');
    expect(getByTestId('Select.Input').props.accessibilityState.expanded).toBe(false);
  });

  it('marks the selected option, and does not report it again', async () => {
    const onValueChange = jest.fn();
    const { getByTestId } = await render(
      <Select label="Country" options={options} defaultValue="br" onValueChange={onValueChange} />
    );

    await fireEvent.press(getByTestId('Select.Container'));
    expect(getByTestId('Select.Option.br').props.accessibilityState.selected).toBe(true);
    expect(getByTestId('Select.Option.pe').props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(getByTestId('Select.Option.br'));

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('closes without choosing', async () => {
    const { getByTestId } = await render(<Select label="Country" options={options} startIcon={SearchIcon} />);

    await fireEvent.press(getByTestId('Select.Input'));
    await fireEvent.press(getByTestId('Select.Sheet.Close'));

    expect(getByTestId('Select.Input').props.accessibilityState.expanded).toBe(false);
  });

  it('does not open when disabled', async () => {
    const { getByTestId, queryByTestId } = await render(<Select label="Country" options={options} disabled />);

    await fireEvent.press(getByTestId('Select.Input'));
    await fireEvent.press(getByTestId('Select.Container'));

    expect(queryByTestId('Select.Option.br')).toBeNull();
  });

  it('shows its error and hints it', async () => {
    const { getByText, getByTestId } = await render(
      <Select label="Country" options={options} error="Choose a country" touched />
    );

    expect(getByText('Choose a country')).toBeTruthy();
    expect(getByTestId('Select.Input').props.accessibilityHint).toBe('Choose a country');
  });

  it('reports focus and blur, but not the blur of opening the options', async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    const { getByTestId } = await render(
      <Select label="Country" options={options} onFocus={onFocus} onBlur={onBlur} />
    );

    await fireEvent(getByTestId('Select.Input'), 'focus');
    await fireEvent(getByTestId('Select.Input'), 'blur');
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByTestId('Select.Input'));
    await fireEvent(getByTestId('Select.Input'), 'blur');
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('works with the keyboard on the web', async () => {
    Platform.OS = 'web';
    const onValueChange = jest.fn();
    const { getByTestId } = await render(<Select label="Country" options={options} onValueChange={onValueChange} />);
    const key = async (testID: string, name: string) => {
      await act(async () => getByTestId(testID).props.onKeyDown({ key: name, preventDefault: () => {} }));
    };

    await key('Select.Input', 'ArrowDown');
    expect(getByTestId('Select.Option.br').props.tabIndex).toBe(0);
    expect(getByTestId('Select.Option.cl').props.tabIndex).toBe(-1);

    // Moving the focus does not choose.
    await key('Select.Option.br', 'ArrowDown');
    await key('Select.Option.br', 'ArrowUp');
    expect(onValueChange).not.toHaveBeenCalled();

    await key('Select.Option.cl', ' ');
    expect(onValueChange).toHaveBeenCalledWith('cl', expect.anything());
    expect(getByTestId('Select.Input').props.accessibilityState.expanded).toBe(false);
  });
});
