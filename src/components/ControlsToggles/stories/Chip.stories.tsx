import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import HeartIcon from '../../../icons/HeartIcon';
import Chip from '../Chip';

const meta = {
  title: 'Controls/Chip',
  component: Chip,
  args: { children: 'Chip', onValueChange: fn() },
  argTypes: {
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: true } };
export const WithIcon: Story = { args: { icon: HeartIcon } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledSelected: Story = { args: { disabled: true, defaultValue: true } };
