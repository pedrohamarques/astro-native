import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import HeartIcon from '../../../icons/HeartIcon';
import Button from '../Button';

const meta = {
  title: 'Buttons/Button',
  component: Button,
  args: { children: 'Button', onPress: fn() },
  argTypes: {
    variant: { control: 'select', options: ['solid', 'subtle', 'outline', 'ghost', 'link'] },
    intent: { control: 'select', options: ['primary', 'success', 'danger', 'neutral', 'inverse'] },
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {};
export const Subtle: Story = { args: { variant: 'subtle' } };
export const Outline: Story = { args: { variant: 'outline' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Link: Story = { args: { variant: 'link' } };
export const WithIcons: Story = { args: { startIcon: HeartIcon, endIcon: HeartIcon } };
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
