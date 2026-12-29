import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import DateInput from '../DateInput';

const day = new Date(2026, 11, 29);

describe('DateInput', () => {
  it('masks what is typed and reports the date once it is complete', async () => {
    const onValueChange = jest.fn();
    const { getByTestId } = await render(<DateInput label="Date" onValueChange={onValueChange} />);
    const input = getByTestId('DateInput');

    expect(input.props.placeholder).toBe('DD/MM/YYYY');
    expect(input.props.inputMode).toBe('numeric');
    await fireEvent.changeText(input, '2912');
    expect(input.props.value).toBe('29/12');
    expect(onValueChange).not.toHaveBeenCalled();

    await fireEvent.changeText(input, '29/122026');
    expect(input.props.value).toBe('29/12/2026');
    expect(onValueChange).toHaveBeenCalledWith(day, '29/12/2026');

    await fireEvent.changeText(input, '29/12/202');
    expect(input.props.value).toBe('29/12/202');
    expect(onValueChange).toHaveBeenLastCalledWith(null, '29/12/202');
  });

  it('shows a day that does not exist as an error at once', async () => {
    const { getByText, getByTestId } = await render(<DateInput label="Date" />);

    await fireEvent.changeText(getByTestId('DateInput'), '31022026');

    expect(getByText('Enter a valid date')).toBeTruthy();
  });

  it('shows an unfinished date as an error only after it is left', async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    const { getByText, queryByText, getByTestId } = await render(
      <DateInput label="Date" invalidDateMessage="Wrong" onFocus={onFocus} onBlur={onBlur} />
    );
    const input = getByTestId('DateInput');

    await fireEvent(input, 'focus');
    await fireEvent.changeText(input, '29');
    expect(queryByText('Wrong')).toBeNull();

    await fireEvent(input, 'blur');
    expect(getByText('Wrong')).toBeTruthy();
    await fireEvent(input, 'focus');
    expect(queryByText('Wrong')).toBeNull();
    expect(onFocus).toHaveBeenCalledTimes(2);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['before minDate', '28122026'],
    ['after maxDate', '31122026'],
  ])('rejects a day %s', async (_case, typed) => {
    const onValueChange = jest.fn();
    const { getByText, getByTestId } = await render(
      <DateInput label="Date" minDate={day} maxDate={new Date(2026, 11, 30, 12)} onValueChange={onValueChange} />
    );

    await fireEvent.changeText(getByTestId('DateInput'), typed);

    expect(getByText('Enter a valid date')).toBeTruthy();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('follows the value of a controlled input', async () => {
    const { getByTestId, rerender } = await render(<DateInput label="Date" value={day} format="YYYY-MM-DD" />);
    expect(getByTestId('DateInput').props.value).toBe('2026-12-29');

    await rerender(<DateInput label="Date" value={new Date(2027, 0, 2)} format="YYYY-MM-DD" />);
    expect(getByTestId('DateInput').props.value).toBe('2027-01-02');

    await rerender(<DateInput label="Date" value={null} format="YYYY-MM-DD" />);
    expect(getByTestId('DateInput').props.value).toBe('');
  });

  it('shows the given error, and keeps the date when disabled', async () => {
    const { getByText, getByTestId, rerender } = await render(
      <DateInput label="Date" defaultValue={day} error="Required" touched />
    );
    expect(getByText('Required')).toBeTruthy();

    await rerender(<DateInput label="Date" defaultValue={day} disabled />);
    expect(getByTestId('DateInput').props.value).toBe('29/12/2026');
  });
});
