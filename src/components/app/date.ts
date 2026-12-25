import type { Issue } from "#/demo/issues"

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
})

/** "Nov 21" — Short date used in rows, chips and board footers. */
export function formatDay(date: string | Date): string {
  return dayFormat.format(new Date(date))
}

export type DueTone = "overdue" | "soon" | "normal"

/**
 * Overdue = before today; soon = within the next 7 days (the app rule);
 * everything else normal.
 */
export function dueTone(date: string | Date): DueTone {
  const target = new Date(date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const soon = new Date(today)
  soon.setDate(soon.getDate() + 7)
  if (target < today) return "overdue"
  if (target <= soon) return "soon"
  return "normal"
}

export function issueDueTone(issue: Issue): DueTone | null {
  return issue.dueDate ? dueTone(issue.dueDate) : null
}
