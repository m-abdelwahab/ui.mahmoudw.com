import { DOC_PAGES } from './pages'

export interface NavItem {
  id: string
  label: string
  path: string
  /** Present when the page is a component family page. */
  family?: string
}

export interface NavGroup {
  id: string
  label: string
  items: NavItem[]
}

const page = (id: string): NavItem => {
  const doc = DOC_PAGES.find((item) => item.id === id)
  if (!doc) throw new Error(`Unknown docs page: ${id}`)
  return { id: doc.id, label: doc.label, path: `/${doc.id}`, family: doc.id }
}

/** Components are listed alphabetically, like shadcn's docs sidebar. */
const COMPONENT_ITEMS: NavItem[] = [...DOC_PAGES]
  .sort((a, b) => a.label.localeCompare(b.label))
  .map((doc) => page(doc.id))

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'sections',
    label: 'Sections',
    items: [
      { id: 'overview', label: 'Overview', path: '/' },
      { id: 'foundations', label: 'Foundations', path: '/foundations' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    items: COMPONENT_ITEMS,
  },
]

export const ALL_PAGES = NAV_GROUPS.flatMap((group) => group.items)
