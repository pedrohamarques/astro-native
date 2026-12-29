import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import Badge from '../Badge';

const meta = {
  title: 'Feedback/Badge',
  component: Badge,
  args: { count: 3 },
  argTypes: {
    intent: { control: 'select', options: ['neutral', 'info', 'success', 'warning', 'danger', 'inverse'] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Count: Story = {};
export const Overflow: Story = { args: { count: 120 } };
export const Dot: Story = { args: { count: undefined, accessibilityLabel: 'New' } };
