export interface NavigableLink {
  label: string
  url: string
}

export interface NestedLink {
  label: string
  links: Link[]
}

export type Link = NavigableLink | NestedLink
