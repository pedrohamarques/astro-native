import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React, { useState } from 'react';

import Button from '../../Buttons/Button';
import Text from '../../Text/Text';
import Modal, { ModalProps } from '../Modal';

function Example({ visible: startsOpen, ...props }: ModalProps) {
  const [visible, setVisible] = useState(startsOpen);
  const close = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>Open modal</Button>
      <Modal
        {...props}
        visible={visible}
        onClose={close}
        footer={
          <>
            <Button intent="danger" onPress={close}>
              Delete
            </Button>
            <Button variant="ghost" intent="neutral" onPress={close}>
              Cancel
            </Button>
          </>
        }
      >
        <Text>The file is removed from all your devices. This cannot be undone.</Text>
      </Modal>
    </>
  );
}

const meta = {
  title: 'Overlays/Modal',
  component: Modal,
  args: { visible: false, title: 'Delete file?', dismissible: true },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { visible: true } };
export const MustChoose: Story = { args: { visible: true, dismissible: false } };
