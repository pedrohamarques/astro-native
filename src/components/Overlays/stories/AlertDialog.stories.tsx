import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React, { useState } from 'react';

import Button from '../../Buttons/Button';
import AlertDialog, { AlertDialogProps } from '../AlertDialog';

function Example({ visible: startsOpen, ...props }: AlertDialogProps) {
  const [visible, setVisible] = useState(startsOpen);
  const close = () => setVisible(false);

  return (
    <>
      <Button variant="outline" intent="danger" onPress={() => setVisible(true)}>
        Delete file
      </Button>
      <AlertDialog {...props} visible={visible} onConfirm={close} onCancel={close} />
    </>
  );
}

const meta = {
  title: 'Overlays/AlertDialog',
  component: AlertDialog,
  args: {
    visible: false,
    title: 'Delete file?',
    confirmLabel: 'Delete',
    intent: 'danger',
    loading: false,
    children: 'The file is removed from all your devices. This cannot be undone.',
    onConfirm: () => {},
    onCancel: () => {},
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { visible: true } };
export const Primary: Story = {
  args: { visible: true, title: 'Sign out?', confirmLabel: 'Sign out', intent: 'primary', children: undefined },
};
