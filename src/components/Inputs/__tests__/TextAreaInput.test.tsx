import React from 'react';
import { fireEvent, render, act } from '@testing-library/react-native';
import { StyleSheet, TextInput as RNTextInput } from 'react-native';

import TextAreaInput from '../TextAreaInput';

import { setupTimeTravel, timeTravel } from '../../../../timeTravel';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onChangeText = jest.fn();
const onFocus = jest.fn();
const onBlur = jest.fn();

const props = {
  onChangeText,
  label: 'Label',
  onFocus,
  onBlur,
};
beforeEach(setupTimeTravel);
afterEach(() => {
  jest.clearAllMocks();
});

describe('TextAreaInput', () => {
  it('renders correctly on blur state', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'blur');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );

    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 16 }],
      })
    );
  });

  it('renders correctly on blur state and has value', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} value="some value" />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'blur');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );
    expect(getByTestId('TextAreaInput.Input').props.value).toEqual('some value');

    await act(() => timeTravel(200));
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
  });

  it('renders correctly on blur state and the value changes', async () => {
    const { getByTestId, rerender } = await render(<TextAreaInput {...props} value="" />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'blur');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );
    expect(getByTestId('TextAreaInput.Input').props.value).toEqual('');

    await act(() => timeTravel(200));
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 16 }],
      })
    );

    await rerender(<TextAreaInput {...props} value="some value" />);
    expect(getByTestId('TextAreaInput.Input').props.value).toEqual('some value');
    await act(() => timeTravel(200));
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
  });

  it('renders correctly on focus state', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );

    await act(() => timeTravel(200));
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
  });

  it('renders correctly on focus state when has value', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} value="some value" />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );

    expect(getByTestId('TextAreaInput.Input').props.value).toEqual('some value');

    await act(() => timeTravel(200));
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
  });

  it('renders correctly when validated is true', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} validated />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.success.text })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 56 })
    );
  });

  it('renders correctly when error is truthy', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} error="error" touched />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.danger.text })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 56 })
    );
  });

  it('renders correctly on blur state when large is true', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} large />);

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 24 })
    );
  });

  it('renders correctly on focus state when large is true', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} large />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 24 })
    );
  });

  it('renders correctly when validated and large are true', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} validated large />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.success.text })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 56 })
    );
  });

  it('renders correctly when error is truthy and large is true', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} error="error" large touched />);

    await fireEvent(getByTestId('TextAreaInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('TextAreaInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.danger.text })
    );

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 56 })
    );
  });

  it('calls onChangeText when input text changes', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} />);

    await fireEvent.changeText(getByTestId('TextAreaInput.Input'), 'any text');

    expect(props.onChangeText).toHaveBeenCalledWith('any text');
  });

  it('does not render error state when touched is false', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} touched={false} error="Error" />);

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );
  });

  it('does have a fixed height if text area is not elastic', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} elastic={false} />);

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ height: 160 })
    );
  });

  it('does have a initial size if text area is not elastic', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} elastic={true} />);

    expect(StyleSheet.flatten(getByTestId('TextAreaInput.Input').props.style)).toEqual(
      expect.objectContaining({ height: undefined })
    );
  });

  it('focus input when container is pressed', async () => {
    const { getByTestId } = await render(<TextAreaInput {...props} touched={false} />);
    const container = getByTestId('TextAreaInput.Container');
    const spy = jest.spyOn(RNTextInput.prototype as unknown as { focus: () => void }, 'focus');

    await fireEvent.press(container);
    expect(spy).toHaveBeenCalled();
  });
});
