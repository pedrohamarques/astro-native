import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { userEvent, within } from 'storybook/test';

import AdditionalIcon from '../../../icons/AdditionalIcon';
import ArchiveIcon from '../../../icons/ArchiveIcon';
import TrashIcon from '../../../icons/TrashIcon';
import IconButton from '../../Buttons/IconButton';
import Menu, { MenuProps } from '../Menu';

const meta = {
  title: 'Overlays/Menu',
  component: Menu,
  args: {
    placement: 'bottom',
    trigger: <IconButton icon={AdditionalIcon} accessibilityLabel="More" />,
    children: null,
  },
  render: (args: MenuProps) => (
    <Menu {...args}>
      <Menu.Item icon={ArchiveIcon}>Archive</Menu.Item>
      <Menu.Item disabled>Duplicate</Menu.Item>
      <Menu.Item icon={TrashIcon} intent="danger">
        Delete
      </Menu.Item>
    </Menu>
  ),
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

const open: Story['play'] = async ({ canvasElement }) => {
  await userEvent.click(within(canvasElement).getByRole('button', { name: 'More' }));
};

export const Default: Story = {};
/** On a narrow screen */
export const Sheet: Story = { play: open };
/** On a wide screen */
export const Popover: Story = { play: open };
