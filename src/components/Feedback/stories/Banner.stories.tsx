import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import Stack from '../../Layout/Stack';
import Banner from '../Banner';

const intents = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

const meta = {
  title: 'Feedback/Banner',
  component: Banner,
  args: { children: 'Your statement for March is ready.', intent: 'info' },
  argTypes: {
    intent: { control: 'select', options: intents },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Intents: Story = {
  render: (args) => (
    <Stack gap={12}>
      {intents.map((intent) => (
        <Banner {...args} key={intent} intent={intent} />
      ))}
    </Stack>
  ),
};
export const WithActions: Story = {
  args: {
    intent: 'danger',
    title: 'Payment failed',
    children: 'Your card was declined. Update it to keep your plan.',
    action: { label: 'Update card', onPress: () => {} },
    onDismiss: () => {},
  },
};
