/* ==========================================================================
   Mock workspace data for the app shell demos (batch 5c).
   Consumed by src/components/app/* — components map `icon` keys to local
   lucide imports so this file stays free of React/JSX.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Workspace & user
   -------------------------------------------------------------------------- */
export interface WorkspaceInfo {
  name: string
  initials: string
  url: string
}

export const workspace: WorkspaceInfo = {
  name: "mahmoudw",
  initials: "M",
  url: "thisismahmoud",
}

export interface UserInfo {
  name: string
  email: string
  initials: string
}

export const user: UserInfo = {
  name: "Mahmoud",
  email: "mahmoud@mahmoudw.com",
  initials: "MW",
}

/* --------------------------------------------------------------------------
   Teams (sidebar "Your teams")
   -------------------------------------------------------------------------- */
export interface Team {
  id: string
  name: string
  key: string
}

export const teams: Team[] = [
  { id: "mahmoudw", name: "mahmoudw", key: "MAH" },
  { id: "design", name: "Design", key: "DES" },
]

/* --------------------------------------------------------------------------
   Sidebar navigation
   -------------------------------------------------------------------------- */
export interface NavItem {
  id: string
  label: string
  /** Key resolved to a lucide icon by the consuming component. */
  icon: string
  href: string
  badgeCount?: number
  unreadDot?: boolean
}

export interface NavSection {
  id: string
  label: string
  items: NavItem[]
}

/** Inbox / My issues / Reviews / Documents / Agent (spec §4.2). */
export const primaryNav: NavItem[] = [
  { id: "inbox", label: "Inbox", icon: "inbox", href: "#inbox", badgeCount: 3 },
  { id: "my-issues", label: "My issues", icon: "circle-user", href: "#my-issues" },
  { id: "reviews", label: "Reviews", icon: "git-pull-request", href: "#reviews", unreadDot: true },
  { id: "documents", label: "Documents", icon: "file-text", href: "#documents" },
  { id: "agent", label: "Agent", icon: "bot", href: "#agent" },
]

export const workspaceSections: NavSection[] = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      { id: "projects", label: "Projects", icon: "square-kanban", href: "#projects" },
      { id: "views", label: "Views", icon: "rows-3", href: "#views" },
      { id: "more", label: "More", icon: "ellipsis", href: "#more" },
    ],
  },
]

/**
 * Favorites lives INSIDE Workspace (spec §4.2) — rendered by NavSidebar as a
 * nested collapsible under the Workspace section, its items as child rows.
 */
export const favoritesSection: NavSection = {
  id: "favorites",
  label: "Favorites",
  items: [
    { id: "fav-roadmap", label: "Q1 roadmap", icon: "file-text", href: "#fav-roadmap" },
    { id: "fav-launch", label: "Launch plan", icon: "circle-dot", href: "#fav-launch" },
  ],
}

/** Per-team children: Home / Issues / Projects / Views (spec §4.2). */
export function teamSections(items: Team[]): NavSection[] {
  return items.map((team) => ({
    id: `team-${team.id}`,
    label: team.name,
    items: [
      { id: `${team.id}-home`, label: "Home", icon: "house", href: `#${team.id}-home` },
      { id: `${team.id}-issues`, label: "Issues", icon: "circle-dot", href: `#${team.id}-issues` },
      { id: `${team.id}-projects`, label: "Projects", icon: "square-kanban", href: `#${team.id}-projects` },
      { id: `${team.id}-views`, label: "Views", icon: "rows-3", href: `#${team.id}-views` },
    ],
  }))
}

export const trySection: NavSection = {
  id: "try",
  label: "Try",
  items: [
    { id: "try-import", label: "Import issues", icon: "download", href: "#try-import" },
    { id: "try-invite", label: "Invite people", icon: "user-plus", href: "#try-invite" },
  ],
}

/* --------------------------------------------------------------------------
   Inbox notifications (spec §7.5)
   -------------------------------------------------------------------------- */
export type NotificationType = "issue" | "reminder" | "overdue" | "welcome"

export type NotificationStatus = "backlog" | "todo" | "in-progress" | "done"

/** 0 = none, 1 = low … 3 = high (renders as bar count). */
export type NotificationPriority = 0 | 1 | 2 | 3

export interface WorkspaceNotification {
  id: string
  type: NotificationType
  title: string
  subtitle: string
  /** Pre-formatted relative time, e.g. "32min", "2d", "4mo". */
  time: string
  unread: boolean
  /** Shown on issue-type rows, right of the time. */
  status?: NotificationStatus
  priority?: NotificationPriority
}

export const notifications: WorkspaceNotification[] = [
  {
    id: "n1",
    type: "issue",
    title: "Rana assigned you MAH-41",
    subtitle: "Tighten the design-token docs before the release",
    time: "32min",
    unread: true,
    status: "in-progress",
    priority: 3,
  },
  {
    id: "n2",
    type: "issue",
    title: "Nadia mentioned you",
    subtitle: "MAH-38 ‒ “can you double-check the dark theme contrast?”",
    time: "1h",
    unread: true,
    status: "todo",
    priority: 2,
  },
  {
    id: "n3",
    type: "reminder",
    title: "Reminder: review the launch checklist",
    subtitle: "Scheduled for 9:00 AM today",
    time: "3h",
    unread: true,
  },
  {
    id: "n4",
    type: "overdue",
    title: "MAH-33 is overdue",
    subtitle: "Due yesterday · assigned to you",
    time: "1d",
    unread: false,
    status: "todo",
    priority: 3,
  },
  {
    id: "n5",
    type: "issue",
    title: "Status of MAH-29 changed",
    subtitle: "Karim moved “Publish design showcase” to Done",
    time: "2d",
    unread: false,
    status: "done",
    priority: 1,
  },
  {
    id: "n6",
    type: "issue",
    title: "New comment on DES-12",
    subtitle: "Lina commented: “the empty states look great”",
    time: "4d",
    unread: false,
    status: "in-progress",
    priority: 0,
  },
  {
    id: "n7",
    type: "welcome",
    title: "Welcome to mahmoudw 👋",
    subtitle: "Get started by creating your first issue",
    time: "2mo",
    unread: false,
  },
]

