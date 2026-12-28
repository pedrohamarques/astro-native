import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { StyleSheet, TextInput as RNTextInput } from 'react-native';

import MaskedInput from '../MaskedInput';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onChangeText = jest.fn();
const onFocus = jest.fn();
const onBlur = jest.fn();

const props = {
  onChangeText,
  label: 'Label',
  placeholder: 'DD/MM/AAAA',
  onFocus,
  onBlur,
};

describe('MaskedInput', () => {
  beforeEach(() => jest.clearAllMocks());

  it('renders correctly on blur state', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'blur');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(getByTestId('MaskedInput.Input').props.placeholderTextColor).toEqual(light.text.secondary);
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );
  });

  it('renders correctly on focus state', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(getByTestId('MaskedInput.Input').props.placeholderTextColor).toEqual(light.text.secondary);
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 16 })
    );
  });

  it('renders correctly when validated is true', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} validated />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.success.text })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 56 })
    );
  });

  it('renders correctly when error is truthy', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} error="error" touched />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.danger.text })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 16, fontSize: 16, paddingEnd: 56 })
    );
  });

  it('renders correctly on blur state when large is true', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} large />);

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 24 })
    );
  });

  it('renders correctly on focus state when large is true', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} large />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 24 })
    );
  });

  it('renders correctly when validated and large are true', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} validated large />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.success.text })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 56 })
    );
  });

  it('renders correctly when error is truthy and large is true', async () => {
    const { getByText, getByTestId } = await render(<MaskedInput {...props} error="error" large touched />);

    await fireEvent(getByTestId('MaskedInput.Input'), 'focus');

    expect(StyleSheet.flatten(getByTestId('MaskedInput').props.style)).toEqual(
      expect.objectContaining({ paddingBottom: 12 })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.danger.text })
    );

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(
      expect.objectContaining({ paddingStart: 24, fontSize: 24, paddingEnd: 56 })
    );

    expect(getByText('error')).toBeTruthy();
  });

  it('calls onChangeText when input text changes', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} />);

    await fireEvent.changeText(getByTestId('MaskedInput.Input'), 'any text');

    expect(props.onChangeText).toHaveBeenCalledWith('any text');
  });

  it('disables caret when blockCursor is true', async () => {
    const { getByTestId } = await render(<MaskedInput blockCursor {...props} touched={false} />);

    expect(getByTestId('MaskedInput.Input').props.caretHidden).toEqual(true);
    expect(StyleSheet.flatten(getByTestId('MaskedInput.Input').props.style)).toEqual(expect.objectContaining({}));
  });

  it('does not render error state when touched is false', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} touched={false} error="Error" />);

    expect(StyleSheet.flatten(getByTestId('MaskedInput.Container').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );
  });

  it('focus input when container is pressed', async () => {
    const { getByTestId } = await render(<MaskedInput blockCursor {...props} touched={false} />);
    const container = getByTestId('MaskedInput.Container');
    const spy = jest.spyOn(RNTextInput.prototype as unknown as { focus: () => void }, 'focus');

    await fireEvent.press(container);
    expect(spy).toHaveBeenCalled();
  });

  it('does not focus input when container is disabled and it is pressed', async () => {
    const { getByTestId } = await render(<MaskedInput {...props} disabled />);
    const button = getByTestId('MaskedInput.Container');

    await fireEvent.press(button);

    expect(button).toBeDisabled();
  });

  /* For now, it's not possible to test if the function is called, because of the fireEvent keeps calling it
      even when the property disabled is true bug:
      https://github.com/callstack/react-native-testing-library/issues/28#issuecomment-1158259762
  */
});
