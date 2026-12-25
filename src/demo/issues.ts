/* Mock issue data for the app components (src/components/app/*).
   Generic fixtures — not real companies, people or products. */

export type IssueStatus =
  | "backlog"
  | "todo"
  | "in-progress"
  | "in-review"
  | "done"
  | "canceled"
  | "duplicate"
  | "triage"

export type IssuePriority = "none" | "urgent" | "high" | "medium" | "low"

export interface IssueUser {
  name: string
  initials: string
}

export interface IssueLabel {
  name: string
  color: string
}

export interface IssueProject {
  name: string
  icon: string
  color: string
}

export interface Issue {
  id: string
  identifier: string
  title: string
  status: IssueStatus
  priority: IssuePriority
  assignee: IssueUser | null
  labels: IssueLabel[]
  /** ISO date string, or null when unset */
  dueDate: string | null
  project: IssueProject
  /** ISO date string */
  createdAt: string
}

export const issueStatusLabels: Record<IssueStatus, string> = {
  backlog: "Backlog",
  todo: "Todo",
  "in-progress": "In Progress",
  "in-review": "In Review",
  done: "Done",
  canceled: "Canceled",
  duplicate: "Duplicate",
  triage: "Triage",
}

export const issuePriorityLabels: Record<IssuePriority, string> = {
  none: "No priority",
  urgent: "Urgent",
  high: "High",
  medium: "Medium",
  low: "Low",
}

const projects = {
  atlas: {
    name: "Atlas Design System",
    icon: "◆",
    color: "var(--c-indigo)",
  },
  ledger: {
    name: "Ledger Payments",
    icon: "⬡",
    color: "var(--c-green)",
  },
  drift: {
    name: "Drift Mobile App",
    icon: "●",
    color: "var(--c-orange)",
  },
  beacon: {
    name: "Beacon Marketing Site",
    icon: "▲",
    color: "var(--c-cyan)",
  },
} satisfies Record<string, IssueProject>

const labels = {
  bug: { name: "Bug", color: "var(--c-red)" },
  feature: { name: "Feature", color: "var(--c-indigo)" },
  design: { name: "Design", color: "var(--c-pink)" },
  performance: { name: "Performance", color: "var(--c-yellow)" },
  docs: { name: "Docs", color: "var(--c-slate)" },
  accessibility: { name: "Accessibility", color: "var(--c-green)" },
} satisfies Record<string, IssueLabel>

const people = {
  ana: { name: "Ana Petrov", initials: "AP" },
  leo: { name: "Leo Tanaka", initials: "LT" },
  mia: { name: "Mia Okafor", initials: "MO" },
  sam: { name: "Sam Whitfield", initials: "SW" },
} satisfies Record<string, IssueUser>

