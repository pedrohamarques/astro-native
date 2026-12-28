import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render, act } from '@testing-library/react-native';

import Toggle from '../Toggle';
import { setupTimeTravel, timeTravel } from '../../../../timeTravel';
import { themes, colors as palette } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

beforeEach(setupTimeTravel);
afterEach(() => {
  jest.clearAllMocks();
});

const onValueChange = jest.fn();

describe('Toggle', () => {
  it('renders correctly with default props', async () => {
    const { getByTestId } = await render(<Toggle accessibilityLabel="Toggle" onValueChange={onValueChange} />);
    const toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    const bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.control.track,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });

  it('renders correctly with value as true', async () => {
    const { getByTestId } = await render(
      <Toggle accessibilityLabel="Toggle" defaultValue onValueChange={onValueChange} />
    );
    const toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    const bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.control.trackActive,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });

  it('renders correctly with disabled as true', async () => {
    const { getByTestId } = await render(
      <Toggle accessibilityLabel="Toggle" disabled defaultValue onValueChange={onValueChange} />
    );
    const toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    const bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.text.disabled,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );

    await fireEvent.press(getByTestId('Toggle'));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('changes from off to on when pressed', async () => {
    const { getByTestId } = await render(<Toggle accessibilityLabel="Toggle" onValueChange={onValueChange} />);
    let toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    let bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.control.track,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );

    await fireEvent.press(getByTestId('Toggle'));
    expect(onValueChange).toHaveBeenLastCalledWith(true, expect.anything());
    await act(() => timeTravel(300));

    toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.control.trackActive,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });

  it('changes from on to off when pressed', async () => {
    const { getByTestId } = await render(
      <Toggle accessibilityLabel="Toggle" onValueChange={onValueChange} defaultValue />
    );
    let toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    let bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.control.trackActive,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );

    await fireEvent.press(getByTestId('Toggle'));
    expect(onValueChange).toHaveBeenLastCalledWith(false, expect.anything());
    await act(() => timeTravel(300));

    toggleStyle = StyleSheet.flatten(getByTestId('Toggle.Track').props.style);
    bulletStyle = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style);

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 512,
        backgroundColor: light.control.track,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 512,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });
});
