import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { StyleSheet, TextInput as RNTextInput } from 'react-native';

import ControlInput from '../ControlInput';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onValueChange = jest.fn();
const onBlur = jest.fn();
const onFocus = jest.fn();

const props = {
  onValueChange,
  step: 10,
  defaultValue: 0,
  label: 'Value (R$)',
  onFocus,
  onBlur,
};

afterEach(() => {
  jest.clearAllMocks();
});

describe('ControlInput', () => {
  it('renders correctly with default props when blurred', async () => {
    const { getByTestId } = await render(<ControlInput {...props} />);

    await fireEvent(getByTestId('ControlInput.Input'), 'blur');

    expect(StyleSheet.flatten(getByTestId('ControlInput').props.style)).toEqual(
      expect.objectContaining({
        paddingBottom: 22,
      })
    );

    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderColor: light.border.strong,
        paddingEnd: 16,
      })
    );

    expect(StyleSheet.flatten(getByTestId('ControlInput.Input').props.style)).toEqual(
      expect.objectContaining({
        flex: 1,
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('ControlInput.Input').props.style)).toEqual(
      expect.objectContaining({
        paddingStart: 16,
        fontSize: 16,
      })
    );
    expect(getByTestId('ControlInput.Input').props.autoComplete).toEqual('off');
    expect(getByTestId('ControlInput.Input').props.keyboardType).toEqual('numeric');
    expect(getByTestId('ControlInput.Input').props.caretHidden).toBe(true);
  });

  it('renders correctly when focused', async () => {
    const { getByTestId } = await render(<ControlInput {...props} />);

    await fireEvent(getByTestId('ControlInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('ControlInput').props.style)).toEqual(
      expect.objectContaining({
        paddingBottom: 22,
      })
    );

    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderColor: light.border.focus,
        paddingEnd: 16,
      })
    );

    expect(StyleSheet.flatten(getByTestId('ControlInput.Input').props.style)).toEqual(
      expect.objectContaining({
        flex: 1,
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('ControlInput.Input').props.style)).toEqual(
      expect.objectContaining({
        paddingStart: 16,
        fontSize: 16,
      })
    );
    expect(getByTestId('ControlInput.Input').props.autoComplete).toEqual('off');
    expect(getByTestId('ControlInput.Input').props.keyboardType).toEqual('numeric');
    expect(getByTestId('ControlInput.Input').props.caretHidden).toBe(true);
  });

  it('renders correctly when large is true', async () => {
    const { getByTestId } = await render(<ControlInput {...props} large />);

    expect(StyleSheet.flatten(getByTestId('ControlInput').props.style)).toEqual(
      expect.objectContaining({
        paddingBottom: 22,
      })
    );

    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderColor: light.border.strong,
        paddingEnd: 24,
      })
    );

    expect(StyleSheet.flatten(getByTestId('ControlInput.Input').props.style)).toEqual(
      expect.objectContaining({
        flex: 1,
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('ControlInput.Input').props.style)).toEqual(
      expect.objectContaining({
        paddingStart: 24,
        fontSize: 24,
      })
    );
    expect(getByTestId('ControlInput.Input').props.autoComplete).toEqual('off');
    expect(getByTestId('ControlInput.Input').props.keyboardType).toEqual('numeric');
    expect(getByTestId('ControlInput.Input').props.caretHidden).toBe(true);
  });

  it('renders correctly when error is truthy and touched is true', async () => {
    const { getByTestId, getByText } = await render(<ControlInput {...props} touched error="Error" />);

    expect(getByText('Error')).toBeDefined();

    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderColor: light.feedback.danger.text,
        paddingEnd: 16,
      })
    );
  });

  it('renders correctly when validated is true', async () => {
    const { getByTestId } = await render(<ControlInput {...props} touched validated />);

    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderColor: light.feedback.success.text,
        paddingEnd: 16,
      })
    );
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId } = await render(<ControlInput {...props} disabled />);

    expect(StyleSheet.flatten(getByTestId('ControlInput.Container').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
        borderColor: light.border.disabled,
        paddingEnd: 16,
      })
    );

    expect(getByTestId('ControlInput.Input').props.editable).toBe(false);

    await fireEvent.press(getByTestId('ControlInput.Container'));
    expect(onFocus).not.toHaveBeenCalled();

    await fireEvent.press(getByTestId('ControlInput.Increment'));
    expect(getByTestId('ControlInput.Input').props.value).toEqual('');

    await fireEvent.press(getByTestId('ControlInput.Decrement'));
    expect(getByTestId('ControlInput.Input').props.value).toEqual('');
  });

  it('focus input when container is pressed', async () => {
    const { getByTestId } = await render(<ControlInput {...props} touched={false} />);
    const container = getByTestId('ControlInput.Container');
    const spy = jest.spyOn(RNTextInput.prototype as unknown as { focus: () => void }, 'focus');

    await fireEvent.press(container);
    expect(spy).toHaveBeenCalled();
  });

  it('calls onBlur when blurred', async () => {
    const { getByTestId } = await render(<ControlInput {...props} />);

    await fireEvent(getByTestId('ControlInput.Input'), 'blur');

    expect(onBlur).toHaveBeenCalled();
  });

  describe('when enableCents is false', () => {
    it('increases value when increment is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10');
    });

    it('increases value to maxValue when next step is bigger than maxValue and increment is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} defaultValue={10} maxValue={15} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('15');
    });

    it('changes value to maxValue when current value is bigger and increment is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} defaultValue={1000} maxValue={15} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('1.000');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('15');
    });

    it('changes value to minValue when next step is smaller than minValue and increment is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} defaultValue={0} maxValue={1000} minValue={100} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('100');
    });

    it('decreases value when decrement is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} defaultValue={10} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');
    });

    it('decreases value to minValue when next step is smaller than minValue and  decrement is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} defaultValue={10} minValue={5} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('5');
    });

    it('changes value to minValue when current value is smaller and decrement is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} defaultValue={0} minValue={15} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('15');
    });

    it('changes value to maxValue when next step is bigger than maxValue and decrement is pressed', async () => {
      const { getByTestId } = await render(
        <ControlInput {...props} defaultValue={2000} maxValue={1000} minValue={100} />
      );

      expect(getByTestId('ControlInput.Input').props.value).toEqual('2.000');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('1.000');
    });

    it('changes value when user types in', async () => {
      const { getByTestId } = await render(<ControlInput {...props} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');

      await fireEvent.changeText(getByTestId('ControlInput.Input'), '1234');

      expect(getByTestId('ControlInput.Input').props.value).toEqual('1.234');
    });

    it('changes value to 0 when user clears input', async () => {
      const { getByTestId } = await render(<ControlInput {...props} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');

      await fireEvent.changeText(getByTestId('ControlInput.Input'), '');

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0');
    });
  });

  describe('when enableCents is true', () => {
    it('increases value when increment is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10,00');
    });

    it('increases value to maxValue when next step is bigger than maxValue', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents defaultValue={10} maxValue={15} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10,00');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('15,00');
    });

    it('changes value to maxValue when current value is bigger and increment is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents defaultValue={1000} maxValue={15} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('1.000,00');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('15,00');
    });

    it('changes value to minValue when next step is smaller than minValue and increment is pressed', async () => {
      const { getByTestId } = await render(
        <ControlInput {...props} defaultValue={0} maxValue={1000} minValue={100} enableCents />
      );

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');

      await fireEvent.press(getByTestId('ControlInput.Increment'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('100,00');
    });

    it('decreases value when decrement is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents defaultValue={10} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10,00');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');
    });

    it('decreases value to minValue when next step is smaller than minValue', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents defaultValue={10} minValue={5} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('10,00');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('5,00');
    });

    it('changes value to minValue when current value is smaller and decrement is pressed', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents defaultValue={0} minValue={15} />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('15,00');
    });

    it('changes value to maxValue when next step is bigger than maxValue and decrement is pressed', async () => {
      const { getByTestId } = await render(
        <ControlInput {...props} defaultValue={2000} maxValue={1000} minValue={100} enableCents />
      );

      expect(getByTestId('ControlInput.Input').props.value).toEqual('2.000,00');

      await fireEvent.press(getByTestId('ControlInput.Decrement'));

      expect(getByTestId('ControlInput.Input').props.value).toEqual('1.000,00');
    });

    it('changes value when user types in', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');

      await fireEvent.changeText(getByTestId('ControlInput.Input'), '1234,00');

      expect(getByTestId('ControlInput.Input').props.value).toEqual('1.234,00');
    });

    it('changes value to 0 when user clears input', async () => {
      const { getByTestId } = await render(<ControlInput {...props} enableCents />);

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');

      await fireEvent.changeText(getByTestId('ControlInput.Input'), '');

      expect(getByTestId('ControlInput.Input').props.value).toEqual('0,00');
    });
  });
});
