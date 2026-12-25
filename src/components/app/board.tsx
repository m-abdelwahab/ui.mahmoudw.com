import { cn } from "cn"

import { BoardColumn } from "#/components/app/board-column"
import { issueStatusLabels, type Issue, type IssueStatus } from "#/demo/issues"

const boardStatuses: IssueStatus[] = [
  "backlog",
  "todo",
  "in-progress",
  "done",
  "canceled",
]

export interface BoardProps {
  issues: Issue[]
  onOpenCard?: (issue: Issue) => void
  /** Column order/visibility; defaults to the five main statuses. */
  statuses?: IssueStatus[]
  className?: string
}

/** Horizontal board: status columns, gap-2, horizontal scroll. */
export function Board({
  issues,
  onOpenCard,
  statuses = boardStatuses,
  className,
}: BoardProps) {
  return (
    <div
      data-slot="board"
      className={cn("flex gap-2 overflow-x-auto px-2 pb-1", className)}
    >
      {statuses.map((status) => (
        <BoardColumn
          key={status}
          status={status}
          label={issueStatusLabels[status]}
          issues={issues.filter((issue) => issue.status === status)}
          onOpenCard={onOpenCard}
        />
      ))}
    </div>
  )
}
