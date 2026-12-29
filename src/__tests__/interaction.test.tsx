import React, { ComponentRef, createRef, Profiler } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput as RNTextInput } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import { IconButton } from '../components/Buttons';
import { ChipGroup, RadioGroup, Slider, Tabs } from '../components/ControlsToggles';
import { ToastProvider, useToast } from '../components/Feedback';
import { ControlInput, CurrencyInput, DateInput, SearchInput, TextAreaInput, TextInput } from '../components/Inputs';
import { Modal } from '../components/Overlays';
import TrashIcon from '../icons/TrashIcon';

const noop = () => {};
const flat = (node: { props: Record<string, unknown> }) =>
  StyleSheet.flatten(node.props.style as object) as Record<string, unknown>;
const labelOffset = (node: { props: Record<string, unknown> }) =>
  (flat(node) as unknown as { transform: { translateY: number }[] }).transform[0].translateY;

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('ControlInput', () => {
  it.each(['ControlInput.Increment', 'ControlInput.Decrement'])(
    'does not look focused after %s is pressed',
    async (button) => {
      const { getByTestId } = await render(<ControlInput label="Amount" step={1} defaultValue={5} />);

      await fireEvent.press(getByTestId(button));

      expect(flat(getByTestId('ControlInput.Container')).borderColor).toBe(themes.light.border.strong);
    }
  );

  it('drops the typed draft when the value changes', async () => {
    const { getByTestId, rerender } = await render(<ControlInput label="Amount" step={1} minValue={100} value={200} />);
    await fireEvent.changeText(getByTestId('ControlInput.Input'), '5');

    await rerender(<ControlInput label="Amount" step={1} minValue={100} value={900} />);
    expect(getByTestId('ControlInput.Input').props.value).toBe('900');

    await rerender(<ControlInput label="Amount" step={1} minValue={100} value={200} />);
    expect(getByTestId('ControlInput.Input').props.value).toBe('200');
  });

  it('disables each button at its limit, but not beyond it', async () => {
    const view = (value: number) => <ControlInput label="Amount" step={1} minValue={0} maxValue={10} value={value} />;
    const { getByTestId, rerender } = await render(view(0));
    const disabled = (name: string) => getByTestId(`ControlInput.${name}`).props.accessibilityState.disabled;

    expect([disabled('Decrement'), disabled('Increment')]).toEqual([true, false]);

    await rerender(view(10));
    expect([disabled('Decrement'), disabled('Increment')]).toEqual([false, true]);

    // An out of range value can still be brought back with either button.
    await rerender(view(20));
    expect([disabled('Decrement'), disabled('Increment')]).toEqual([false, false]);
  });
});

describe('disabled inputs', () => {
  it('show their value in the disabled color', async () => {
    const { getByTestId } = await render(
      <>
        <ControlInput label="Amount" step={1} defaultValue={1234} disabled />
        <CurrencyInput label="Price" placeholder="0" defaultValue={1234} disabled />
        <DateInput label="Date" defaultValue={new Date(2026, 0, 31)} disabled />
      </>
    );

    expect(getByTestId('ControlInput.Input').props.value).toBe('1.234');
    expect(getByTestId('CurrencyInput').props.value).toBe('1.234');
    expect(getByTestId('DateInput').props.value).toBe('31/01/2026');

    for (const testID of ['ControlInput.Input', 'CurrencyInput', 'DateInput']) {
      expect(flat(getByTestId(testID)).color).toBe(themes.light.text.disabled);
    }
  });
});

describe('Slider', () => {
  const unit = { singular: 'month', plural: 'months' };

  it.each([
    [0, '0 months'],
    [1, '1 month'],
    [2, '2 months'],
  ])('reads %s with the right unit', async (value, text) => {
    const { getByText } = await render(<Slider minimumValue={0} maximumValue={12} value={value} unit={unit} />);

    expect(getByText(text)).toBeTruthy();
  });

  it.each([
    [0.1, 0.2, 0.3],
    [0.1, 0.7, 0.8],
  ])('moves by %s from %s without long decimals', async (step, from, to) => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const onValueChange = jest.fn();
    const { getByTestId } = await render(
      <Slider minimumValue={0} maximumValue={1} step={step} defaultValue={from} onValueChange={onValueChange} />
    );

    await fireEvent(getByTestId('Slider'), 'keyDown', { key: 'ArrowRight', preventDefault: noop });

    expect(onValueChange).toHaveBeenCalledWith(to);
  });
});

describe('RadioGroup', () => {
  it('keeps options apart when their labels differ only in spaces', async () => {
    const error = jest.spyOn(console, 'error').mockImplementation(noop);

    await render(
      <RadioGroup
        options={[
          { label: 'a b', value: 1 },
          { label: 'ab', value: 2 },
        ]}
      />
    );

    expect(error).not.toHaveBeenCalled();
  });
});

describe('small buttons', () => {
  it('do not re-render when the layout stays the same', async () => {
    const onRender = jest.fn();
    const { getByTestId } = await render(
      <Profiler id="button" onRender={onRender}>
        <IconButton testID="button" icon={TrashIcon} accessibilityLabel="Delete" onPress={noop} />
      </Profiler>
    );
    const layout = () =>
      fireEvent(getByTestId('button'), 'layout', { nativeEvent: { layout: { width: 20, height: 20 } } });

    await layout();
    onRender.mockClear();
    await layout();
    await layout();

    expect(onRender).not.toHaveBeenCalled();
  });
});

