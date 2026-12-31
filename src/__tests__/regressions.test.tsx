import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, Text, TextInput as RNTextInput } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import { ControlInput, CurrencyInput, TextAreaInput, TextInput } from '../components/Inputs';
import { Checkbox, Radio, Selection, Slider, Tabs, Toggle } from '../components/ControlsToggles';
import { Button, IconButton, Link } from '../components/Buttons';
import { Text as AstroText } from '../components/Text';
import TrashIcon from '../icons/TrashIcon';
import { formatRawValueToCurrency } from '../components/Inputs/utils';

const noop = () => {};
const labelOffset = (node: { props: Record<string, unknown> }) =>
  (StyleSheet.flatten(node.props.style as object) as { transform: { translateY: number }[] }).transform[0].translateY;

describe('inputs', () => {
  it.each([
    ['TextInput', TextInput],
    ['TextAreaInput', TextAreaInput],
  ])('%s keeps the label away from a defaultValue', async (_, Input) => {
    jest.useFakeTimers();
    const { getByTestId } = await render(<Input label="Name" defaultValue="Ada" onChangeText={noop} />);

    await act(async () => jest.advanceTimersByTime(500));

    expect(labelOffset(getByTestId('InputLabel', { includeHiddenElements: true }))).toBe(6);
    jest.useRealTimers();
  });

  it('TextInput honours secureTextEntry', async () => {
    const { getByTestId } = await render(<TextInput label="PIN" secureTextEntry onChangeText={noop} />);

    expect(getByTestId('TextInput.Input').props.secureTextEntry).toBe(true);
  });

  it('ControlInput keeps typed values inside its limits', async () => {
    const onValueChange = jest.fn();
    const { getByTestId } = await render(
      <ControlInput
        label="Amount"
        step={1}
        defaultValue={10}
        minValue={5}
        maxValue={20}
        onValueChange={onValueChange}
      />
    );
    const input = getByTestId('ControlInput.Input');

    await fireEvent.changeText(input, '99');
    expect(input.props.value).toBe('20');

    await fireEvent.changeText(input, '1');
    await fireEvent(input, 'blur');
    expect(input.props.value).toBe('5');
    expect(onValueChange).toHaveBeenLastCalledWith(5, '5');
  });

  it('ControlInput adds cents without losing one', async () => {
    const onValueChange = jest.fn();
    const { getByTestId } = await render(
      <ControlInput label="Amount" enableCents step={0.57} defaultValue={0.57} onValueChange={onValueChange} />
    );

    await fireEvent.press(getByTestId('ControlInput.Increment'));

    expect(onValueChange).toHaveBeenLastCalledWith(1.14, '1,14');
  });

  it('formats 0.999 by carrying into the integer part', () => {
    const format = { decimalSeparator: ',', milesimalSeparator: '.', enableCents: true };

    expect(formatRawValueToCurrency({ ...format, rawValue: 0.999 })).toBe('1,00');
  });

  it('CurrencyInput shows a zero initial value', async () => {
    const { getByTestId } = await render(
      <CurrencyInput label="Price" placeholder="0" defaultValue={0} onValueChange={noop} />
    );

    expect(getByTestId('CurrencyInput').props.value).toBe('0');
  });

  it('passes the event to onFocus and onBlur', async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    const { getByTestId } = await render(
      <TextInput label="Name" onFocus={onFocus} onBlur={onBlur} onChangeText={noop} />
    );
    const event = { nativeEvent: {} };

    await fireEvent(getByTestId('TextInput.Input'), 'focus', event);
    await fireEvent(getByTestId('TextInput.Input'), 'blur', event);

    expect(onFocus).toHaveBeenCalledWith(event);
    expect(onBlur).toHaveBeenCalledWith(event);
  });

  it('forwards ref and has an accessible name', async () => {
    const ref = createRef<ComponentRef<typeof RNTextInput>>();
    const { getByLabelText } = await render(<TextInput ref={ref} label="Name" onChangeText={noop} />);

    expect(getByLabelText('Name')).toBeTruthy();
    expect(ref.current).not.toBeNull();
  });
});

