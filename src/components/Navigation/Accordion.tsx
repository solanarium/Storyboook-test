import { ChevronRight } from 'lucide-react'
import { type FC, useState } from 'react'

import { classNames } from '../../helpers/classNames'
import type { NestedLink } from './interfaces'
import { SideBarLinks } from './SideBarLinks'

export interface Props {
  link: NestedLink
}

export const Accordion: FC<Props> = ({ link }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <details open={isOpen}>
        <summary
          className="list-none cursor-pointer relative"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <ChevronRight
            size={20}
            className={classNames(
              'absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-300',
              isOpen && 'rotate-90',
            )}
          />
          <span className="pl-5">{link.label}</span>
        </summary>
      </details>
      <div
        role="definition"
        className={classNames(
          'grid grid-rows-[0fr] transition-all duration-300',
          isOpen && 'grid-rows-[1fr]',
        )}
      >
        <div className="overflow-hidden px-3">
          <SideBarLinks links={link.links} />
        </div>
      </div>
    </div>
  )
}
