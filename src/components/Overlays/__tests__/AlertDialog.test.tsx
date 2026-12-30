import React, { ComponentRef, createRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import { StringsProvider } from '../../StringsProvider';
import AlertDialog from '../AlertDialog';

const noop = () => {};

afterEach(() => jest.restoreAllMocks());

describe('AlertDialog', () => {
  it('asks its question, with a button for each answer', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    const { getByRole, getByText, getByTestId, root } = await render(
      <AlertDialog
        ref={ref}
        visible
        title="Delete file?"
        confirmLabel="Delete"
        onConfirm={onConfirm}
        onCancel={onCancel}
        style={{ marginTop: 7 }}
      >
        It cannot be undone.
      </AlertDialog>
    );

    expect(ref.current).not.toBeNull();
    expect(root!.props['aria-label']).toBe('Delete file?');
    expect(getByRole('heading', { name: 'Delete file?' })).toBeTruthy();
    expect(getByText('It cannot be undone.')).toBeTruthy();
    expect(getByTestId('AlertDialog.Panel').props['aria-modal']).toBe(true);
    expect(StyleSheet.flatten(getByTestId('AlertDialog.Panel').props.style)).toMatchObject({ marginTop: 7 });

    await fireEvent.press(getByRole('button', { name: 'Delete' }));
    await fireEvent.press(getByRole('button', { name: 'Cancel' }));
    await fireEvent(root!, 'requestClose', { nativeEvent: {} });

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(2);
  });

  it('is not closed by a touch outside', async () => {
    const { getByTestId } = await render(
      <AlertDialog visible title="Delete?" confirmLabel="Delete" onConfirm={noop} onCancel={noop} />
    );

    expect(getByTestId('AlertDialog.Backdrop').props.onStartShouldSetResponder()).toBe(false);
  });

  it('cannot be cancelled or confirmed again while the action runs', async () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    const { getByTestId, root } = await render(
      <AlertDialog visible loading title="Delete?" confirmLabel="Delete" onConfirm={onConfirm} onCancel={onCancel} />
    );

    await fireEvent.press(getByTestId('AlertDialog.Confirm'));
    await fireEvent.press(getByTestId('AlertDialog.Cancel'));
    await fireEvent(root!, 'requestClose');

    expect(onConfirm).not.toHaveBeenCalled();
    expect(onCancel).not.toHaveBeenCalled();
    expect(getByTestId('AlertDialog.Confirm')).toBeBusy();
    expect(getByTestId('AlertDialog.Cancel')).toBeDisabled();
  });

  it('names its cancel button from the strings, or from its prop', async () => {
    const dialog = (cancelLabel?: string) => (
      <StringsProvider strings={{ cancel: 'Cancelar' }}>
        <AlertDialog
          visible
          title="Sair?"
          confirmLabel="Sair"
          cancelLabel={cancelLabel}
          intent="primary"
          onConfirm={noop}
          onCancel={noop}
        >
          <Text>Tudo fica salvo.</Text>
        </AlertDialog>
      </StringsProvider>
    );
    const { getByRole, rerender } = await render(dialog());

    expect(getByRole('button', { name: 'Cancelar' })).toBeTruthy();
    await rerender(dialog('Voltar'));
    expect(getByRole('button', { name: 'Voltar' })).toBeTruthy();
  });

  it('is an alert dialog with a description on the web', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const { getByTestId } = await render(
      <AlertDialog visible title="Delete?" confirmLabel="Delete" onConfirm={noop} onCancel={noop}>
        Gone for good.
      </AlertDialog>
    );
    const { props } = getByTestId('AlertDialog.Panel');

    expect(props.role).toBe('alertdialog');
    expect(props['aria-describedby']).toBeTruthy();
    expect(props['aria-modal']).toBeUndefined();
  });
});
