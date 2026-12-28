import React from 'react';
import { fireEvent, render, act } from '@testing-library/react-native';

import TextInput from '../TextInput';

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

describe('TextInput', () => {
  it('renders correctly on blur state', async () => {
    const { getByTestId } = await render(<TextInput {...props} />);

    await fireEvent(getByTestId('TextInput.Input'), 'blur');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));

    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 16 })
    );

    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 16,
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
    const { getByTestId } = await render(<TextInput {...props} value="some value" />);

    await fireEvent(getByTestId('TextInput.Input'), 'blur');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));

    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 16 })
    );
    expect(getByTestId('TextInput.Input').props.value).toEqual('some value');

    await act(() => timeTravel(200));
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 16,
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
    const { getByTestId, rerender } = await render(<TextInput {...props} value="" />);

    await fireEvent(getByTestId('TextInput.Input'), 'blur');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));

    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 16 })
    );
    expect(getByTestId('TextInput.Input').props.value).toEqual('');

    await act(() => timeTravel(200));
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 16 }],
      })
    );

    await rerender(<TextInput {...props} value="some value" />);
    expect(getByTestId('TextInput.Input').props.value).toEqual('some value');
    await act(() => timeTravel(200));
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 16,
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
    const { getByTestId } = await render(<TextInput {...props} />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 16 })
    );

    await act(() => timeTravel(200));
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 16,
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
    const { getByTestId } = await render(<TextInput {...props} value="some value" />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 16 })
    );

    expect(getByTestId('TextInput.Input').props.value).toEqual('some value');

    await act(() => timeTravel(200));
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 16,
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
    const { getByTestId } = await render(<TextInput {...props} validated />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.success.text })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 56 })
    );
  });

  it('renders correctly when error is truthy', async () => {
    const { getByTestId } = await render(<TextInput {...props} error="error" touched />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.danger.text })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 16, fontSize: 16, paddingRight: 56 })
    );
  });

  it('renders correctly on blur state when large is true', async () => {
    const { getByTestId } = await render(<TextInput {...props} large />);

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 24, fontSize: 24, paddingRight: 24 })
    );
  });

  it('renders correctly on focus state when large is true', async () => {
    const { getByTestId } = await render(<TextInput {...props} large />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.focus })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 24, fontSize: 24, paddingRight: 24 })
    );
  });

  it('renders correctly when validated and large are true', async () => {
    const { getByTestId } = await render(<TextInput {...props} validated large />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.success.text })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 24, fontSize: 24, paddingRight: 56 })
    );
  });

  it('renders correctly when error is truthy and large is true', async () => {
    const { getByTestId } = await render(<TextInput {...props} error="error" large touched />);

    await fireEvent(getByTestId('TextInput.Input'), 'focus');

    expect(getByTestId('TextInput').props.style).toEqual(expect.objectContaining({ paddingBottom: 12 }));
    expect(getByTestId('TextInput.Container').props.style[0]).toEqual(
      expect.objectContaining({
        borderWidth: 1,
        borderRadius: 8,
      })
    );
    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.feedback.danger.text })
    );

    expect(getByTestId('TextInput.Input').props.style[0]).toEqual(
      expect.objectContaining({
        fontFamily: 'Poppins-Regular',
        paddingBottom: 8,
        paddingTop: 28,
      })
    );
    expect(getByTestId('TextInput.Input').props.style[1]).toEqual(
      expect.objectContaining({ paddingLeft: 24, fontSize: 24, paddingRight: 56 })
    );
  });

  it('calls onChangeText when input text changes', async () => {
    const { getByTestId } = await render(<TextInput {...props} />);

    await fireEvent.changeText(getByTestId('TextInput.Input'), 'any text');

    expect(props.onChangeText).toHaveBeenCalledWith('any text');
  });

  it('hides value when password is set to true and renders eye toggle', async () => {
    const { getByTestId, queryByTestId, rerender } = await render(<TextInput {...props} />);

    expect(queryByTestId('InputEyeToggle.EyeOpen')).toBeNull();

    await rerender(<TextInput {...props} password />);

    expect(queryByTestId('InputEyeToggle.EyeClosed')).not.toBeNull();
    expect(getByTestId('TextInput.Input').props.secureTextEntry).toBe(false);

    await fireEvent.press(getByTestId('InputEyeToggle.EyeClosed'));

    expect(queryByTestId('InputEyeToggle.EyeOpen')).not.toBeNull();
    expect(getByTestId('TextInput.Input').props.secureTextEntry).toBe(true);
  });

  it('does not render error state when touched is false', async () => {
    const { getByTestId } = await render(<TextInput {...props} touched={false} error="Error" />);

    expect(getByTestId('TextInput.Container').props.style[1]).toEqual(
      expect.objectContaining({ backgroundColor: light.background.default, borderColor: light.border.strong })
    );
  });
});
