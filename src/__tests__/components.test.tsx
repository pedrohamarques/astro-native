import React, { ComponentRef, createRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput as RNTextInput, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import Svg from 'react-native-svg';

import { ControlInput, CurrencyInput, MaskedInput, TextAreaInput, TextInput } from '../components/Inputs';
import { Checkbox, Radio, RadioGroup, Selection, Slider, Tabs, Toggle } from '../components/ControlsToggles';
import { Button } from '../components/Buttons';
import { Text as AstroText } from '../components/Text';
import StarIcon from '../icons/StarIcon';
import StarFilledIcon from '../icons/StarFilledIcon';
import QuestionMarkIcon from '../icons/QuestionMarkIcon';
import ChartLineUpIcon from '../icons/ChartLineUpIcon';
import GoogleLogoFilledIcon from '../icons/GoogleLogoFilledIcon';

const style = (node: { props: Record<string, unknown> }) =>
  StyleSheet.flatten(node.props.style as object) as Record<string, unknown>;
const onWeb = () => jest.replaceProperty(Platform, 'OS', 'web');
const keyDown = (key: string) => ({ key, preventDefault: jest.fn() });

afterEach(() => jest.restoreAllMocks());

const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two', disabled: true },
  { label: 'Three', value: 'three' },
];

describe('refs and styles', () => {
  it('every component forwards ref and merges style', async () => {
    const refs = {
      input: createRef<ComponentRef<typeof RNTextInput>>(),
      area: createRef<ComponentRef<typeof RNTextInput>>(),
      masked: createRef<ComponentRef<typeof RNTextInput>>(),
      currency: createRef<ComponentRef<typeof RNTextInput>>(),
      control: createRef<ComponentRef<typeof RNTextInput>>(),
      toggle: createRef<ComponentRef<typeof View>>(),
      checkbox: createRef<ComponentRef<typeof View>>(),
      radio: createRef<ComponentRef<typeof View>>(),
      group: createRef<ComponentRef<typeof View>>(),
      selection: createRef<ComponentRef<typeof View>>(),
      tabs: createRef<ComponentRef<typeof ScrollView>>(),
      text: createRef<ComponentRef<typeof Text>>(),
      icon: createRef<Svg>(),
    };
    const added = { marginTop: 7 };
    const { getAllByTestId } = await render(
      <>
        <TextInput ref={refs.input} style={added} label="a" />
        <TextAreaInput ref={refs.area} style={added} label="b" />
        <MaskedInput ref={refs.masked} style={added} label="c" placeholder="" />
        <CurrencyInput ref={refs.currency} label="d" placeholder="" />
        <ControlInput ref={refs.control} style={added} label="e" step={1} />
        <Toggle ref={refs.toggle} style={added} accessibilityLabel="f" />
        <Checkbox ref={refs.checkbox} style={added} label="g" />
        <Radio ref={refs.radio} style={added} label="h" />
        <RadioGroup ref={refs.group} style={added} options={options} />
        <Selection ref={refs.selection} style={added} items={[]} />
        <Tabs ref={refs.tabs} style={added} items={[]} />
        <Slider style={added} minimumValue={0} maximumValue={1} />
        <AstroText ref={refs.text} testID="text" style={added}>
          Text
        </AstroText>
        <StarIcon ref={refs.icon} testID="icon" style={added} />
      </>
    );

    Object.values(refs).forEach((ref) => expect(ref.current).not.toBeNull());
    [
      'TextInput',
      'TextAreaInput',
      'MaskedInput',
      'ControlInput',
      'Toggle',
      'Checkbox',
      'Radio',
      'RadioGroup',
      'Selection',
      'Tabs',
      'Slider.Container',
      'text',
    ].forEach((testID) => expect([testID, style(getAllByTestId(testID)[0]).marginTop]).toEqual([testID, 7]));
  });
});

