import React, { ComponentRef, createRef } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import { ToastProvider, useToast } from '../../Feedback/ToastProvider';
import Modal from '../Modal';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

afterEach(() => jest.restoreAllMocks());

function ShowToast() {
  const toast = useToast();

  return (
    <Pressable onPress={() => toast.show({ message: 'Saved', duration: 0 })}>
      <Text>save</Text>
    </Pressable>
  );
}

describe('Modal', () => {
  it('shows its title, content and actions on a scrim', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole, getByText, getByTestId } = await render(
      <Modal ref={ref} visible title="Delete file?" footer={<Text>Actions</Text>} style={{ marginTop: 7 }}>
        <Text>It cannot be undone.</Text>
      </Modal>
    );

    expect(ref.current).not.toBeNull();
    expect(getByRole('heading', { name: 'Delete file?' })).toBeTruthy();
    expect(getByText('It cannot be undone.')).toBeTruthy();
    expect(getByText('Actions')).toBeTruthy();
    expect(style(getByTestId('Modal.Panel'))).toMatchObject({ marginTop: 7, maxWidth: 480 });
    expect(getByTestId('Modal.Panel').props['aria-modal']).toBe(true);
    expect(style(getByTestId('Modal.Backdrop'))).toMatchObject({ backgroundColor: themes.light.overlay });
  });

  it('closes with its button, its scrim and the back button', async () => {
    const onClose = jest.fn();
    const { getByRole, getByTestId, root } = await render(<Modal visible title="Filters" onClose={onClose} />);

    await fireEvent.press(getByRole('button', { name: 'Close' }));
    await fireEvent(getByTestId('Modal.Backdrop'), 'responderRelease', { nativeEvent: {} });
    await fireEvent(root!, 'requestClose', { nativeEvent: {} });

    expect(onClose).toHaveBeenCalledTimes(3);
    expect(onClose).toHaveBeenCalledWith(expect.objectContaining({ nativeEvent: expect.anything() }));
    expect(getByTestId('Modal.Backdrop').props.onStartShouldSetResponder()).toBe(true);
  });

  it('can only be closed by its actions when it is not dismissible', async () => {
    const onClose = jest.fn();
    const { queryByRole, getByTestId, root } = await render(
      <Modal visible title="Terms" dismissible={false} onClose={onClose} />
    );

    await fireEvent(getByTestId('Modal.Backdrop'), 'responderRelease');
    await fireEvent(root!, 'requestClose');

    expect(queryByRole('button', { name: 'Close' })).toBeNull();
    expect(getByTestId('Modal.Backdrop').props.onStartShouldSetResponder()).toBe(false);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('takes its name from the accessibility label, or else the title', async () => {
    const titled = await render(<Modal visible title="Filters" closeLabel="Fechar" />);
    expect(titled.root!.props['aria-label']).toBe('Filters');
    expect(titled.getByRole('button', { name: 'Fechar' })).toBeTruthy();

    await titled.rerender(<Modal visible title="Filters" accessibilityLabel="Filter the list" />);
    expect(titled.root!.props['aria-label']).toBe('Filter the list');
  });

  it('leaves the dialog element of the web to name and hold the screen reader', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const { getByTestId } = await render(<Modal visible accessibilityLabel="Filters" />);

    expect(getByTestId('Modal.Panel').props['aria-modal']).toBeUndefined();
  });

  it('is not rendered while it is closed', async () => {
    const { queryByText } = await render(<Modal visible={false} title="Filters" />);

    expect(queryByText('Filters')).toBeNull();
  });

  it('draws the toasts while it is open, because it covers the rest', async () => {
    const screen = (visible: boolean) => (
      <ToastProvider>
        <Modal visible={visible} title="Edit">
          <ShowToast />
        </Modal>
      </ToastProvider>
    );
    const { getByText, getAllByTestId, rerender, queryAllByText } = await render(screen(true));

    await fireEvent.press(getByText('save'));
    // Both viewports are there, and only the one of the modal has the toast.
    const [inModal, atRoot] = getAllByTestId('ToastViewport');
    expect(inModal.children).toHaveLength(1);
    expect(atRoot.children).toHaveLength(0);

    await rerender(screen(false));
    expect(getAllByTestId('ToastViewport')).toHaveLength(1);
    expect(queryAllByText('Saved')).toHaveLength(1);
  });
});
