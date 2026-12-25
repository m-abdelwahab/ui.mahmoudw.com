import { FAMILY_IDS } from './families'

export interface NavItem {
  id: string
  label: string
  path: string
  /** Present when the page is a DECISIONS family. */
  family?: string
}

export interface NavGroup {
  id: string
  label: string
  items: NavItem[]
}

const family = (name: string): NavItem => ({
  id: FAMILY_IDS[name],
  label: name,
  path: `/${FAMILY_IDS[name]}`,
  family: name,
})

const extra = (id: string, label: string, path = `/${id}`): NavItem => ({
  id,
  label,
  path,
})

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'overview',
    label: 'Overview',
    items: [extra('overview', 'Overview', '/')],
  },
  {
    id: 'foundations',
    label: 'Foundations',
    items: [
      extra('principles', 'Principles'),
      extra('colours', 'Colours'),
      extra('radius', 'Radius'),
      extra('typography', 'Typography'),
      extra('spacing', 'Spacing'),
      extra('elevation', 'Elevation'),
      extra('motion', 'Motion'),
      extra('icons', 'Icons'),
      extra('accessibility', 'Accessibility'),
      extra('data-visualisation', 'Data visualisation'),
      extra('content-and-writing', 'Content and writing'),
      extra('theming', 'Theming'),
    ],
  },
  {
    id: 'actions',
    label: 'Actions',
    items: [
      family('Button'),
      family('Button group / split button'),
      family('Text link'),
      family('Toggle / segmented control'),
      family('Accordion, collapsible'),
    ],
  },
  {
    id: 'inputs',
    label: 'Inputs',
    items: [
      family('Text input'),
      family('Textarea'),
      family('Field and label'),
      family('Select'),
      family('Combobox / picker'),
      family('One-time code input'),
      family('File picker / attachment'),
      family('Calendar / date picker'),
      family('Slider'),
      family('Stepper'),
      family('Stepper animation'),
      family('Switch'),
      family('Radio'),
      family('Checkbox'),
      family('Signature pad'),
    ],
  },
  {
    id: 'selection',
    label: 'Selection',
    items: [family('Bulk selection bar'), family('Filter chip')],
  },
  {
    id: 'overlays',
    label: 'Overlays',
    items: [
      family('Dialog'),
      family('Confirm / alert dialog'),
      family('Sheet / drawer'),
      family('Popover'),
      family('Hover card'),
      family('Tooltip'),
    ],
  },
  {
    id: 'menus',
    label: 'Menus & command',
    items: [
      family('Menu'),
      family('Context menu'),
      family('Command palette'),
    ],
  },
  {
    id: 'navigation',
    label: 'Navigation',
    items: [
      family('Breadcrumb / page header'),
      family('Navigation menu'),
      family('Pagination'),
      family('Tabs'),
      family('Inbox'),
    ],
  },
  {
    id: 'feedback',
    label: 'Feedback',
    items: [
      family('Alert'),
      family('Announcement'),
      family('Cookie consent'),
      family('Toast'),
      family('Progress'),
      family('Spinner'),
    ],
  },
  {
    id: 'data',
    label: 'Data display',
    items: [
      family('Activity heatmap'),
      family('Avatar'),
      family('Badge / tag / chip'),
      family('Board / kanban'),
      family('Carousel'),
      family('Chart'),
      family('Countdown'),
      family('Image compare'),
      family('Image gallery'),
      family('Keycap'),
      family('Lightbox'),
      family('List row'),
      family('Marker'),
      family('Status / priority glyphs, identifier text'),
      family('Table'),
      family('Empty state'),
      family('Skeleton'),
      family('QR code'),
    ],
  },
  {
    id: 'records',
    label: 'Records & app',
    items: [
      family('App shell'),
      family('Card'),
      family('Record / issue detail'),
      family('Settings'),
      family('Chat / AI messages'),
      family('Questionnaire'),
      family('View / display options'),
    ],
  },
  {
    id: 'layout',
    label: 'Layout',
    items: [family('Layout utilities'), family('Separator')],
  },
  {
    id: 'content',
    label: 'Content',
    items: [
      family('Long-form prose'),
      family('Code block'),
      family('Mermaid diagrams'),
      family('Tweet card'),
      extra('ai-inline', 'AI inline'),
      extra('image-generation', 'Image generation'),
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    items: [family('Workflow builder'), family('Reminders')],
  },
  {
    id: 'media',
    label: 'Media',
    items: [family('Video player'), family('Audio player')],
  },
  {
    id: 'scene',
    label: 'Scene',
    items: [family('Reticle'), family('Joystick')],
  },
]

export const ALL_PAGES = NAV_GROUPS.flatMap((group) => group.items)

export const PAGE_BY_ID = new Map(ALL_PAGES.map((item) => [item.id, item]))
