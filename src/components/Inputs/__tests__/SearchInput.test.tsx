import React, { ComponentRef, createRef } from 'react';
import { TextInput } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import SearchInput from '../SearchInput';

describe('SearchInput', () => {
  it('has a search icon and no clear button while empty', async () => {
    const { getByTestId, queryByTestId } = await render(<SearchInput label="Search" />);

    expect(getByTestId('SearchInput.StartIcon', { includeHiddenElements: true })).toBeTruthy();
    expect(getByTestId('SearchInput.Input').props.role).toBe('searchbox');
    expect(queryByTestId('SearchInput.Clear')).toBeNull();
  });

  it('clears an uncontrolled input', async () => {
    const onChangeText = jest.fn();
    const onClear = jest.fn();
    const { getByTestId, queryByTestId } = await render(
      <SearchInput label="Search" onChangeText={onChangeText} onClear={onClear} />
    );

    await fireEvent.changeText(getByTestId('SearchInput.Input'), 'coffee');
    await fireEvent.press(getByTestId('SearchInput.Clear'));

    expect(onChangeText).toHaveBeenLastCalledWith('');
    expect(onClear).toHaveBeenCalled();
    expect(getByTestId('SearchInput.Input').props.value).toBe('');
    expect(queryByTestId('SearchInput.Clear')).toBeNull();
  });

  it('keeps the value of a controlled input', async () => {
    const { getByTestId } = await render(<SearchInput label="Search" value="tea" />);

    await fireEvent.press(getByTestId('SearchInput.Clear'));

    expect(getByTestId('SearchInput.Input').props.value).toBe('tea');
  });

  it('cannot be cleared when disabled, and forwards its ref', async () => {
    const ref = createRef<ComponentRef<typeof TextInput>>();
    const { queryByTestId } = await render(<SearchInput ref={ref} label="Search" value="tea" disabled />);

    expect(queryByTestId('SearchInput.Clear')).toBeNull();
    expect(ref.current?.focus).toEqual(expect.any(Function));
  });

  it('tracks focus', async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    const { getByTestId } = await render(<SearchInput label="Search" onFocus={onFocus} onBlur={onBlur} />);

    await fireEvent(getByTestId('SearchInput.Input'), 'focus');
    await fireEvent(getByTestId('SearchInput.Input'), 'blur');

    expect(onFocus).toHaveBeenCalled();
    expect(onBlur).toHaveBeenCalled();
  });
});
