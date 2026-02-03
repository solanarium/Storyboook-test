import type { FC } from 'react'

import { Accordion } from './Accordion'
import type { Link } from './interfaces'
import { SideBarLink } from './SideBarLink'

interface Props {
  links: Link[]
}

export const SideBarLinks: FC<Props> = ({ links }) => {
  return (
    <ul>
      {links.map((link, i) => {
        return (
          // static content(key prop)
          <li key={i}>
            {'url' in link ? (
              <SideBarLink link={link} />
            ) : (
              <Accordion link={link} />
            )}
          </li>
        )
      })}
    </ul>
  )
}
