import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import { useTheme } from '../../../theme';
import Text from '../../Text/Text';
import Box, { BoxProps } from '../Box';

function Example(props: BoxProps) {
  const theme = useTheme();

  return (
    <Box {...props} style={{ backgroundColor: theme.background.subtle }}>
      <Text>Content</Text>
    </Box>
  );
}

const meta = {
  title: 'Layout/Box',
  component: Box,
  render: (args) => <Example {...args} />,
  args: { padding: 16 },
  argTypes: {
    padding: { control: 'select', options: [0, 4, 8, 12, 16, 24, 32, 48] },
  },
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
