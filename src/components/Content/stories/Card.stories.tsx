import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import Stack from '../../Layout/Stack';
import Text from '../../Text/Text';
import Card, { CardProps } from '../Card';

function Content(props: CardProps) {
  return (
    <Card {...props}>
      <Text variant="bodyMediumStrong">Savings</Text>
      <Text variant="bodySmall">Updated today</Text>
    </Card>
  );
}

const meta = {
  title: 'Content/Card',
  component: Card,
  argTypes: {
    elevation: { control: 'select', options: [0, 1, 2, 3, 4] },
  },
  render: (args) => <Content {...args} />,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Elevations: Story = {
  render: (args) => (
    <Stack gap={24}>
      {([0, 1, 2, 3, 4] as const).map((elevation) => (
        <Content {...args} key={elevation} elevation={elevation} />
      ))}
    </Stack>
  ),
};
