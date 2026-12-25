// Fixtures for the app composite components (command menu, pickers,
// menus, reminder flow). Data only — icons live in the components that
// render them (StatusIcon/PriorityIcon in src/components/app/status-icon.tsx).

export type StatusId =
  | "backlog"
  | "todo"
  | "in-progress"
  | "in-review"
  | "done"
  | "canceled"
  | "duplicate"
  | "triage"

export type PriorityId = "urgent" | "high" | "medium" | "low" | "none"

export interface StatusOption {
  id: StatusId
  label: string
  /** CSS colour (token var) for the status icon */
  color: string
}

export interface PriorityOption {
  id: PriorityId
  label: string
  /** 1–3 filled bars; 0 = none */
  level: 0 | 1 | 2 | 3
  color: string
}

export interface UserOption {
  id: string
  name: string
  initials: string
  color: string
}

export interface LabelOption {
  id: string
  label: string
  color: string
}

export interface ProjectOption {
  id: string
  label: string
  icon: string
  color: string
}

export interface DemoIssue {
  id: string
  title: string
  status: StatusId
  priority: PriorityId
  assignee: string | null
  labels: string[]
  project: string | null
  dueDate: string | null
  reminder: string | null
}

export const STATUSES: StatusOption[] = [
  { id: "backlog", label: "Backlog", color: "var(--status-backlog)" },
  { id: "todo", label: "Todo", color: "var(--status-todo)" },
  { id: "in-progress", label: "In Progress", color: "var(--status-in-progress)" },
  { id: "in-review", label: "In Review", color: "var(--c-cyan)" },
  { id: "done", label: "Done", color: "var(--status-done)" },
  { id: "canceled", label: "Canceled", color: "var(--status-canceled)" },
  { id: "duplicate", label: "Duplicate", color: "var(--status-canceled)" },
  { id: "triage", label: "Triage", color: "var(--priority-urgent)" },
]

export const PRIORITIES: PriorityOption[] = [
  { id: "urgent", label: "Urgent", level: 3, color: "var(--priority-urgent)" },
  { id: "high", label: "High", level: 3, color: "var(--priority-bar-on)" },
  { id: "medium", label: "Medium", level: 2, color: "var(--priority-bar-on)" },
  { id: "low", label: "Low", level: 1, color: "var(--priority-bar-on)" },
  { id: "none", label: "No priority", level: 0, color: "var(--priority-bar-off)" },
]

export const USERS: UserOption[] = [
  { id: "mahmoud", name: "Mahmoud", initials: "M", color: "var(--avatar)" },
  { id: "ada", name: "Ada Lovelace", initials: "AL", color: "#616acc" },
  { id: "grace", name: "Grace Hopper", initials: "GH", color: "#26b5ce" },
  { id: "alan", name: "Alan Turing", initials: "AT", color: "#6ab586" },
]

export const LABELS: LabelOption[] = [
  { id: "bug", label: "Bug", color: "var(--c-red)" },
  { id: "feature", label: "Feature", color: "var(--c-green)" },
  { id: "improvement", label: "Improvement", color: "var(--c-indigo)" },
  { id: "design", label: "Design", color: "var(--c-pink)" },
  { id: "how-to", label: "How-to", color: "var(--c-cyan)" },
  { id: "new-guide", label: "New guide", color: "var(--c-orange)" },
]

export const PROJECTS: ProjectOption[] = [
  { id: "website", label: "mahmoudw.com", icon: "◈", color: "var(--c-indigo)" },
  { id: "issue-tracker", label: "Issue tracker", icon: "◇", color: "var(--c-yellow)" },
  { id: "research", label: "Research", icon: "◎", color: "var(--c-cyan)" },
  { id: "archive", label: "Archive", icon: "○", color: "var(--c-slate)" },
]

export const DEMO_ISSUE: DemoIssue = {
  id: "MAH-28",
  title: "Command menu geometry",
  status: "in-progress",
  priority: "high",
  assignee: "mahmoud",
  labels: ["feature"],
  project: "issue-tracker",
  dueDate: null,
  reminder: null,
}

export const DEMO_ISSUES: DemoIssue[] = [
  DEMO_ISSUE,
  {
    id: "MAH-33",
    title: "Reminder flow",
    status: "todo",
    priority: "medium",
    assignee: "ada",
    labels: ["improvement"],
    project: "issue-tracker",
    dueDate: null,
    reminder: null,
  },
  {
    id: "MAH-35",
    title: "Reminder probe issue",
    status: "backlog",
    priority: "none",
    assignee: null,
    labels: [],
    project: "research",
    dueDate: null,
    reminder: null,
  },
]

export interface CommandItemFixture {
  id: string
  label: string
  icon: string
  shortcut?: string
}

export interface CommandGroupFixture {
  heading: string
  items: CommandItemFixture[]
}

// Command-menu groups (lucide icon names resolved in the component).
export const COMMAND_GROUPS: CommandGroupFixture[] = [
  {
    heading: "Create",
    items: [
      { id: "new-issue", label: "Create new issue", icon: "plus", shortcut: "C" },
      { id: "new-project", label: "Create new project", icon: "folder-plus" },
      { id: "new-document", label: "Create new document", icon: "file-plus" },
    ],
  },
  {
    heading: "Issue",
    items: [
      { id: "assign", label: "Assign to…", icon: "user-plus", shortcut: "A" },
      { id: "label", label: "Add labels…", icon: "tag", shortcut: "L" },
      { id: "move", label: "Move to project…", icon: "folder-input", shortcut: "⇧P" },
      { id: "delete", label: "Delete issue", icon: "trash", shortcut: "⌘⌫" },
    ],
  },
  {
    heading: "Navigation",
    items: [
      { id: "go-issues", label: "Go to your issues", icon: "inbox", shortcut: "G then I" },
      { id: "go-projects", label: "Go to projects", icon: "folder", shortcut: "G then P" },
      { id: "go-documents", label: "Go to documents", icon: "file-text", shortcut: "G then D" },
      { id: "go-inbox", label: "Go to inbox", icon: "bell", shortcut: "G then N" },
    ],
  },
  {
    heading: "Workspace",
    items: [
      { id: "search", label: "Search issues and projects", icon: "search", shortcut: "/" },
      { id: "settings", label: "Open settings", icon: "settings", shortcut: "G then S" },
      { id: "theme", label: "Toggle theme", icon: "sun-moon" },
    ],
  },
]