describe('controlled components', () => {
  it('follow their value and only report the change', async () => {
    const onValueChange = jest.fn();
    const { getByRole, rerender } = await render(
      <>
        <Toggle accessibilityLabel="Wifi" value={false} onValueChange={onValueChange} />
        <Checkbox label="Terms" value={false} onValueChange={onValueChange} />
        <Radio label="Yes" value={false} onValueChange={onValueChange} />
      </>
    );

    await fireEvent.press(getByRole('switch'));
    await fireEvent.press(getByRole('checkbox'));
    await fireEvent.press(getByRole('radio'));

    expect(onValueChange).toHaveBeenCalledTimes(3);
    expect(getByRole('switch', { checked: false })).toBeTruthy();
    expect(getByRole('checkbox', { checked: false })).toBeTruthy();
    expect(getByRole('radio', { checked: false })).toBeTruthy();

    await rerender(
      <>
        <Toggle accessibilityLabel="Wifi" value />
        <Checkbox label="Terms" value indeterminate />
        <Radio label="Yes" value />
      </>
    );

    expect(getByRole('switch', { checked: true })).toBeTruthy();
    expect(getByRole('checkbox', { checked: 'mixed' })).toBeTruthy();
    expect(getByRole('radio', { checked: true })).toBeTruthy();
  });

  it('groups follow their value', async () => {
    const items = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
    ];
    const onValueChange = jest.fn();
    const { getByRole } = await render(
      <>
        <Tabs items={items} value="a" onValueChange={onValueChange} />
        <RadioGroup options={options} value={null} onValueChange={onValueChange} />
      </>
    );

    await fireEvent.press(getByRole('tab', { name: 'B' }));
    await fireEvent.press(getByRole('radio', { name: 'Three' }));

    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(['b', 'three']);
    expect(getByRole('tab', { name: 'A', selected: true })).toBeTruthy();
    expect(getByRole('radio', { name: 'Three', checked: false })).toBeTruthy();
  });

  it('a controlled ControlInput shows the value its owner keeps', async () => {
    function Owner() {
      const [value, setValue] = useState(1);
      return <ControlInput label="Amount" step={2} value={value} onValueChange={setValue} />;
    }
    const { getByRole, getByLabelText } = await render(<Owner />);

    await fireEvent.press(getByRole('button', { name: 'Increase' }));

    expect(getByLabelText('Amount').props.value).toBe('3');
  });

  it('inputs report an error to assistive technology', async () => {
    onWeb();
    const { getByLabelText, getByText } = await render(<TextInput label="Name" error="Required" touched />);
    const input = getByLabelText('Name');

    expect(input.props['aria-invalid']).toBe(true);
    expect(input.props['aria-describedby']).toBe(getByText('Required').props.nativeID);
    expect(input.props.accessibilityHint).toBe('Required');
  });
});

