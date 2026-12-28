import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import Tabs from '../Tabs';

const meta = {
  title: 'Controls/Tabs',
  component: Tabs,
  args: {
    items: [
      { label: 'First', value: 'first', icon: 'House' },
      { label: 'Second', value: 'second' },
      { label: 'Disabled', value: 'disabled', disabled: true },
    ],
    onChange: fn(),
  },
  argTypes: { size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const BorderBottom: Story = { args: { borderBottom: true } };
export const Disabled: Story = { args: { disabled: true } };
