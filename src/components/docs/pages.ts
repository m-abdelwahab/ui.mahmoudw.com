/**
 * The documentation catalog: one route per consolidated page. Each page folds
 * several related component families together as sections; `demo` names the
 * file in ./demos (without extension) that renders that section.
 */
export interface PageSection {
  /** Old family id — also the section anchor and the key component-pages maps from. */
  id: string
  title: string
  demo?: string
  note?: string
}

export interface DocPage {
  id: string
  label: string
  /** One of the original category labels used for the States/Tokens reference blocks. */
  category: string
  description?: string
  sections: PageSection[]
}

export const DOC_PAGES: DocPage[] = [
  // Actions & overlays
  {
    id: 'button',
    label: 'Button',
    category: 'Actions',
    description: 'Buttons, icon buttons, grouped and split actions, and text links.',
    sections: [
      {
        id: 'button',
        title: 'Button',
        demo: 'button',
        note: 'Includes the icon-only sizes and the IconButton alias.',
      },
      { id: 'button-group', title: 'Button group / split button', demo: 'button-group' },
      { id: 'link', title: 'Text link', demo: 'link' },
    ],
  },
  {
    id: 'toggle',
    label: 'Toggle & disclosure',
    category: 'Actions',
    description: 'Toggle buttons, segmented controls, accordions and collapsible regions.',
    sections: [
      { id: 'toggle', title: 'Toggle / segmented control', demo: 'toggle' },
      { id: 'disclosure', title: 'Accordion, collapsible', demo: 'disclosure' },
    ],
  },
  {
    id: 'dialog',
    label: 'Dialog & modal',
    category: 'Overlays',
    description: 'Modal surfaces: dialog, confirm dialog and the sheet drawer.',
    sections: [
      { id: 'dialog', title: 'Dialog', demo: 'dialog' },
      { id: 'confirm', title: 'Confirm / alert dialog', demo: 'confirm' },
      { id: 'sheet', title: 'Sheet / drawer', demo: 'sheet' },
    ],
  },
  {
    id: 'popover',
    label: 'Popover & tooltip',
    category: 'Overlays',
    description: 'Non-modal floating surfaces: popover, hover card and tooltip.',
    sections: [
      { id: 'popover', title: 'Popover', demo: 'popover' },
      { id: 'hover-card', title: 'Hover card', demo: 'hover-card' },
      { id: 'tooltip', title: 'Tooltip', demo: 'tooltip' },
    ],
  },

  // Inputs & selection
  {
    id: 'fields',
    label: 'Fields',
    category: 'Inputs',
    description: 'Text entry, field composition, one-time codes, attachments and signatures.',
    sections: [
      { id: 'text-input', title: 'Text input', demo: 'text-input' },
      { id: 'textarea', title: 'Textarea', demo: 'textarea' },
      { id: 'field', title: 'Field and label', demo: 'field' },
      { id: 'otp', title: 'One-time code input', demo: 'otp' },
      { id: 'file-picker', title: 'File picker / attachment', demo: 'file-picker' },
      { id: 'signature', title: 'Signature pad', demo: 'signature' },
    ],
  },
  {
    id: 'pickers',
    label: 'Pickers',
    category: 'Inputs',
    description: 'Select, combobox and the calendar / date picker.',
    sections: [
      { id: 'select', title: 'Select', demo: 'select' },
      { id: 'combobox', title: 'Combobox / picker', demo: 'combobox' },
      { id: 'date-picker', title: 'Calendar / date picker', demo: 'date-picker' },
    ],
  },
  {
    id: 'controls',
    label: 'Controls',
    category: 'Inputs',
    description: 'Value controls: sliders, steppers, switches, radios and checkboxes.',
    sections: [
      { id: 'slider', title: 'Slider', demo: 'slider' },
      { id: 'stepper', title: 'Stepper', demo: 'stepper' },
      { id: 'stepper-animation', title: 'Stepper animation', demo: 'stepper-animation' },
      { id: 'switch', title: 'Switch', demo: 'switch' },
      { id: 'radio', title: 'Radio', demo: 'radio' },
      { id: 'checkbox', title: 'Checkbox', demo: 'checkbox' },
    ],
  },
  {
    id: 'selection',
    label: 'Selection',
    category: 'Selection',
    description: 'Bulk selection and filtering.',
    sections: [
      { id: 'selection-bar', title: 'Bulk selection bar', demo: 'selection-bar' },
      { id: 'filter-chip', title: 'Filter chip', demo: 'filter-chip' },
    ],
  },

  // Menus & navigation
  {
    id: 'menu',
    label: 'Menu & command',
    category: 'Menus & command',
    description: 'Dropdown menus, context menus and the command palette.',
    sections: [
      { id: 'menu', title: 'Menu', demo: 'menu' },
      { id: 'context-menu', title: 'Context menu', demo: 'context-menu' },
      { id: 'command', title: 'Command palette', demo: 'command' },
    ],
  },
  {
    id: 'navigation',
    label: 'Navigation',
    category: 'Navigation',
    description: 'Wayfinding and navigation chrome.',
    sections: [
      { id: 'breadcrumb', title: 'Breadcrumb / page header', demo: 'breadcrumb' },
      { id: 'nav-menu', title: 'Navigation menu', demo: 'nav-menu' },
      { id: 'pagination', title: 'Pagination', demo: 'pagination' },
      { id: 'tabs', title: 'Tabs', demo: 'tabs' },
    ],
  },

  // Feedback
  {
    id: 'notifications',
    label: 'Notifications',
    category: 'Feedback',
    description: 'Alerts, announcements, cookie consent and toasts.',
    sections: [
      { id: 'alert', title: 'Alert', demo: 'alert' },
      { id: 'announcement', title: 'Announcement', demo: 'announcement' },
      { id: 'cookie-consent', title: 'Cookie consent', demo: 'cookie-consent' },
      { id: 'toast', title: 'Toast', demo: 'toast' },
    ],
  },
  {
    id: 'loading',
    label: 'Loading',
    category: 'Feedback',
    description: 'Progress, spinners and skeletons.',
    sections: [
      { id: 'progress', title: 'Progress', demo: 'progress' },
      { id: 'spinner', title: 'Spinner', demo: 'spinner' },
      { id: 'skeleton', title: 'Skeleton', demo: 'skeleton' },
    ],
  },

  // Data display
  {
    id: 'labels',
    label: 'Labels & identity',
    category: 'Data display',
    description: 'Small identity and metadata pieces: badges, avatars, markers and keycaps.',
    sections: [
      { id: 'badge', title: 'Badge / tag / chip', demo: 'badge' },
      { id: 'avatar', title: 'Avatar', demo: 'avatar' },
      { id: 'marker', title: 'Marker', demo: 'marker' },
      { id: 'keycap', title: 'Keycap', demo: 'keycap' },
    ],
  },
  {
    id: 'lists',
    label: 'Lists & tables',
    category: 'Data display',
    description: 'Rows, tables, status glyphs and empty states.',
    sections: [
      { id: 'table', title: 'Table', demo: 'table' },
      { id: 'list-row', title: 'List row', demo: 'list-row' },
      { id: 'status-glyph', title: 'Status / priority glyphs, identifier text', demo: 'status-glyph' },
      { id: 'empty', title: 'Empty state', demo: 'empty' },
    ],
  },
  {
    id: 'charts',
    label: 'Charts',
    category: 'Data display',
    description: 'Chart primitives and the activity heatmap.',
    sections: [
      { id: 'chart', title: 'Chart', demo: 'chart' },
      { id: 'activity-heatmap', title: 'Activity heatmap', demo: 'activity-heatmap' },
    ],
  },
  {
    id: 'media-viewer',
    label: 'Media viewer',
    category: 'Data display',
    description: 'Image gallery, image compare, lightbox and carousel.',
    sections: [
      { id: 'image-gallery', title: 'Image gallery', demo: 'image-gallery' },
      { id: 'image-compare', title: 'Image compare', demo: 'image-compare' },
      { id: 'lightbox', title: 'Lightbox', demo: 'lightbox' },
      { id: 'carousel', title: 'Carousel', demo: 'carousel' },
    ],
  },
  {
    id: 'display-utils',
    label: 'Display utilities',
    category: 'Data display',
    description: 'QR codes and countdowns.',
    sections: [
      { id: 'qr-code', title: 'QR code', demo: 'qr-code' },
      { id: 'countdown', title: 'Countdown', demo: 'countdown' },
    ],
  },

  // App, content & media
  {
    id: 'shell',
    label: 'Shell & layout',
    category: 'Records & app',
    description: 'App frame, cards and layout primitives.',
    sections: [
      { id: 'shell', title: 'App shell', demo: 'shell' },
      { id: 'card', title: 'Card', demo: 'card' },
      { id: 'layout-utils', title: 'Layout utilities', demo: 'layout-utils' },
      { id: 'separator', title: 'Separator', demo: 'separator' },
    ],
  },
  {
    id: 'board',
    label: 'Board & inbox',
    category: 'Records & app',
    description: 'Kanban columns and the inbox split view.',
    sections: [
      { id: 'board', title: 'Board / kanban', demo: 'board' },
      { id: 'inbox', title: 'Inbox', demo: 'inbox' },
    ],
  },
  {
    id: 'record-page',
    label: 'Record page',
    category: 'Records & app',
    description: 'Record detail, settings and display options.',
    sections: [
      { id: 'record-page', title: 'Record / issue detail', demo: 'record-page' },
      { id: 'settings', title: 'Settings', demo: 'settings' },
      { id: 'view-options', title: 'View / display options', demo: 'view-options' },
    ],
  },
  {
    id: 'workflow',
    label: 'Workflow & reminders',
    category: 'Automation',
    description: 'Workflow builder and reminders.',
    sections: [
      { id: 'workflow', title: 'Workflow builder', demo: 'workflow' },
      { id: 'reminders', title: 'Reminders', demo: 'reminders' },
    ],
  },
  {
    id: 'chat',
    label: 'Chat & AI',
    category: 'Records & app',
    description: 'Chat messages, inline AI editing and image generation.',
    sections: [
      { id: 'chat', title: 'Chat / AI messages', demo: 'chat' },
      {
        id: 'ai-inline',
        title: 'AI inline',
        demo: 'ai-inline',
        note: 'The bubble-menu composer and preview panel: edit or ask about a selection, review a word-level diff, then replace, insert, copy, retry or discard. Local deterministic rules, streamed word by word and labelled “Sample AI”.',
      },
      {
        id: 'image-generation',
        title: 'Image generation',
        demo: 'image-generation',
        note: 'The /image slash card: prompt, halftone forming field with stage and progress, a deterministic local SVG result, retry and insert. No model or network call.',
      },
    ],
  },
  {
    id: 'questionnaire',
    label: 'Questionnaire',
    category: 'Records & app',
    description: 'Multi-step questionnaire with progress, layouts and summary.',
    sections: [{ id: 'questionnaire', title: 'Questionnaire', demo: 'questionnaire' }],
  },
  {
    id: 'prose',
    label: 'Prose & embeds',
    category: 'Content',
    description: 'Long-form prose and the tweet card.',
    sections: [
      { id: 'prose', title: 'Long-form prose', demo: 'prose' },
      { id: 'tweet-card', title: 'Tweet card', demo: 'tweet-card' },
    ],
  },
  {
    id: 'code',
    label: 'Code & diagrams',
    category: 'Content',
    description: 'Code blocks and Mermaid diagrams.',
    sections: [
      {
        id: 'code-block',
        title: 'Code block',
        note: 'The Shiki CSS-variable theme on the live syntax tokens, in six languages.',
      },
      { id: 'mermaid', title: 'Mermaid diagrams', demo: 'mermaid' },
    ],
  },
  {
    id: 'media-player',
    label: 'Media player',
    category: 'Media',
    description: 'Video and audio players with composable transport controls.',
    sections: [
      { id: 'video-player', title: 'Video player', demo: 'video-player' },
      { id: 'audio-player', title: 'Audio player', demo: 'audio-player' },
    ],
  },
  {
    id: 'scene',
    label: 'Scene controls',
    category: 'Scene',
    description: 'Reticle and joystick for first-person and touch views.',
    sections: [
      { id: 'reticle', title: 'Reticle', demo: 'reticle' },
      { id: 'joystick', title: 'Joystick', demo: 'joystick' },
    ],
  },
]

export const PAGE_BY_ID: Record<string, DocPage> = Object.fromEntries(
  DOC_PAGES.map((page) => [page.id, page])
)

/** Old family/demo id → consolidated page id. */
export const PAGE_FOR_FAMILY: Record<string, string> = Object.fromEntries(
  DOC_PAGES.flatMap((page) => page.sections.map((section) => [section.id, page.id]))
)
