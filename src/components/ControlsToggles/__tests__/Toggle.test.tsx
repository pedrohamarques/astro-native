import React from 'react';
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
    const { getByTestId } = await render(<Toggle onValueChange={onValueChange} />);
    const toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    const bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.control.track,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });

  it('renders correctly with value as true', async () => {
    const { getByTestId } = await render(<Toggle startEnabled onValueChange={onValueChange} />);
    const toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    const bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.control.trackActive,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });

  it('renders correctly with disabled as true', async () => {
    const { getByTestId } = await render(<Toggle disabled startEnabled onValueChange={onValueChange} />);
    const toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    const bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.background.disabled,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );

    await fireEvent.press(getByTestId('Toggle'));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('changes from off to on when pressed', async () => {
    const { getByTestId } = await render(<Toggle onValueChange={onValueChange} />);
    let toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    let bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.control.track,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );

    await fireEvent.press(getByTestId('Toggle'));
    expect(onValueChange).toHaveBeenCalledWith(true);
    await act(() => timeTravel(300));

    toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.control.trackActive,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });

  it('changes from on to off when pressed', async () => {
    const { getByTestId } = await render(<Toggle onValueChange={onValueChange} startEnabled />);
    let toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    let bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.control.trackActive,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 21 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );

    await fireEvent.press(getByTestId('Toggle'));
    expect(onValueChange).toHaveBeenCalledWith(false);
    await act(() => timeTravel(300));

    toggleStyle = Object.assign({}, ...getByTestId('Toggle').props.style);
    bulletStyle = getByTestId('Toggle.Bullet').props.style;

    expect(toggleStyle).toEqual(
      expect.objectContaining({
        width: 50,
        height: 30,
        borderRadius: 28,
        backgroundColor: light.control.track,
      })
    );

    expect(bulletStyle).toEqual(
      expect.objectContaining({
        transform: [{ translateX: 1 }],
        backgroundColor: palette.white,
        position: 'absolute',
        borderRadius: 28,
        height: 28,
        width: 28,
        top: 1,
      })
    );
  });
});