describe('controls', () => {
  it('Slider shows a controlled value in the header', async () => {
    const { getByText } = await render(<Slider value={50} minimumValue={0} maximumValue={100} onValueChange={noop} />);

    expect(getByText('50 ')).toBeTruthy();
  });

  it('a disabled Checkbox still looks checked', async () => {
    const { queryByTestId } = await render(<Checkbox label="Terms" defaultValue disabled onValueChange={noop} />);

    expect(queryByTestId('Checkbox.Check')).not.toBeNull();
  });

  it('a disabled Toggle still looks checked', async () => {
    const { getByTestId } = await render(
      <Toggle accessibilityLabel="Wifi" defaultValue disabled onValueChange={noop} />
    );
    const bullet = StyleSheet.flatten(getByTestId('Toggle.Bullet').props.style) as {
      transform: { translateX: number }[];
    };

    expect(bullet.transform[0].translateX).toBe(21);
  });

  it.each([
    ['Tabs', Tabs],
    ['Selection', Selection],
  ])('%s renders without items', async (testID, Component) => {
    const { getByTestId } = await render(<Component items={[]} />);

    expect(getByTestId(testID)).toBeTruthy();
  });

  it('Toggle, Checkbox, Radio, Tabs and Selection expose their state', async () => {
    const items = [{ label: 'One', value: 'one' }];
    const { getByRole } = await render(
      <>
        <Toggle accessibilityLabel="Wifi" defaultValue onValueChange={noop} />
        <Checkbox label="Terms" defaultValue />
        <Radio label="Yes" value />
        <Tabs items={items} />
        <Selection items={[{ label: 'Two', value: 'two' }]} />
      </>
    );

    expect(getByRole('switch', { checked: true })).toBeTruthy();
    expect(getByRole('checkbox', { checked: true })).toBeTruthy();
    expect(getByRole('radio', { name: 'Yes', checked: true })).toBeTruthy();
    expect(getByRole('tab', { name: 'One', selected: true })).toBeTruthy();
    expect(getByRole('radio', { name: 'Two', checked: true })).toBeTruthy();
  });

  it('Slider speaks its value and takes its name from the label', async () => {
    const { getByTestId, queryByLabelText } = await render(
      <Slider label="Duration" unit="days" minimumValue={1} maximumValue={9} onValueChange={noop} />
    );

    expect(queryByLabelText('valor selecionado')).toBeNull();
    expect(queryByLabelText('tipo de valor')).toBeNull();
    expect(getByTestId('Slider').props.accessibilityLabel).toBe('Duration');
  });
});

describe('text, buttons and icons', () => {
  it('Text merges an array style', async () => {
    const { getByText } = await render(<AstroText style={[{ marginTop: 4 }, { marginBottom: 2 }]}>Hi</AstroText>);

    expect(StyleSheet.flatten(getByText('Hi').props.style)).toMatchObject({ marginTop: 4, marginBottom: 2 });
  });

  it('buttons merge the style prop', async () => {
    const { getByTestId } = await render(
      <Button testID="button" style={{ marginTop: 4 }} onPress={noop}>
        Go
      </Button>
    );

    expect(StyleSheet.flatten(getByTestId('button').props.style)).toMatchObject({ marginTop: 4, borderWidth: 2 });
  });

  it('a filled button gives its content and label room', async () => {
    const { getByRole, getByText } = await render(
      <Button fill startIcon={TrashIcon} onPress={noop}>
        Go
      </Button>
    );
    const content = getByRole('button').children[0];
    if (typeof content === 'string') throw new Error('Expected the content wrapper');
    const inner = content.children[0];
    if (typeof inner === 'string') throw new Error('Expected the inner wrapper');

    // Yoga gives explicit `flexGrow` and `flexShrink` precedence over `flex`, which left the wrapper without width.
    expect(StyleSheet.flatten(content.props.style)).toMatchObject({ flexGrow: 1, flexShrink: 1 });
    expect(StyleSheet.flatten(inner.props.style)).toMatchObject({ alignSelf: 'stretch' });
    expect(StyleSheet.flatten(getByText('Go').props.style)).toMatchObject({ flexShrink: 1 });
  });

  it('a button without fill hugs its content', async () => {
    const { getByRole, getByText } = await render(<Button onPress={noop}>Go</Button>);
    const content = getByRole('button').children[0];
    if (typeof content === 'string') throw new Error('Expected the content wrapper');

    expect(StyleSheet.flatten(content.props.style)).toMatchObject({ flexGrow: 0, flexShrink: 0 });
    expect(StyleSheet.flatten(getByText('Go').props.style)).not.toHaveProperty('flexShrink');
  });

  it('Link accepts a plain Text and keeps its style', async () => {
    const { getByRole } = await render(
      <Link onPress={noop}>
        <Text style={{ fontSize: 20 }}>Read more</Text>
      </Link>
    );

    expect(StyleSheet.flatten(getByRole('link').props.style)).toMatchObject({
      fontSize: 20,
      textDecorationLine: 'underline',
    });
  });

  it('icon buttons have no empty accessible name', async () => {
    const { getByTestId } = await render(
      <IconButton testID="button" icon={TrashIcon} accessibilityLabel="Delete" onPress={noop} />
    );

    expect(getByTestId('button').props.accessibilityLabel).not.toBe('');
  });

  it('icons accept a percentage width', async () => {
    const { getByTestId } = await render(<TrashIcon testID="icon" width="100%" />);

    expect(getByTestId('icon', { includeHiddenElements: true }).props.width).toBe('100%');
  });
});
