import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import Toggle from '../../ControlsToggles/Toggle';
import Tag from '../../Feedback/Tag';
import ArrowChevronRightIcon from '../../../icons/ArrowChevronRightIcon';
import Divider from '../../Layout/Divider';
import Avatar from '../Avatar';
import Card from '../Card';
import ListItem from '../ListItem';

const meta = {
  title: 'Content/ListItem',
  component: ListItem,
  args: { title: 'Groceries', description: 'Yesterday' },
} satisfies Meta<typeof ListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Pressable: Story = { args: { onPress: () => {}, trailing: <ArrowChevronRightIcon /> } };
export const Disabled: Story = { args: { ...Pressable.args, disabled: true } };
export const LongText: Story = {
  args: {
    title: 'A title with too much text to fit on one line of a narrow screen',
    description: 'A description that is long enough to need a second line as well, under the title',
    trailing: <Tag intent="success">Paid</Tag>,
  },
};
export const InACard: Story = {
  render: () => (
    <Card padding={0}>
      <ListItem
        title="Ana Silva"
        description="Owner"
        leading={<Avatar name="Ana Silva" aria-hidden />}
        trailing={<Tag>Admin</Tag>}
      />
      <Divider />
      <ListItem title="Notifications" trailing={<Toggle accessibilityLabel="Notifications" />} />
    </Card>
  ),
};
