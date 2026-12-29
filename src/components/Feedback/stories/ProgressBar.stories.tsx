import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import ProgressBar from '../ProgressBar';

const meta = {
  title: 'Feedback/ProgressBar',
  component: ProgressBar,
  args: { value: 40, accessibilityLabel: 'Upload' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Labelled: Story = { args: { label: 'Uploading photos', showValue: true, accessibilityLabel: undefined } };
export const Empty: Story = { args: { value: 0 } };
export const Complete: Story = { args: { value: 100, showValue: true } };
