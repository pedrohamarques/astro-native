import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import ListItem from '../ListItem';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

const { text } = themes.light;

describe('ListItem', () => {
  it('shows its texts and the content at both ends', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByText, queryByRole, getByTestId } = await render(
      <ListItem
        ref={ref}
        testID="item"
        title="Groceries"
        description="Yesterday"
        leading={<Text>Leading</Text>}
        trailing={<Text>Trailing</Text>}
        style={{ marginTop: 7 }}
      />
    );

    expect(ref.current).not.toBeNull();
    expect(queryByRole('button')).toBeNull();
    expect(getByText('Leading')).toBeTruthy();
    expect(getByText('Trailing')).toBeTruthy();
    expect(style(getByText('Groceries'))).toMatchObject({ color: text.primary });
    expect(style(getByText('Yesterday'))).toMatchObject({ color: text.secondary });
    expect(style(getByTestId('item'))).toMatchObject({ minHeight: 48, marginTop: 7 });
  });

  it('is a button when it can be pressed', async () => {
    const onPress = jest.fn();
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByRole } = await render(
      <ListItem ref={ref} title="Groceries" description="Yesterday" onPress={onPress} />
    );
    const button = getByRole('button', { name: /Groceries.*Yesterday/ });

    await fireEvent.press(button);

    expect(ref.current).not.toBeNull();
    expect(onPress).toHaveBeenCalledWith(expect.objectContaining({ nativeEvent: expect.any(Object) }));
  });

  it('cannot be pressed while disabled, and says so', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText } = await render(
      <ListItem title="Groceries" description="Yesterday" onPress={onPress} disabled />
    );

    await fireEvent.press(getByRole('button'));

    expect(onPress).not.toHaveBeenCalled();
    expect(getByRole('button', { disabled: true })).toBeTruthy();
    expect(style(getByText('Groceries'))).toMatchObject({ color: text.disabled });
    expect(style(getByText('Yesterday'))).toMatchObject({ color: text.disabled });
  });
});
