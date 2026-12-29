import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import TrashIcon from '../../../icons/TrashIcon';
import IconButton from '../IconButton';

const meta = {
  title: 'Buttons/IconButton',
  component: IconButton,
  args: { icon: TrashIcon, accessibilityLabel: 'Delete', onPress: fn() },
  argTypes: {
    variant: { control: 'select', options: ['solid', 'subtle', 'outline', 'ghost'] },
    intent: { control: 'select', options: ['primary', 'success', 'danger', 'neutral', 'inverse'] },
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {};
export const Subtle: Story = { args: { variant: 'subtle' } };
export const Outline: Story = { args: { variant: 'outline' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
