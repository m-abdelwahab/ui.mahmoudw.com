import { cn } from "cn"

import { formatDay } from "#/components/app/date"
import { DueChip } from "#/components/app/due-chip"
import { IdentifierText } from "#/components/app/identifier-text"
import { IssueAvatar, IssueAvatarPlaceholder } from "#/components/app/issue-avatar"
import { LabelChip } from "#/components/app/label-chip"
import { StatusIcon } from "#/components/app/status-icon"
import type { Issue } from "#/demo/issues"

export interface BoardCardProps {
  issue: Issue
  onClick?: (issue: Issue) => void
  className?: string
}

/**
 * 322-wide board card: rounded-md, bg-raised, shadow-card-ring (no border),
 * hover one rung lighter. Rows: identifier + avatar · status + 2-line title ·
 * chips · "Created …" footer. p-3 / gap-2.
 */
export function BoardCard({ issue, onClick, className }: BoardCardProps) {
  return (
    <article
      data-slot="board-card"
      onClick={onClick ? () => onClick(issue) : undefined}
      className={cn(
        "flex w-[322px] max-w-full cursor-default flex-col gap-2 rounded-card-row bg-raised p-3 shadow-card-ring outline-none transition-colors duration-hover-out hover:bg-row-hover hover:duration-instant focus-visible:outline-1 focus-visible:outline-ring",
        onClick && "cursor-pointer",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <IdentifierText>{issue.identifier}</IdentifierText>
        {issue.assignee ? (
          <IssueAvatar user={issue.assignee} />
        ) : (
          <IssueAvatarPlaceholder />
        )}
      </div>

      <div className="flex items-start gap-2">
        <StatusIcon status={issue.status} className="mt-0.5" />
        <span className="line-clamp-2 text-sm font-medium text-fg-1">
          {issue.title}
        </span>
      </div>

      {(issue.labels.length > 0 || issue.dueDate) && (
        <div className="flex flex-wrap items-center gap-1">
          {issue.labels.map((label) => (
            <LabelChip key={label.name} label={label} />
          ))}
          {issue.dueDate && <DueChip date={issue.dueDate} />}
        </div>
      )}

      <div className="text-xs font-ui text-fg-3">
        Created {formatDay(issue.createdAt)}
      </div>
    </article>
  )
}
