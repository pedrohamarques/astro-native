import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import ArchiveIcon from '../../../icons/ArchiveIcon';
import MenuIcon from '../../../icons/MenuIcon';
import TrashIcon from '../../../icons/TrashIcon';
import IconButton from '../../Buttons/IconButton';
import Header from '../Header';

const action = (icon: typeof MenuIcon, name: string) => (
  <IconButton icon={icon} variant="ghost" intent="neutral" size="small" accessibilityLabel={name} />
);

const meta = {
  title: 'Navigation/Header',
  component: Header,
  args: { title: 'Settings' },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Back: Story = { args: { onBack: () => {} } };
export const Actions: Story = {
  args: {
    title: 'Conversations with the whole support team',
    subtitle: '3 unread messages',
    leading: action(MenuIcon, 'Menu'),
    trailing: (
      <>
        {action(ArchiveIcon, 'Archive')}
        {action(TrashIcon, 'Delete')}
      </>
    ),
  },
};