/* --------------------------------------------------------------------------
   Settings navigation (spec §7.11)
   -------------------------------------------------------------------------- */
export interface SettingsNavItem {
  id: string
  label: string
}

export interface SettingsNavGroup {
  id: string
  label: string
  items: SettingsNavItem[]
}

export const settingsNav: SettingsNavGroup[] = [
  {
    id: "personal",
    label: "Personal",
    items: [
      { id: "preferences", label: "Preferences" },
      { id: "profile", label: "Profile" },
      { id: "notifications", label: "Notifications" },
      { id: "security", label: "Security & access" },
    ],
  },
  {
    id: "issues",
    label: "Issues",
    items: [
      { id: "labels", label: "Labels" },
      { id: "templates", label: "Templates" },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    items: [
      { id: "statuses", label: "Statuses" },
      { id: "updates", label: "Updates" },
    ],
  },
  {
    id: "administration",
    label: "Administration",
    items: [
      { id: "workspace", label: "Workspace" },
      { id: "members", label: "Members" },
      { id: "billing", label: "Billing" },
    ],
  },
]

export interface SettingsPage {
  id: string
  title: string
  description: string
}

export const settingsPages: Record<string, SettingsPage> = {
  preferences: {
    id: "preferences",
    title: "Preferences",
    description: "Manage the way you work: your default views, display names and small conveniences.",
  },
  labels: {
    id: "labels",
    title: "Labels",
    description: "Label issues to classify them and filter with more precision.",
  },
  statuses: {
    id: "statuses",
    title: "Statuses",
    description: "Statuses represent the stages issues go through between being created and completed.",
  },
}

/* --------------------------------------------------------------------------
   Issue labels (labels list page, spec §7.11)
   Colours reference the content palette in src/styles/tokens.css.
   -------------------------------------------------------------------------- */
export interface IssueLabel {
  id: string
  name: string
  description?: string
  /** Raw CSS colour (token var) used for the tinted icon tile. */
  color: string
  usedIn: number
  issues: number
  lastApplied: string
  created: string
}

export const labels: IssueLabel[] = [
  {
    id: "label-docs",
    name: "Documentation",
    description: "Improvements to guides, reference pages and examples",
    color: "var(--c-slate)",
    usedIn: 2,
    issues: 14,
    lastApplied: "Yesterday",
    created: "Aug 12th",
  },
  {
    id: "label-feature",
    name: "Feature",
    description: "New user-facing functionality",
    color: "var(--c-indigo)",
    usedIn: 4,
    issues: 32,
    lastApplied: "2d ago",
    created: "Jan 3rd",
  },
  {
    id: "label-bug",
    name: "Bug",
    description: "Something isn't working as expected",
    color: "var(--c-red)",
    usedIn: 5,
    issues: 9,
    lastApplied: "3d ago",
    created: "Jan 3rd",
  },
  {
    id: "label-performance",
    name: "Performance",
    description: "Rendering, bundle size and runtime work",
    color: "var(--c-yellow)",
    usedIn: 1,
    issues: 6,
    lastApplied: "Nov 2nd",
    created: "Mar 20th",
  },
  {
    id: "label-accessibility",
    name: "Accessibility",
    description: "Keyboard, screen reader and contrast improvements",
    color: "var(--c-green)",
    usedIn: 1,
    issues: 4,
    lastApplied: "Sep 28th",
    created: "Jun 9th",
  },
]

/* --------------------------------------------------------------------------
   Issue statuses (statuses page, spec §7.11) — grouped by category
   -------------------------------------------------------------------------- */
export type StatusCategory = "Backlog" | "Unstarted" | "Started" | "Completed" | "Canceled"

export interface IssueStatus {
  id: string
  name: string
  color: string
  isDefault?: boolean
  issueCount: number
}

export interface StatusCategoryGroup {
  category: StatusCategory
  items: IssueStatus[]
}

export const statuses: StatusCategoryGroup[] = [
  {
    category: "Backlog",
    items: [
      { id: "status-backlog", name: "Backlog", color: "var(--status-backlog)", isDefault: true, issueCount: 12 },
      { id: "status-someday", name: "Someday", color: "var(--c-neutral)", issueCount: 3 },
    ],
  },
  {
    category: "Unstarted",
    items: [
      { id: "status-todo", name: "Todo", color: "var(--status-todo)", isDefault: true, issueCount: 34 },
    ],
  },
  {
    category: "Started",
    items: [
      { id: "status-in-progress", name: "In Progress", color: "var(--status-in-progress)", isDefault: true, issueCount: 5 },
      { id: "status-in-review", name: "In Review", color: "var(--c-cyan)", issueCount: 2 },
    ],
  },
  {
    category: "Completed",
    items: [
      { id: "status-done", name: "Done", color: "var(--status-done)", isDefault: true, issueCount: 89 },
    ],
  },
  {
    category: "Canceled",
    items: [
      { id: "status-canceled", name: "Canceled", color: "var(--status-canceled)", isDefault: true, issueCount: 2 },
    ],
  },
]