describe('icons', () => {
  const paths = (json: unknown) => JSON.stringify(json);

  it('colors the line of a stroked icon, not its inside', async () => {
    const { toJSON } = await render(<ChartLineUpIcon color="#ff0000" />);
    const { toJSON: filled } = await render(<StarIcon color="#ff0000" />);

    expect(paths(toJSON())).toContain('"fill":null');
    expect(paths(toJSON())).toMatch(/"stroke":\{/);
    expect(paths(filled())).not.toMatch(/"stroke":\{/);
  });

  it('spans the gradient over a whole stroked icon, so that straight lines show it', async () => {
    const { toJSON } = await render(<ChartLineUpIcon gradient="milkyWay" />);
    const { toJSON: filled } = await render(<StarIcon gradient="milkyWay" />);

    expect(paths(toJSON())).toContain('"gradientUnits":1');
    expect(paths(filled())).toContain('"gradientUnits":0');
  });

  it('keeps brand colors whatever the color', async () => {
    const red = paths((await render(<GoogleLogoFilledIcon color="#ff0000" />)).toJSON());
    const blue = paths((await render(<GoogleLogoFilledIcon color="#0000ff" />)).toJSON());

    expect(red).toBe(blue);
  });

  it('are passed as components to the components that show them', async () => {
    const items = [
      { label: 'A', value: 'a', icon: StarIcon },
      { label: 'B', value: 'b', icon: StarFilledIcon },
    ];
    const { getByTestId } = await render(
      <>
        <Tabs items={items} />
        <Button startIcon={QuestionMarkIcon}>Help</Button>
      </>
    );

    expect(getByTestId('Tabs.Item.Icon-a')).toBeTruthy();
    expect(getByTestId('Tabs.Item.Icon-b')).toBeTruthy();
    expect(getByTestId('Button.StartIcon')).toBeTruthy();
  });

  it('are hidden from screen readers unless named or pressable', async () => {
    const onPress = jest.fn();
    const { getByRole, getByTestId } = await render(
      <>
        <StarIcon testID="decoration" />
        <StarIcon accessibilityLabel="Favorite" />
        <StarIcon accessibilityLabel="Add to favorites" onPress={onPress} />
      </>
    );

    expect(getByTestId('decoration').props['aria-hidden']).toBe(true);
    expect(getByRole('img', { name: 'Favorite' })).toBeTruthy();
    await fireEvent.press(getByRole('button', { name: 'Add to favorites' }));
    expect(onPress).toHaveBeenCalled();
  });

  it('give their gradients distinct ids', async () => {
    const { toJSON } = await render(
      <>
        <StarIcon gradient="milkyWay" />
        <StarIcon gradient="milkyWay" />
      </>
    );
    const ids = [...JSON.stringify(toJSON()).matchAll(/"name":"(StarIcon-[^"]+)"/g)].map(([, id]) => id);

    expect(new Set(ids).size).toBe(2);
  });
});

describe('text', () => {
  it('titles are headings', async () => {
    const { getByRole } = await render(<AstroText variant="headingLarge">Settings</AstroText>);

    expect(getByRole('heading', { name: 'Settings' })).toBeTruthy();
  });
});

describe('web', () => {
  it('toggles switches and checkboxes with Space', async () => {
    onWeb();
    const onValueChange = jest.fn();
    const { getByRole } = await render(
      <>
        <Toggle accessibilityLabel="Wifi" onValueChange={onValueChange} />
        <Checkbox label="Terms" onValueChange={onValueChange} />
      </>
    );
    const event = keyDown(' ');

    await fireEvent(getByRole('switch'), 'keyDown', event);
    await fireEvent(getByRole('checkbox'), 'keyDown', keyDown(' '));
    await fireEvent(getByRole('checkbox'), 'keyDown', keyDown('a'));

    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(event.preventDefault).toHaveBeenCalled();
  });

  it('makes a radio group one tab stop and moves through it with the arrow keys', async () => {
    onWeb();
    const onValueChange = jest.fn();
    const { getByRole } = await render(<RadioGroup options={options} onValueChange={onValueChange} />);
    const radio = (name: string) => getByRole('radio', { name });

    expect(['One', 'Two', 'Three'].map((name) => radio(name).props.tabIndex)).toEqual([0, -1, -1]);

    await fireEvent(radio('One'), 'keyDown', keyDown('ArrowDown'));
    expect(onValueChange).toHaveBeenLastCalledWith('three', expect.anything());
    expect(radio('Three').props.tabIndex).toBe(0);

    await fireEvent(radio('Three'), 'keyDown', keyDown('ArrowRight'));
    expect(onValueChange).toHaveBeenLastCalledWith('one', expect.anything());

    await fireEvent(radio('One'), 'keyDown', keyDown('ArrowUp'));
    expect(onValueChange).toHaveBeenLastCalledWith('three', expect.anything());

    await fireEvent(radio('Three'), 'keyDown', keyDown(' '));
    expect(onValueChange).toHaveBeenCalledTimes(3);
  });

  it('moves a slider with the keyboard, within its range', async () => {
    onWeb();
    const onValueChange = jest.fn();
    const onSlidingComplete = jest.fn();
    const { getByTestId, getByText } = await render(
      <Slider
        unit="days"
        minimumValue={0}
        maximumValue={20}
        step={2}
        onValueChange={onValueChange}
        onSlidingComplete={onSlidingComplete}
      />
    );
    const press = (key: string) => fireEvent(getByTestId('Slider'), 'keyDown', keyDown(key));

    await press('ArrowLeft');
    expect(onValueChange).not.toHaveBeenCalled();

    for (const [key, value] of [
      ['ArrowRight', 2],
      ['ArrowUp', 4],
      ['ArrowDown', 2],
      ['PageUp', 20],
      ['PageDown', 0],
      ['End', 20],
      ['Home', 0],
    ] as const) {
      await press(key);
      expect(getByText(`${value} days`)).toBeTruthy();
      expect(onSlidingComplete).toHaveBeenLastCalledWith(value);
    }
  });

  it('keeps a disabled slider still', async () => {
    onWeb();
    const onValueChange = jest.fn();
    const { getByTestId } = await render(
      <Slider disabled minimumValue={0} maximumValue={9} onValueChange={onValueChange} />
    );

    await fireEvent(getByTestId('Slider'), 'keyDown', keyDown('End'));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(getByTestId('Slider').props.tabIndex).toBe(-1);
  });

  it('gives small controls a large enough target', async () => {
    onWeb();
    const { getByRole } = await render(
      <>
        <Checkbox label="Terms" />
        <Button size="very-small">Go</Button>
      </>
    );

    expect(style(getByRole('checkbox')).minHeight).toBe(48);
    expect(style(getByRole('button')).minHeight).toBe(48);
  });
});

describe('spacing', () => {
  it('no component adds space around itself', async () => {
    const items = [{ label: 'One', value: 'one' }];
    const { getByTestId } = await render(
      <>
        <Button testID="button">Go</Button>
        <TextInput label="a" />
        <TextAreaInput label="b" />
        <MaskedInput label="c" placeholder="" />
        <ControlInput label="d" step={1} />
        <RadioGroup options={items} />
        <Selection items={items} />
        <Tabs items={items} />
      </>
    );
    const roots = [
      'button',
      'TextInput',
      'TextAreaInput',
      'MaskedInput',
      'ControlInput',
      'RadioGroup',
      'Selection',
      'Tabs',
    ];

    for (const testID of roots) {
      // A button's padding is inside its box.
      const outer = testID === 'button' ? /^margin/ : /^(margin|padding)/;
      const spacing = Object.keys(style(getByTestId(testID)) ?? {}).filter((key) => outer.test(key));
      expect([testID, spacing]).toEqual([testID, []]);
    }
  });
});
