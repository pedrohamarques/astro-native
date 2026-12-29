import React from 'react';
import { FlatList, Platform } from 'react-native';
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

  describe('with many options', () => {
    const many = Array.from({ length: 200 }, (_, index) => ({ label: `Option ${index}`, value: index }));

    afterEach(() => jest.restoreAllMocks());

    it('renders only some of them', async () => {
      const { getByTestId, queryByTestId } = await render(<Select label="Number" options={many} />);
      await fireEvent.press(getByTestId('Select.Input'));

      expect(getByTestId('Select.Option.0')).toBeTruthy();
      expect(queryByTestId('Select.Option.199')).toBeNull();
    });

    it('opens on the selected one, without rendering the options above', async () => {
      const { getByTestId, queryByTestId } = await render(<Select label="Number" options={many} defaultValue={150} />);
      await fireEvent.press(getByTestId('Select.Input'));

      expect(getByTestId('Select.List').props.initialScrollIndex).toBe(148);
      expect(getByTestId('Select.Option.150')).toBeTruthy();
      expect(queryByTestId('Select.Option.0')).toBeNull();

      await fireEvent.scroll(getByTestId('Select.List'), {
        nativeEvent: {
          contentOffset: { y: 7000 },
          contentSize: { height: 9600, width: 400 },
          layoutMeasurement: { height: 600, width: 400 },
        },
      });
      expect(getByTestId('Select.List').props.initialScrollIndex).toBeUndefined();
    });

    it('places the options by their height', async () => {
      const options = [
        { label: 'One', value: 1 },
        { label: 'Two', value: 2, description: 'Second' },
        { label: 'Three', value: 3 },
      ];
      const { getByTestId } = await render(<Select label="Number" options={options} />);
      await fireEvent.press(getByTestId('Select.Input'));
      const { getItemLayout } = getByTestId('Select.List').props;
      const [first, second, third] = [0, 1, 2].map((index) => getItemLayout(options, index));

      expect(second.length).toBeGreaterThan(first.length);
      expect(third.offset).toBe(first.length + second.length);
    });

    it('scrolls to an option that the arrow keys reach before it is rendered', async () => {
      Platform.OS = 'web';
      const scroll = jest.spyOn(FlatList.prototype, 'scrollToIndex').mockImplementation(() => {});
      const { getByTestId } = await render(<Select label="Number" options={many} />);
      await fireEvent.press(getByTestId('Select.Input'));

      await act(async () => getByTestId('Select.Option.0').props.onKeyDown({ key: 'ArrowUp', preventDefault() {} }));

      expect(scroll).toHaveBeenCalledWith({ index: 199, viewPosition: 0.5, animated: false });
      expect(getByTestId('Select.Option.0').props['aria-setsize']).toBe(200);
    });
  });
});
