import React, { ComponentRef, createRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import IconButton from '../../Buttons/IconButton';
import CloseIcon from '../../../icons/CloseIcon';
import Tooltip from '../Tooltip';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

// The test renderer has no screen to measure the trigger on.
const measure = (callback: (x: number, y: number, width: number, height: number) => void) => callback(100, 200, 40, 40);

beforeEach(() => {
  jest.useFakeTimers();
  (View.prototype as unknown as { measureInWindow: typeof measure }).measureInWindow = measure;
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

const layout = (node: Parameters<typeof fireEvent>[0]) =>
  fireEvent(node, 'layout', { nativeEvent: { layout: { width: 80, height: 24 } } });

const trigger = <IconButton icon={CloseIcon} accessibilityLabel="Archive" />;

describe('Tooltip', () => {
  it('shows after a long press on a touch screen, and closes on the next touch', async () => {
    const onLongPress = jest.fn();
    const { getByRole, getByTestId, queryByTestId } = await render(
      <Tooltip label="Move to archive">
        <IconButton icon={CloseIcon} accessibilityLabel="Archive" onLongPress={onLongPress} />
      </Tooltip>
    );
    const button = getByRole('button', { name: 'Archive' });

    expect(button.props.accessibilityHint).toBe('Move to archive');
    expect(queryByTestId('Tooltip.Bubble')).toBeNull();

    await fireEvent(button, 'longPress', { nativeEvent: {} });
    expect(onLongPress).toHaveBeenCalled();
    expect(style(getByTestId('Tooltip.Bubble'))).toMatchObject({ opacity: 0, pointerEvents: 'none' });

    await layout(getByTestId('Tooltip.Bubble'));
    expect(style(getByTestId('Tooltip.Bubble'))).toMatchObject({ left: 80, top: 168 });

    await fireEvent.press(getByTestId('Tooltip.Bubble.Backdrop'));
    expect(queryByTestId('Tooltip.Bubble')).toBeNull();
  });

  it('keeps the hint of the trigger', async () => {
    const { getByRole } = await render(
      <Tooltip label="Move to archive">
        <IconButton icon={CloseIcon} accessibilityLabel="Archive" accessibilityHint="Own hint" />
      </Tooltip>
    );

    expect(getByRole('button').props.accessibilityHint).toBe('Own hint');
  });

  it('forwards ref to the element around the trigger', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const callback = jest.fn();
    await render(
      <>
        <Tooltip ref={ref} label="One" style={{ marginTop: 7 }}>
          {trigger}
        </Tooltip>
        <Tooltip ref={callback} label="Two">
          {trigger}
        </Tooltip>
      </>
    );

    expect(ref.current).not.toBeNull();
    expect(callback).toHaveBeenCalledWith(expect.anything());
  });

  it('follows the pointer and the focus on the web, and describes the trigger', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const { getByRole, getByTestId, queryByTestId, getByText } = await render(
      <Tooltip label="Move to archive">{trigger}</Tooltip>
    );
    const wrapper = getByTestId('Tooltip');
    const description = getByText('Move to archive');

    expect(getByRole('button').props['aria-describedby']).toBe(description.props.nativeID);

    await fireEvent(wrapper, 'pointerEnter');
    expect(getByTestId('Tooltip.Bubble')).toBeTruthy();

    // The pointer can move onto the tooltip.
    await fireEvent(wrapper, 'pointerLeave');
    await fireEvent(getByTestId('Tooltip.Bubble'), 'pointerEnter');
    await act(() => jest.advanceTimersByTime(200));
    expect(getByTestId('Tooltip.Bubble')).toBeTruthy();

    await fireEvent(getByTestId('Tooltip.Bubble'), 'pointerLeave');
    await act(() => jest.advanceTimersByTime(200));
    expect(queryByTestId('Tooltip.Bubble')).toBeNull();

    await fireEvent(wrapper, 'focus');
    expect(getByTestId('Tooltip.Bubble')).toBeTruthy();
    await fireEvent(wrapper, 'blur');
    expect(queryByTestId('Tooltip.Bubble')).toBeNull();
  });
});
