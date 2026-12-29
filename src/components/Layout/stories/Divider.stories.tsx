import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import { useTheme } from '../../../theme';
import Text from '../../Text/Text';
import Divider, { DividerProps } from '../Divider';
import Stack from '../Stack';

function Example(props: DividerProps) {
  const theme = useTheme();
  const color = props.inverse ? theme.text.inverse : theme.text.primary;

  return (
    <Stack
      direction={props.orientation === 'vertical' ? 'row' : 'column'}
      gap={12}
      padding={12}
      style={{ backgroundColor: props.inverse ? theme.background.inverse : theme.background.default }}
    >
      <Text color={color}>Before</Text>
      <Divider {...props} />
      <Text color={color}>After</Text>
    </Stack>
  );
}

const meta = {
  title: 'Layout/Divider',
  component: Divider,
  render: (args) => <Example {...args} />,
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    thickness: { control: 'select', options: [1, 2, 4, 8] },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' } };
export const Inverse: Story = { args: { inverse: true } };