describe('toast timers', () => {
  function Show() {
    const toast = useToast();

    return (
      <Pressable onPress={() => toast.show({ message: 'Saved' })}>
        <Text>save</Text>
      </Pressable>
    );
  }

  const wait = (time: number) => act(() => jest.advanceTimersByTime(time));

  it('resume where they paused', async () => {
    jest.useFakeTimers();
    const { getByText, queryByText, getByTestId } = await render(
      <ToastProvider>
        <Show />
      </ToastProvider>
    );
    await fireEvent.press(getByText('save'));
    await wait(3000);
    await fireEvent(getByTestId('Toast'), 'pointerEnter');
    await wait(10000);
    await fireEvent(getByTestId('Toast'), 'pointerLeave');

    await wait(1999);
    expect(queryByText('Saved')).toBeTruthy();
    await wait(1);
    expect(queryByText('Saved')).toBeNull();
  });

  it('keep running when an overlay opens', async () => {
    jest.useFakeTimers();
    const view = (visible: boolean) => (
      <ToastProvider>
        <Show />
        <Modal visible={visible} title="Title" onClose={noop}>
          <Text>content</Text>
        </Modal>
      </ToastProvider>
    );
    const { getByText, queryByText, rerender } = await render(view(false));
    await fireEvent.press(getByText('save'));
    await wait(3000);

    await rerender(view(true));
    await wait(2000);

    expect(queryByText('Saved')).toBeNull();
  });
});

describe('scrolling to the selection', () => {
  const items = ['a', 'b', 'c', 'd'].map((value) => ({ value, label: value }));
  const layout = (x: number, width: number) => ({ nativeEvent: { layout: { x, y: 0, width, height: 40 } } });

  it.each([
    ['Tabs', Tabs, 'Tabs', 'Tabs.Item.Pressable-'],
    ['ChipGroup', ChipGroup, 'ChipGroup', 'ChipGroup.Item-'],
  ])('%s brings a selected item into view', async (_, Group, testID, itemID) => {
    const scrollTo = jest
      .spyOn(ScrollView.prototype as unknown as { scrollTo: (options: object) => void }, 'scrollTo')
      .mockImplementation(noop);
    scrollTo.mockClear();
    const { getByTestId, rerender } = await render(<Group items={items} value="a" />);

    await fireEvent(getByTestId(testID), 'layout', layout(0, 200));
    for (const [index, item] of items.entries()) {
      await fireEvent(getByTestId(`${itemID}${item.value}`), 'layout', layout(index * 100, 100));
    }
    expect(scrollTo).not.toHaveBeenCalled();

    await rerender(<Group items={items} value="d" />);
    expect(scrollTo).toHaveBeenLastCalledWith({ x: 200, animated: false });

    await fireEvent.scroll(getByTestId(testID), { nativeEvent: { contentOffset: { x: 200, y: 0 } } });
    await rerender(<Group items={items} value="a" />);
    expect(scrollTo).toHaveBeenLastCalledWith({ x: 0, animated: false });
  });
});

describe('arrow keys', () => {
  const items = ['a', 'b', 'c'].map((value) => ({ value, label: value }));

  async function press(key: string, direction = 'ltr') {
    jest.replaceProperty(Platform, 'OS', 'web');
    const scope = global as unknown as { getComputedStyle?: unknown };
    const original = scope.getComputedStyle;
    scope.getComputedStyle = () => ({ direction });
    const onValueChange = jest.fn();
    const { getByTestId } = await render(<Tabs items={items} defaultValue="b" onValueChange={onValueChange} />);

    await fireEvent(getByTestId('Tabs.Item.Pressable-b'), 'keyDown', { key, target: {}, preventDefault: noop });
    scope.getComputedStyle = original;

    return onValueChange.mock.calls[0]?.[0];
  }

  it.each([
    ['ArrowRight', 'ltr', 'c'],
    ['ArrowRight', 'rtl', 'a'],
    ['ArrowLeft', 'rtl', 'c'],
    ['ArrowDown', 'rtl', 'c'],
    ['Home', 'ltr', 'a'],
    ['End', 'ltr', 'c'],
  ])('%s in %s selects %s', async (key, direction, value) => {
    expect(await press(key, direction)).toBe(value);
  });
});

describe('input labels', () => {
  const wait = () => act(async () => jest.advanceTimersByTime(500));

  it('moves when the size of a field changes', async () => {
    jest.useFakeTimers();
    const view = (size: 'medium' | 'large') => <CurrencyInput label="Price" placeholder="0" size={size} />;
    const { getByTestId, rerender } = await render(view('medium'));

    await rerender(view('large'));
    await wait();

    expect(labelOffset(getByTestId('InputLabel'))).toBe(8);
  });

  it.each([
    ['TextInput', TextInput, 'TextInput.Input'],
    ['TextAreaInput', TextAreaInput, 'TextAreaInput.Input'],
    ['SearchInput', SearchInput, 'SearchInput.Input'],
  ])('%s drops the label after ref.clear()', async (_, Input, testID) => {
    jest.useFakeTimers();
    const ref = createRef<ComponentRef<typeof RNTextInput>>();
    const { getByTestId } = await render(<Input ref={ref} label="Name" />);
    await fireEvent.changeText(getByTestId(testID), 'Ada');
    await wait();

    await act(async () => ref.current!.clear());
    await wait();

    expect(labelOffset(getByTestId('InputLabel'))).toBe(16);
  });
});
