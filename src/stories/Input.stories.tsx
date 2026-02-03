import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from '../components/Input/Input'

const meta = {
  title: 'Input/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    type: 'text',
    clearable: true,
  },
}

export const WithLabel: Story = {
  args: {
    type: 'text',
    clearable: true,
    label: 'Label',
  },
}

export const Clearable: Story = {
  args: {
    type: 'text',
    clearable: false,
  },
}

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
  },
}
