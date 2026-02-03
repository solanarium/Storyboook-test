import type { FC } from 'react'

import type { NavigableLink } from './interfaces'

interface Props {
  link: NavigableLink
}

export const SideBarLink: FC<Props> = ({ link }) => {
  return (
    <a className="hover:underline cursor-pointer" href={link.url}>
      {link.label}
    </a>
  )
}
