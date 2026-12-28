import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import OutlineIconButton from '../OutlineIconButton';

const meta = {
  title: 'Buttons/OutlineIconButton',
  component: OutlineIconButton,
  args: { icon: 'Trash', accessibilityLabel: 'Delete', onPress: fn() },
  argTypes: {
    intent: { control: 'select', options: ['primary', 'success', 'danger', 'neutral', 'inverse'] },
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
    icon: { control: 'text' },
  },
} satisfies Meta<typeof OutlineIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
