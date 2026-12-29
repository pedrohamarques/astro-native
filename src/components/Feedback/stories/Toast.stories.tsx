import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import Button from '../../Buttons/Button';
import Stack from '../../Layout/Stack';
import Toast, { ToastProps } from '../Toast';
import { ToastProvider, useToast } from '../ToastProvider';

const intents = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  args: { message: 'Transfer sent', intent: 'neutral' },
  argTypes: {
    intent: { control: 'select', options: intents },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Intents: Story = {
  render: (args) => (
    <Stack gap={12}>
      {intents.map((intent) => (
        <Toast {...args} key={intent} intent={intent} onDismiss={() => {}} />
      ))}
      <Toast message="Conversation archived" action={{ label: 'Undo', onPress: () => {} }} onDismiss={() => {}} />
    </Stack>
  ),
};

function Trigger({ message, intent }: ToastProps) {
  const toast = useToast();

  return (
    <Stack gap={12}>
      <Button onPress={() => toast.show({ message, intent })}>Show toast</Button>
      <Button
        variant="outline"
        onPress={() => toast.show({ message, intent, action: { label: 'Undo', onPress: () => {} } })}
      >
        Show toast with action
      </Button>
    </Stack>
  );
}

export const Provider: Story = {
  render: (args) => (
    <ToastProvider>
      <Trigger {...args} />
    </ToastProvider>
  ),
};
