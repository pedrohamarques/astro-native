import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import Portal from '../Portal.web';

// The test renderer has no page to draw into.
jest.mock('react-dom', () => ({ createPortal: (children: React.ReactNode) => children }));

type Listener = (event: { key?: string; target?: unknown; stopPropagation: () => void }) => void;

function fakeTarget() {
  const listeners: Record<string, Listener> = {};

  return {
    listeners,
    body: {},
    addEventListener: jest.fn((name: string, listener: Listener) => (listeners[name] = listener)),
    removeEventListener: jest.fn((name: string) => delete listeners[name]),
  };
}

describe('Portal on the web', () => {
  const globals = global as unknown as Record<string, unknown>;
  const original = { document: globals.document, window: globals.window };
  let page: ReturnType<typeof fakeTarget>;
  let view: ReturnType<typeof fakeTarget>;

  beforeEach(() => {
    page = fakeTarget();
    view = fakeTarget();
    globals.document = page;
    globals.window = view;
  });
  afterEach(() => Object.assign(globals, original));

  it('closes on scroll and on Escape, which does not reach a modal behind', async () => {
    const onClose = jest.fn();
    const { getByText, unmount } = await render(
      <Portal testID="bubble" onClose={onClose}>
        <Text>Archive</Text>
      </Portal>
    );
    const stopPropagation = jest.fn();

    expect(getByText('Archive')).toBeTruthy();

    page.listeners.keydown({ key: 'Tab', stopPropagation });
    expect(onClose).not.toHaveBeenCalled();

    page.listeners.keydown({ key: 'Escape', stopPropagation });
    view.listeners.keyup({ stopPropagation });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(stopPropagation).toHaveBeenCalled();

    page.listeners.scroll({ stopPropagation, target: {} });
    expect(onClose).toHaveBeenCalledTimes(2);

    await unmount();
    expect(page.removeEventListener).toHaveBeenCalledTimes(2);
  });
});
