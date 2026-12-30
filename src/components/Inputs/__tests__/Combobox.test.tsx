import React, { ComponentRef, createRef } from 'react';
import { Dimensions, Platform, View } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import { StringsProvider } from '../../StringsProvider';
import Combobox from '../Combobox';

const options = [
  { label: 'Brazil', value: 'br' },
  { label: 'Chile', value: 'cl', disabled: true },
  { label: 'São Tomé', value: 'st' },
  { label: 'Portugal', value: 'pt' },
];

type Screen = Awaited<ReturnType<typeof render>>;

afterEach(() => jest.restoreAllMocks());

const labels = (screen: Screen) =>
  screen
    .queryAllByRole('option', { includeHiddenElements: true })
    .map((option) => option.props.testID.replace('Select.Option.', ''));

describe('Combobox in a sheet', () => {
  it('narrows its options by what is typed, ignoring case and accents', async () => {
    const onValueChange = jest.fn();
    const onInputChange = jest.fn();
    const ref = createRef<ComponentRef<typeof View>>();
    const screen = await render(
      <Combobox
        ref={ref}
        label="Country"
        options={options}
        onValueChange={onValueChange}
        onInputChange={onInputChange}
      />
    );

    expect(ref.current).not.toBeNull();
    await fireEvent.press(screen.getByTestId('Combobox.Input'));
    expect(labels(screen)).toEqual(['br', 'cl', 'st', 'pt']);

    await fireEvent.changeText(screen.getByTestId('Combobox.Search'), 'sao tome');
    expect(labels(screen)).toEqual(['st']);
    expect(onInputChange).toHaveBeenLastCalledWith('sao tome');

    await fireEvent.press(screen.getByTestId('Select.Option.st'));
    expect(onValueChange).toHaveBeenCalledWith('st', expect.anything());
    // The search is over.
    expect(onInputChange).toHaveBeenLastCalledWith('');
    // The sheet stays while it slides away.
    const control = screen.getByTestId('Combobox.Input', { includeHiddenElements: true });
    expect(control).not.toBeExpanded();
    expect(control).toHaveTextContent('São Tomé');
  });

  it('says when nothing matches', async () => {
    const screen = await render(
      <StringsProvider strings={{ noResults: 'Nada' }}>
        <Combobox label="Country" options={options} />
      </StringsProvider>
    );

    await fireEvent.press(screen.getByTestId('Combobox.Input'));
    await fireEvent.changeText(screen.getByTestId('Combobox.Search'), 'xyz');

    expect(screen.getByText('Nada')).toBeTruthy();
  });

  it('keeps showing the choice that a search of its own leaves out', async () => {
    const field = (found: typeof options) => (
      <Combobox label="Country" options={found} filter={false} defaultValue="br" />
    );
    const screen = await render(field(options));

    await screen.rerender(field([options[3]]));
    expect(screen.getByText('Brazil')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('Combobox.Input'));
    await fireEvent.changeText(screen.getByTestId('Combobox.Search'), 'xyz');
    expect(labels(screen)).toEqual(['pt']);
  });

  it('does not open while disabled', async () => {
    const screen = await render(<Combobox label="Country" options={options} disabled />);

    await fireEvent.press(screen.getByTestId('Combobox.Input'));

    expect(screen.queryByTestId('Combobox.Search')).toBeNull();
  });
});

describe('Combobox typed in, on wide screens of the web', () => {
  beforeEach(() => {
    jest.replaceProperty(Platform, 'OS', 'web');
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 900, height: 800, scale: 1, fontScale: 1 });
    jest
      .spyOn(
        View.prototype as unknown as { measureInWindow: (callback: (...args: number[]) => void) => void },
        'measureInWindow'
      )
      .mockImplementation((callback) => callback(10, 20, 300, 60));
    // The test renderer has no page to draw into.
    Object.assign(global, { document: { addEventListener: () => {}, removeEventListener: () => {}, body: {} } });
  });

  const input = (screen: Screen) => screen.getByTestId('Combobox.Input');
  const key = (screen: Screen, name: string) =>
    act(async () => input(screen).props.onKeyPress({ nativeEvent: { key: name }, preventDefault: () => {} }));
  const activeOption = (screen: Screen) => input(screen).props['aria-activedescendant']?.replace(/.*option/, '');

  it('moves through the options with the arrow keys and chooses with Enter', async () => {
    const onValueChange = jest.fn();
    const screen = await render(<Combobox label="Country" options={options} onValueChange={onValueChange} />);

    await key(screen, 'ArrowDown');
    expect(input(screen).props['aria-expanded']).toBe(true);
    expect(activeOption(screen)).toBe('0');

    // The disabled option is skipped, and the ends meet.
    await key(screen, 'ArrowDown');
    expect(activeOption(screen)).toBe('2');
    await key(screen, 'ArrowUp');
    await key(screen, 'ArrowUp');
    expect(activeOption(screen)).toBe('3');

    await key(screen, 'Enter');
    expect(onValueChange).toHaveBeenCalledWith('pt', expect.anything());
    expect(input(screen).props['aria-expanded']).toBe(false);
    expect(input(screen).props.value).toBe('Portugal');
  });

  it('drops what was typed on Escape and on leaving', async () => {
    const onBlur = jest.fn();
    const screen = await render(<Combobox label="Country" options={options} defaultValue="br" onBlur={onBlur} />);

    await fireEvent.changeText(input(screen), 'por');
    expect(activeOption(screen)).toBe('0');
    await key(screen, 'Escape');
    expect(input(screen).props.value).toBe('Brazil');
    expect(input(screen).props['aria-expanded']).toBe(false);

    await fireEvent.changeText(input(screen), '');
    await fireEvent(input(screen), 'blur');
    expect(input(screen).props.value).toBe('Brazil');
    expect(onBlur).toHaveBeenCalled();
  });
});
