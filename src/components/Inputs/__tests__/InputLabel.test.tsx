import React from 'react';
import { StyleSheet } from 'react-native';
import { render, act } from '@testing-library/react-native';

import { setupTimeTravel, timeTravel } from '../../../../timeTravel';
import InputLabel from '../InputLabel';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const props = {
  baseSize: 16,
  label: 'Label',
};

beforeEach(setupTimeTravel);
afterEach(() => {
  jest.clearAllMocks();
});

describe('InputLabel', () => {
  it('renders correctly when hasFocus is true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        hasFocus
        disabled={false}
        hasError={false}
        validated={false}
        isEmpty={false}
        large={false}
        {...props}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: light.action.foreground,
      })
    );
  });

  it('renders correctly when disabled is true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        disabled
        hasFocus={false}
        hasError={false}
        validated={false}
        isEmpty={false}
        large={false}
        {...props}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: light.text.disabled,
      })
    );
  });

  it('renders correctly when hasError is true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        hasError
        disabled={false}
        hasFocus={false}
        validated={false}
        isEmpty={false}
        large={false}
        {...props}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: light.feedback.danger.text,
      })
    );
  });

  it('renders correctly when validated is true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        validated
        hasError={false}
        disabled={false}
        hasFocus={false}
        isEmpty={false}
        large={false}
        {...props}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: light.feedback.success.text,
      })
    );
  });

  it('renders correctly when isEmpty is true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        isEmpty
        validated={false}
        hasError={false}
        disabled={false}
        hasFocus={false}
        large={false}
        {...props}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 16 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.text.secondary,
      })
    );
  });

  it('renders correctly when hasFocus and large are true ', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        {...props}
        large
        hasFocus
        disabled={false}
        hasError={false}
        validated={false}
        isEmpty={false}
        baseSize={24}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.action.foreground,
      })
    );
  });

  it('renders correctly when disabled and large are true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        {...props}
        large
        disabled
        hasFocus={false}
        hasError={false}
        validated={false}
        isEmpty={false}
        baseSize={24}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.disabled,
        start: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.text.disabled,
      })
    );
  });

  it('renders correctly when hasError and large are true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        {...props}
        large
        hasError
        disabled={false}
        hasFocus={false}
        validated={false}
        isEmpty={false}
        baseSize={24}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.feedback.danger.text,
      })
    );
  });

  it('renders correctly when validated and large are true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        {...props}
        large
        validated
        hasError={false}
        disabled={false}
        hasFocus={false}
        isEmpty={false}
        baseSize={24}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.feedback.success.text,
      })
    );
  });

  it('renders correctly when isEmpty and large are true', async () => {
    const { getByTestId, getByText } = await render(
      <InputLabel
        {...props}
        large
        isEmpty
        validated={false}
        hasError={false}
        disabled={false}
        hasFocus={false}
        baseSize={24}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 18 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({ fontFamily: 'Poppins-SemiBold' })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 24,
        color: light.text.secondary,
      })
    );
  });

  it('moves label up when hasFocus changes to true', async () => {
    const { getByTestId, getByText, rerender } = await render(
      <InputLabel
        {...props}
        isEmpty
        large={false}
        validated={false}
        hasError={false}
        disabled={false}
        hasFocus={false}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 16 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.text.secondary,
      })
    );

    await rerender(
      <InputLabel hasFocus isEmpty large={false} validated={false} hasError={false} disabled={false} {...props} />
    );

    await act(() => timeTravel(200));

    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: light.action.foreground,
      })
    );
  });

  it('moves label up when hasFocus changes to true and large is true', async () => {
    const { getByTestId, getByText, rerender } = await render(
      <InputLabel
        {...props}
        isEmpty
        large
        validated={false}
        hasError={false}
        disabled={false}
        hasFocus={false}
        baseSize={24}
      />
    );
    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 18 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 24,
        color: light.text.secondary,
      })
    );

    await rerender(
      <InputLabel hasFocus isEmpty large validated={false} hasError={false} disabled={false} {...props} />
    );

    await act(() => timeTravel(200));

    expect(StyleSheet.flatten(getByTestId('InputLabel').props.style)).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        start: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(StyleSheet.flatten(getByText('Label').props.style)).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: light.action.foreground,
      })
    );
  });
});
