import React from 'react';
import { render } from '@testing-library/react-native';

import Radio from '../Radio';
import { themes } from '@pedrohalmeida/astro-tokens/native';

const { light } = themes;

const onSelect = jest.fn();

describe('Radio', () => {
  it('renders correctly when selected', async () => {
    const { getByTestId, getByText } = await render(<Radio label="Radio" onSelect={onSelect} selected />);

    expect(getByTestId('Radio').props.style).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
      })
    );
    expect(getByTestId('Radio.Circle').props.style[0]).toEqual(
      expect.objectContaining({
        width: 18,
        height: 18,
        borderRadius: 18,
        marginRight: 8,
      })
    );
    expect(getByTestId('Radio.Circle').props.style[1]).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderWidth: 5,
        borderColor: light.action.background,
      })
    );
    expect(getByText('Radio').props.style).toEqual(expect.objectContaining({ color: light.text.primary }));
  });

  it('renders correctly when not selected', async () => {
    const { getByTestId, getByText } = await render(
      <Radio testID="MyRadio" label="Radio" onSelect={onSelect} selected={false} />
    );

    expect(getByTestId('MyRadio').props.style).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
      })
    );
    expect(getByTestId('Radio.Circle').props.style[0]).toEqual(
      expect.objectContaining({
        width: 18,
        height: 18,
        borderRadius: 18,
        marginRight: 8,
      })
    );
    expect(getByTestId('Radio.Circle').props.style[1]).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderWidth: 2,
        borderColor: light.border.strong,
      })
    );
    expect(getByText('Radio').props.style).toEqual(expect.objectContaining({ color: light.text.primary }));
  });

  it('renders correctly when disabled', async () => {
    const { getByTestId, getByText } = await render(
      <Radio testID="MyRadio" label="Radio" onSelect={onSelect} selected={false} disabled />
    );

    expect(getByTestId('MyRadio').props.style).toEqual(
      expect.objectContaining({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
      })
    );
    expect(getByTestId('Radio.Circle').props.style[0]).toEqual(
      expect.objectContaining({
        width: 18,
        height: 18,
        borderRadius: 18,
        marginRight: 8,
      })
    );
    expect(getByTestId('Radio.Circle').props.style[1]).toEqual(
      expect.objectContaining({
        backgroundColor: light.background.default,
        borderWidth: 2,
        borderColor: light.border.disabled,
      })
    );
    expect(getByText('Radio').props.style).toEqual(expect.objectContaining({ color: light.text.disabled }));
  });
});
