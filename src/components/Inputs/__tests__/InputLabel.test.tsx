import React from 'react';
import { render, act } from '@testing-library/react-native';
import { colors } from '@magnetis/astro-galaxy-tokens';

import { setupTimeTravel, timeTravel } from '../../../../timeTravel';
import InputLabel from '../InputLabel';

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
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: colors.uranus500,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#f6f7f8',
        left: 16,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -6,
        transform: [{ translateY: 6 }],
      })
    );
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: colors.moon300,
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
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: colors.mars500,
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
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: colors.earth400,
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
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.moon400,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.uranus500,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#f6f7f8',
        left: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.moon300,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.mars500,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.earth400,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 18 }],
      })
    );
    expect(getByText('Label').props.style[0]).toEqual(expect.objectContaining({ fontFamily: 'Lato-Bold' }));
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 24,
        color: colors.moon400,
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
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.moon400,
      })
    );

    await rerender(
      <InputLabel hasFocus isEmpty large={false} validated={false} hasError={false} disabled={false} {...props} />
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
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 12,
        color: colors.uranus500,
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
    expect(getByTestId('InputLabel').props.style).toEqual(
      expect.objectContaining({
        backgroundColor: '#ffffff',
        left: 24,
        overflow: 'hidden',
        paddingBottom: 4,
        paddingTop: 8,
        position: 'absolute',
        top: -8,
        transform: [{ translateY: 18 }],
      })
    );
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 24,
        color: colors.moon400,
      })
    );

    await rerender(
      <InputLabel hasFocus isEmpty large validated={false} hasError={false} disabled={false} {...props} />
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
        top: -8,
        transform: [{ translateY: 8 }],
      })
    );
    expect(getByText('Label').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        color: colors.uranus500,
      })
    );
  });
});
