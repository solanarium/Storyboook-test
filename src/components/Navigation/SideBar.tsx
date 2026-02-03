import { type FC } from 'react'

import { classNames } from '../../helpers/classNames'
import type { Link } from './interfaces'
import { SideBarLinks } from './SideBarLinks'

export interface SideBarProps {
  isOpen: boolean
  links: Link[]
  onClose?: () => void
}

export const SideBar: FC<SideBarProps> = ({ isOpen, links, onClose }) => {
  return (
    <div>
      {isOpen && (
        <button className="fixed inset-0 z-40 bg-black/40" onClick={onClose}>
          <span className="sr-only">background</span>
        </button>
      )}

      {isOpen && (
        <aside
          className={classNames(
            'fixed top-0 right-0 z-50 h-full w-80 bg-white transform transition-transform duration-300 ease-in-out',
            isOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <nav className="h-full overflow-y-auto p-4">
            <SideBarLinks links={links} />
          </nav>
        </aside>
      )}
    </div>
  )
}
