import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React, { useState } from 'react';

import Button from '../../Buttons/Button';
import ListItem from '../../Content/ListItem';
import BottomSheet, { BottomSheetProps } from '../BottomSheet';

function Example({ visible: startsOpen, ...props }: BottomSheetProps) {
  const [visible, setVisible] = useState(startsOpen);
  const close = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>Open bottom sheet</Button>
      <BottomSheet {...props} visible={visible} onClose={close}>
        <ListItem title="Copy link" onPress={close} />
        <ListItem title="Send by email" onPress={close} />
        <ListItem title="Download" onPress={close} />
      </BottomSheet>
    </>
  );
}

const meta = {
  title: 'Overlays/BottomSheet',
  component: BottomSheet,
  args: { visible: false, title: 'Share', dismissible: true },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { visible: true } };
