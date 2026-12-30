import React, { ComponentRef, createRef } from 'react';
import { Dimensions, Platform, View } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import TrashIcon from '../../../icons/TrashIcon';
import IconButton from '../../Buttons/IconButton';
import Menu, { MenuProps } from '../Menu';

afterEach(() => jest.restoreAllMocks());

function setWidth(width: number) {
  jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height: 800, scale: 1, fontScale: 1 });
}

function setMeasure() {
  jest
    .spyOn(
      View.prototype as unknown as { measureInWindow: (callback: (...args: number[]) => void) => void },
      'measureInWindow'
    )
    .mockImplementation((callback) => callback(10, 20, 40, 40));
}

const actions = { rename: jest.fn(), copy: jest.fn(), remove: jest.fn() };
const refs = { rename: createRef<ComponentRef<typeof View>>(), remove: createRef<ComponentRef<typeof View>>() };

const menu = (props?: Partial<MenuProps>) => (
  <Menu trigger={<IconButton icon={TrashIcon} accessibilityLabel="More" />} {...props}>
    <Menu.Item ref={refs.rename} onPress={actions.rename}>
      Rename
    </Menu.Item>
    <Menu.Item disabled onPress={actions.copy}>
      Copy
    </Menu.Item>
    {false}
    <Menu.Item ref={refs.remove} intent="danger" icon={TrashIcon} onPress={actions.remove}>
      Delete
    </Menu.Item>
  </Menu>
);

type Screen = Awaited<ReturnType<typeof render>>;

/** The popover cannot be touched until it is measured */
async function open(screen: Screen) {
  await fireEvent.press(screen.getByRole('button', { name: 'More' }));
  const popover = screen.queryByTestId('Menu.Popover');
  if (popover) await fireEvent(popover, 'layout', { nativeEvent: { layout: { width: 160, height: 150 } } });
}

/**
 * What the open menu does once it is gone. The mock of `Modal` never calls `onDismiss`, so it is taken while the menu
 * is open, and called by hand.
 */
function getDismiss(screen: Screen) {
  const [modal] = screen.container.queryAll((node) => node.props.onDismiss !== undefined);

  return () => act(async () => modal.props.onDismiss());
}

describe('Menu', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setMeasure();
  });

  it.each([
    ['a sheet on narrow screens', 400, 'Menu.Sheet.Panel'],
    ['a popover on wide ones', 900, 'Menu.Popover'],
  ])('opens its actions in %s', async (_, width, testID) => {
    setWidth(width);
    const ref = createRef<ComponentRef<typeof View>>();
    const screen = await render(menu({ ref }));

    expect(ref.current).not.toBeNull();
    expect(screen.queryByText('Rename')).toBeNull();
    expect(screen.getByRole('button', { name: 'More' })).not.toBeExpanded();

    await open(screen);

    expect(screen.getByTestId(testID)).toBeTruthy();
    expect(screen.getByTestId('Menu.List').props['aria-label']).toBe('More');
    expect(screen.getAllByRole('menuitem')).toHaveLength(3);
    expect(screen.getByRole('menuitem', { name: 'Copy' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'More', includeHiddenElements: true })).toBeExpanded();
  });

  it('closes and then does the chosen action', async () => {
    setWidth(900);
    const screen = await render(menu());

    await open(screen);
    const dismiss = getDismiss(screen);
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Rename' }));

    expect(screen.getByRole('button', { name: 'More', includeHiddenElements: true })).not.toBeExpanded();
    // On iOS it waits for the menu to be gone.
    expect(actions.rename).not.toHaveBeenCalled();
    await dismiss();
    expect(screen.queryByText('Rename')).toBeNull();
    expect(actions.rename).toHaveBeenCalledTimes(1);
  });

  it('does the action at once on Android', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    setWidth(400);
    const screen = await render(menu());

    await open(screen);
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Delete' }));

    expect(actions.remove).toHaveBeenCalledTimes(1);
  });

  it('closes on a touch outside, without doing anything', async () => {
    setWidth(900);
    const screen = await render(menu());

    await open(screen);
    await fireEvent.press(screen.getByTestId('Menu.Popover.Backdrop', { includeHiddenElements: true }));

    expect(screen.getByRole('button', { name: 'More', includeHiddenElements: true })).not.toBeExpanded();
    expect(Object.values(actions).some((action) => action.mock.calls.length)).toBe(false);
  });

  it('keeps the press of its trigger, and takes a name of its own', async () => {
    setWidth(400);
    const onPress = jest.fn();
    const screen = await render(
      menu({
        accessibilityLabel: 'File actions',
        trigger: <IconButton icon={TrashIcon} accessibilityLabel="More" onPress={onPress} />,
      })
    );

    await open(screen);

    expect(onPress).toHaveBeenCalled();
    expect(screen.getByRole('heading', { name: 'File actions' })).toBeTruthy();
  });

  it('works with the keyboard on the web', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    setWidth(900);
    const screen = await render(menu());
    const key = (name: string, on: string) =>
      fireEvent(screen.getByRole('menuitem', { name: on }), 'keyDown', { key: name, preventDefault: jest.fn() });

    await fireEvent(screen.getByRole('button', { name: 'More' }), 'keyDown', {
      key: 'ArrowDown',
      preventDefault: jest.fn(),
    });
    const focus = { rename: jest.fn(), remove: jest.fn() };
    Object.assign(refs.rename.current!, { focus: focus.rename });
    Object.assign(refs.remove.current!, { focus: focus.remove });
    expect(screen.getByRole('menuitem', { name: 'Rename' }).props.tabIndex).toBe(-1);

    await fireEvent(screen.getByTestId('Menu.List'), 'layout');
    expect(focus.rename).toHaveBeenCalledTimes(1);

    // The disabled action is skipped, and the ends meet.
    await key('ArrowDown', 'Rename');
    await key('ArrowUp', 'Rename');
    await key('End', 'Rename');
    expect(focus.remove).toHaveBeenCalledTimes(3);
    await key('Home', 'Delete');
    expect(focus.rename).toHaveBeenCalledTimes(2);

    const dismiss = getDismiss(screen);
    await key(' ', 'Delete');
    await dismiss();
    expect(actions.remove).toHaveBeenCalledTimes(1);

    await open(screen);
    await key('Tab', 'Rename');
    expect(screen.getByRole('button', { name: 'More', includeHiddenElements: true })).not.toBeExpanded();
  });
});
