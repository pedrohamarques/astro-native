import React from 'react';
import { AccessibilityInfo, Animated } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import Toggle from '../ControlsToggles/Toggle';
import TextInput from '../Inputs/TextInput';

const preferReducedMotion = (reduced: boolean) =>
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(reduced);

afterEach(() => jest.restoreAllMocks());

describe.each([
  ['Toggle', async () => <Toggle accessibilityLabel="Wifi" />, 'switch'],
  ['the input label', async () => <TextInput label="Name" />, 'focus'],
] as const)('%s', (_, component, interaction) => {
  async function interact(reduced: boolean) {
    preferReducedMotion(reduced);
    const timing = jest.spyOn(Animated, 'timing');
    const screen = await render(await component());

    if (interaction === 'switch') await fireEvent.press(screen.getByRole('switch'));
    else await fireEvent(screen.getByTestId('TextInput.Input'), 'focus', { nativeEvent: {} });
    await act(async () => {});

    return timing;
  }

  it('moves with an animation', async () => {
    expect(await interact(false)).toHaveBeenCalled();
  });

  it('moves at once when the system asks for reduced motion', async () => {
    expect(await interact(true)).not.toHaveBeenCalled();
  });
});
