import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import CheckboxGroup from '../CheckboxGroup';

const meta = {
  title: 'Controls/CheckboxGroup',
  component: CheckboxGroup,
  args: {
    accessibilityLabel: 'Contact me by',
    options: [
      { label: 'Email', value: 'email' },
      { label: 'Phone', value: 'phone' },
      { label: 'Post', value: 'post', disabled: true },
    ],
    defaultValue: ['email'],
    onValueChange: fn(),
  },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Inline: Story = { args: { inline: true } };
