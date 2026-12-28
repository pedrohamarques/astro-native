import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import RadioGroup from '../RadioGroup';

const meta = {
  title: 'Controls/RadioGroup',
  component: RadioGroup,
  args: {
    options: [
      { label: 'Option one', value: 'one' },
      { label: 'Option two', value: 'two' },
    ],
    defaultValue: 'one',
    accessibilityLabel: 'Options',
    onValueChange: fn(),
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Inline: Story = { args: { inline: true } };
