import { EllipsisIcon, PlusIcon } from "#/components/icons/icon"
import { cn } from "cn"

import { BoardCard } from "#/components/app/board-card"
import { StatusIcon } from "#/components/app/status-icon"
import type { Issue, IssueStatus } from "#/demo/issues"

export interface BoardColumnProps {
  status: IssueStatus
  label: string
  issues: Issue[]
  onOpenCard?: (issue: Issue) => void
  className?: string
}

/**
 * ≈324-wide board column: h-9 header (status icon, 13/500 title, count,
 * hover-revealed ⋯ and + 24×24 ghosts) over a subtle band well (rounded-lg)
 * holding 2px-gapped cards.
 */
export function BoardColumn({
  status,
  label,
  issues,
  onOpenCard,
  className,
}: BoardColumnProps) {
  return (
    <div
      data-slot="board-column"
      className={cn("group/column flex w-[324px] shrink-0 flex-col", className)}
    >
      <div className="flex h-9 shrink-0 items-center gap-2 px-1">
        <StatusIcon status={status} />
        <span className="min-w-0 truncate text-sm font-medium text-fg-1">
          {label}
        </span>
        <span className="text-xs font-medium text-fg-3">{issues.length}</span>
        <div className="ml-auto flex items-center gap-1 opacity-0 transition-opacity duration-hover-out group-hover/column:opacity-100 group-focus-within/column:opacity-100">
          <button
            type="button"
            aria-label={`Options for ${label}`}
            className="grid size-6 place-items-center rounded-action-24 text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-1 focus-visible:outline-ring"
          >
            <EllipsisIcon className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label={`Add issue to ${label}`}
            className="grid size-6 place-items-center rounded-action-24 text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-1 focus-visible:outline-ring"
          >
            <PlusIcon className="size-3.5" />
          </button>
        </div>
      </div>

      <div
        data-slot="board-column-well"
        className="flex min-h-24 flex-col gap-2 rounded-lg bg-band/40 px-px py-1"
      >
        {issues.map((issue) => (
          <BoardCard key={issue.id} issue={issue} onClick={onOpenCard} />
        ))}
      </div>
    </div>
  )
}
