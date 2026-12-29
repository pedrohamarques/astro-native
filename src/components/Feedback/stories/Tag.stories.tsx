import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import HeartIcon from '../../../icons/HeartIcon';
import Stack from '../../Layout/Stack';
import type { StatusIntent } from '../status';
import Tag, { TagProps } from '../Tag';

const intents: StatusIntent[] = ['neutral', 'info', 'success', 'warning', 'danger', 'inverse'];

function AllIntents(props: TagProps) {
  return (
    <Stack direction="row" gap={8} wrap>
      {intents.map((intent) => (
        <Tag {...props} key={intent} intent={intent}>
          {intent}
        </Tag>
      ))}
    </Stack>
  );
}

const meta = {
  title: 'Feedback/Tag',
  component: Tag,
  args: { children: 'Tag' },
  argTypes: {
    intent: { control: 'select', options: intents },
    variant: { control: 'select', options: ['subtle', 'solid'] },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Subtle: Story = { render: (args) => <AllIntents {...args} /> };
export const Solid: Story = { args: { variant: 'solid' }, render: (args) => <AllIntents {...args} /> };
export const WithIcon: Story = { args: { icon: HeartIcon } };
export const LongText: Story = { args: { children: 'A tag with a text too long to fit on one line' } };