export const mockIssues: Issue[] = [
  {
    id: "1",
    identifier: "MAH-1",
    title: "Audit token coverage across dark and light themes",
    status: "in-progress",
    priority: "urgent",
    assignee: people.ana,
    labels: [labels.design, labels.docs],
    dueDate: "2026-11-25",
    project: projects.atlas,
    createdAt: "2026-11-02",
  },
  {
    id: "2",
    identifier: "MAH-2",
    title: "Component states: hover fills should appear instantly",
    status: "todo",
    priority: "high",
    assignee: people.leo,
    labels: [labels.feature],
    dueDate: "2026-11-27",
    project: projects.atlas,
    createdAt: "2026-11-04",
  },
  {
    id: "3",
    identifier: "MAH-3",
    title: "Document motion tokens for reduced-motion users",
    status: "done",
    priority: "medium",
    assignee: people.mia,
    labels: [labels.docs],
    dueDate: null,
    project: projects.atlas,
    createdAt: "2026-10-28",
  },
  {
    id: "4",
    identifier: "MAH-4",
    title: "Retire the legacy 4px spacing scale from primitives",
    status: "backlog",
    priority: "low",
    assignee: null,
    labels: [],
    dueDate: "2026-12-08",
    project: projects.atlas,
    createdAt: "2026-11-12",
  },
  {
    id: "5",
    identifier: "MAH-5",
    title: "Checkout summary rounds totals to two decimals twice",
    status: "in-progress",
    priority: "urgent",
    assignee: people.sam,
    labels: [labels.bug],
    dueDate: "2026-11-20",
    project: projects.ledger,
    createdAt: "2026-11-09",
  },
  {
    id: "6",
    identifier: "MAH-6",
    title: "Support partial refunds from the merchant dashboard",
    status: "todo",
    priority: "high",
    assignee: people.mia,
    labels: [labels.feature],
    dueDate: "2026-11-30",
    project: projects.ledger,
    createdAt: "2026-11-06",
  },
  {
    id: "7",
    identifier: "MAH-7",
    title: "Webhook retries back off exponentially after five attempts",
    status: "done",
    priority: "medium",
    assignee: people.leo,
    labels: [labels.performance],
    dueDate: null,
    project: projects.ledger,
    createdAt: "2026-10-30",
  },
  {
    id: "8",
    identifier: "MAH-8",
    title: "Duplicate charge email sent when retrying a pending order",
    status: "duplicate",
    priority: "none",
    assignee: null,
    labels: [labels.bug],
    dueDate: null,
    project: projects.ledger,
    createdAt: "2026-11-14",
  },
  {
    id: "9",
    identifier: "MAH-9",
    title: "Offline queue replays mutations in the wrong order",
    status: "in-progress",
    priority: "high",
    assignee: people.ana,
    labels: [labels.bug, labels.performance],
    dueDate: "2026-11-23",
    project: projects.drift,
    createdAt: "2026-11-10",
  },
  {
    id: "10",
    identifier: "MAH-10",
    title: "Pull-to-refresh feels stiff on long activity feeds",
    status: "todo",
    priority: "medium",
    assignee: people.sam,
    labels: [labels.feature],
    dueDate: "2026-12-02",
    project: projects.drift,
    createdAt: "2026-11-11",
  },
  {
    id: "11",
    identifier: "MAH-11",
    title: "Touch targets below 44px on the tab bar",
    status: "todo",
    priority: "urgent",
    assignee: people.mia,
    labels: [labels.accessibility],
    dueDate: "2026-11-26",
    project: projects.drift,
    createdAt: "2026-11-13",
  },
  {
    id: "12",
    identifier: "MAH-12",
    title: "Ship biometric unlock behind a feature flag",
    status: "backlog",
    priority: "low",
    assignee: null,
    labels: [],
    dueDate: null,
    project: projects.drift,
    createdAt: "2026-11-16",
  },
  {
    id: "13",
    identifier: "MAH-13",
    title: "Cancel the abandoned onboarding flow experiment",
    status: "canceled",
    priority: "none",
    assignee: people.leo,
    labels: [],
    dueDate: null,
    project: projects.beacon,
    createdAt: "2026-10-24",
  },
  {
    id: "14",
    identifier: "MAH-14",
    title: "Landing page hero renders before the font swap settles",
    status: "in-progress",
    priority: "medium",
    assignee: people.ana,
    labels: [labels.performance, labels.design],
    dueDate: "2026-11-24",
    project: projects.beacon,
    createdAt: "2026-11-08",
  },
  {
    id: "15",
    identifier: "MAH-15",
    title: "Add alt text pass over the customer story illustrations",
    status: "todo",
    priority: "low",
    assignee: people.sam,
    labels: [labels.accessibility, labels.docs],
    dueDate: "2026-12-11",
    project: projects.beacon,
    createdAt: "2026-11-15",
  },
  {
    id: "16",
    identifier: "MAH-16",
    title: "Pricing table misaligns on narrow viewports",
    status: "backlog",
    priority: "medium",
    assignee: null,
    labels: [labels.bug],
    dueDate: null,
    project: projects.beacon,
    createdAt: "2026-11-17",
  },
]
