import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { SideBar, type SideBarProps } from '../components/Navigation/SideBar'

const meta = {
  title: 'Navigation/SideBar',
  component: SideBar,
} satisfies Meta<typeof SideBar>

export default meta
type Story = StoryObj<typeof meta>

const SidebarStoryWrapper = (args: Omit<SideBarProps, 'onClose'>) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="h-screen">
      <button
        onClick={() => setIsOpen(true)}
        className="m-4 rounded bg-black px-4 py-2 text-white"
      >
        Open Sidebar
      </button>

      {isOpen && <SideBar {...args} onClose={() => setIsOpen(false)} />}
    </div>
  )
}

export const Primary: Story = {
  args: {
    isOpen: true,
    links: [
      {
        label: 'Dashboard',
        url: '/dashboard',
      },
      {
        label: 'Users',
        links: [
          { label: 'All Users', url: '/users' },
          { label: 'Create User', url: '/users/create' },
        ],
      },
      {
        label: 'Projects',
        links: [
          { label: 'All Projects', url: '/projects' },
          { label: 'Archived Projects', url: '/projects/archived' },
        ],
      },
      {
        label: 'Settings',
        links: [
          { label: 'Profile', url: '/settings/profile' },
          { label: 'Account', url: '/settings/account' },
        ],
      },
      {
        label: 'Help',
        url: '/help',
      },
      {
        label: 'Logout',
        url: '/logout',
      },
    ],
  },
  render: (args) => <SidebarStoryWrapper {...args} />,
}

export const Secondary: Story = {
  args: {
    isOpen: true,
    links: [
      {
        label: 'Dashboard',
        url: '/dashboard',
      },
      {
        label: 'Users',
        links: [
          { label: 'All Users', url: '/users' },
          {
            label: 'User Management',
            links: [
              { label: 'Create User', url: '/users/create' },
              { label: 'User Roles', url: '/users/roles' },
              { label: 'Permissions', url: '/users/permissions' },
            ],
          },
          { label: 'Create User', url: '/users/create' },
          { label: 'User Roles', url: '/users/roles' },
        ],
      },
      {
        label: 'Projects',
        links: [
          { label: 'All Projects', url: '/projects' },
          { label: 'Create Project', url: '/projects/create' },
          { label: 'Archived', url: '/projects/archived' },
        ],
      },
      {
        label: 'Settings',
        links: [
          {
            label: 'General',
            links: [
              { label: 'Profile', url: '/settings/profile' },
              { label: 'Account', url: '/settings/account' },
              { label: 'Language', url: '/settings/language' },
            ],
          },
          {
            label: 'Security',
            links: [
              { label: 'Change Password', url: '/settings/security/password' },
              { label: 'Two-Factor Auth', url: '/settings/security/2fa' },
              { label: 'Sessions', url: '/settings/security/sessions' },
            ],
          },
          { label: 'Profile', url: '/settings/profile' },
          { label: 'Account', url: '/settings/account' },
          { label: 'Billing', url: '/settings/billing' },
        ],
      },
      {
        label: 'Help',
        url: '/help',
      },
      {
        label: 'Logout',
        url: '/logout',
      },
    ],
  },
  render: (args) => <SidebarStoryWrapper {...args} />,
}
