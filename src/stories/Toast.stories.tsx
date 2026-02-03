import type { Meta, StoryObj } from '@storybook/react-vite'
import { type FC } from 'react'

import { Toaster } from '../components/Feedback/Toaster'
import { type Toast, useToaster } from '../context/ToastContext'

interface Props {
  type: keyof Toast
  duration?: number
  closable?: boolean
  message: string
}

const ToastTrigger: FC<Props> = ({ type, duration, closable, message }) => {
  const toast = useToaster()

  return (
    <div className="flex items-center justify-center min-h-screen">
      <button
        className="m-4 bg-slate-900 hover:bg-slate-700 cursor-pointer px-4 py-2 text-white rounded-lg"
        onClick={() => {
          toast[type](message, { duration, closable })
        }}
      >
        Click
      </button>
    </div>
  )
}

const meta = {
  title: 'Feedback/Toast',
  component: ToastTrigger,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'warning', 'error', 'info'],
    },
    duration: {
      control: 'number',
    },
    closable: {
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => {
      return (
        <Toaster>
          <Story />
        </Toaster>
      )
    },
  ],
} satisfies Meta<typeof ToastTrigger>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {
  args: {
    type: 'success',
    message: 'You created toast successfully',
  },
}

export const Error: Story = {
  args: {
    message: 'Something went wrong',
    type: 'error',
  },
}

export const Info: Story = {
  args: {
    message: 'This is an informational message',
    type: 'info',
  },
}

export const Warning: Story = {
  args: {
    message: 'Be careful with this action',
    type: 'warning',
  },
}

export const ShortDuration: Story = {
  args: {
    message: 'This toast disappears quickly',
    duration: 1000,
    type: 'info',
  },
}

export const Closable: Story = {
  args: {
    type: 'success',
    message: 'You can close this toast manually',
    closable: true,
  },
}
