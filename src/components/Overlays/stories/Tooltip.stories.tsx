import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import ArchiveIcon from '../../../icons/ArchiveIcon';
import IconButton from '../../Buttons/IconButton';
import Box from '../../Layout/Box';
import Tooltip from '../Tooltip';

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  args: {
    label: 'Move to archive',
    placement: 'top',
    children: <IconButton icon={ArchiveIcon} accessibilityLabel="Archive" />,
  },
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'start', 'end'] },
  },
  render: (args) => (
    <Box padding={64}>
      <Tooltip {...args} />
    </Box>
  ),
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
