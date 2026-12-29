import React, { useEffect } from 'react';
import { AccessibilityInfo, Platform, Pressable, StyleSheet, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Toast from '../Toast';
import { ToastProvider, useToast } from '../ToastProvider';
import type { ToastOptions } from '../toastContext';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

const wait = (time: number) => act(() => jest.advanceTimersByTime(time));

function Show({ name, ...options }: ToastOptions & { name: string }) {
  const toast = useToast();

  return (
    <Pressable onPress={() => toast.show(options)}>
      <Text>{name}</Text>
    </Pressable>
  );
}

describe('Toast', () => {
  it('shows a message in the colors of its intent', async () => {
    const { getByText, getByTestId, queryByRole } = await render(<Toast intent="success" message="Saved" />);

    expect(style(getByTestId('Toast'))).toMatchObject({ backgroundColor: themes.light.feedback.success.solid });
    expect(style(getByText('Saved'))).toMatchObject({ color: themes.light.feedback.success.onSolid });
    expect(queryByRole('button')).toBeNull();
  });
});

describe('ToastProvider', () => {
  it('shows a toast and removes it after its time', async () => {
    const { getByText, queryByText, getByTestId } = await render(
      <ToastProvider offset={40}>
        <Show name="save" message="Saved" />
      </ToastProvider>
    );

    expect(style(getByTestId('ToastViewport'))).toMatchObject({ bottom: 40, zIndex: 400 });
    expect(getByTestId('ToastViewport').props['aria-live']).toBe('polite');

    await fireEvent.press(getByText('save'));
    expect(getByText('Saved')).toBeTruthy();

    await wait(5000);
    expect(queryByText('Saved')).toBeNull();
  });

  it('keeps a toast while the user points at it or focuses it', async () => {
    const { getByText, queryByText, getByTestId } = await render(
      <ToastProvider>
        <Show name="save" message="Saved" />
      </ToastProvider>
    );
    await fireEvent.press(getByText('save'));
    const toast = getByTestId('Toast');

    await fireEvent(toast, 'pointerEnter');
    await wait(10000);
    await fireEvent(toast, 'pointerLeave');
    await fireEvent(toast, 'focus');
    await wait(10000);
    expect(getByText('Saved')).toBeTruthy();

    await fireEvent(toast, 'blur');
    await wait(5000);
    expect(queryByText('Saved')).toBeNull();
  });

  it('keeps a toast with an action until it is used', async () => {
    const onPress = jest.fn();
    const { getByText, queryByText, getByRole } = await render(
      <ToastProvider>
        <Show name="delete" message="Deleted" action={{ label: 'Undo', onPress }} />
      </ToastProvider>
    );
    await fireEvent.press(getByText('delete'));
    await wait(60000);

    await fireEvent.press(getByRole('button', { name: 'Undo' }), { nativeEvent: {} });

    expect(onPress).toHaveBeenCalledWith(expect.objectContaining({ nativeEvent: expect.anything() }));
    expect(queryByText('Deleted')).toBeNull();
  });

  it('closes a toast with its button, or from code', async () => {
    let api: ReturnType<typeof useToast>;
    function Capture() {
      const toast = useToast();
      useEffect(() => {
        api = toast;
      });
      return null;
    }
    const { queryByText, getByRole } = await render(
      <ToastProvider dismissLabel="Fechar">
        <Capture />
      </ToastProvider>
    );

    await act(() => {
      api.show({ message: 'First', duration: 0 });
    });
    await fireEvent.press(getByRole('button', { name: 'Fechar' }));
    expect(queryByText('First')).toBeNull();

    let id = '';
    await act(() => {
      id = api.show({ message: 'Second', duration: 0 });
    });
    await act(() => api.dismiss(id));
    expect(queryByText('Second')).toBeNull();
  });

  it('shows three toasts at once, and the others after them', async () => {
    const { getByText, queryByText, getAllByTestId } = await render(
      <ToastProvider>
        <Show name="add" message="Added" duration={0} />
        <Show name="save" message="Saved" />
      </ToastProvider>
    );
    await fireEvent.press(getByText('add'));
    await fireEvent.press(getByText('add'));
    await fireEvent.press(getByText('add'));
    await fireEvent.press(getByText('save'));

    expect(getAllByTestId('Toast')).toHaveLength(3);
    expect(queryByText('Saved')).toBeNull();

    await fireEvent.press(getAllByTestId('Toast.Dismiss')[0]);
    expect(getByText('Saved')).toBeTruthy();
  });

  it('announces toasts on iOS, which has no live regions', async () => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => {});
    const { getByText } = await render(
      <ToastProvider>
        <Show name="save" message="Saved" />
      </ToastProvider>
    );

    await fireEvent.press(getByText('save'));

    expect(announce).toHaveBeenCalledWith('Saved');
  });

  it('has to be around the components that show toasts', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(render(<Show name="save" message="Saved" />)).rejects.toThrow('ToastProvider');
  });
});
