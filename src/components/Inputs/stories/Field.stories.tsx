import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { TextInput } from 'react-native';

import SearchIcon from '../../../icons/SearchIcon';
import Field from '../Field';

const meta = {
  title: 'Inputs/Field',
  component: Field,
  args: { label: 'Card number', children: (props) => <TextInput {...props} /> },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { helperText: 'As printed on the card' } };
export const WithError: Story = { args: { error: 'This field is required', touched: true, startIcon: SearchIcon } };
export const Disabled: Story = { args: { disabled: true } };
