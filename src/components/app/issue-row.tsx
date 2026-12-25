import type { MouseEvent } from "react"
import { cn } from "cn"
import { Checkbox } from "#/components/ui/checkbox"
import { formatDay } from "#/components/app/date"
import { DueChip } from "#/components/app/due-chip"
import { IdentifierText } from "#/components/app/identifier-text"
import { IssueAvatar, IssueAvatarPlaceholder } from "#/components/app/issue-avatar"
import { LabelChip } from "#/components/app/label-chip"
import { PriorityIcon } from "#/components/app/priority-icon"
import { StatusIcon } from "#/components/app/status-icon"
import type { Issue } from "#/demo/issues"

export interface IssueRowProps {
  issue: Issue
  selected?: boolean
  /**
   * Contiguous-selection rounding. Omit both for a lone selected row (all
   * four corners); the list passes explicit booleans for every selected row.
   */
  firstSelected?: boolean
  lastSelected?: boolean
  keyboardActive?: boolean
  onToggleSelect?: (
    issue: Issue,
    event: { stopPropagation: () => void }
  ) => void
  onClick?: (issue: Issue, event: MouseEvent<HTMLDivElement>) => void
  className?: string
}

/**
 * 44px issue row on the 44px app grid:
 * `[checkbox 18 (hover-reveal)] [priority 16] [identifier 56] [status 16]
 *  [title 1fr + right-aligned chips + avatar 18] [created 60]`,
 * column gap 8, row inset left 16 / right 18.
 *
 * States: hover = ::before bg-row-hover (instant in, 150ms out), selected =
 * bg-selected + checked checkbox, keyboard-active = 0.5px inset fg-3 outline.
 */
export function IssueRow({
  issue,
  selected = false,
  firstSelected,
  lastSelected,
  keyboardActive = false,
  onToggleSelect,
  onClick,
  className,
}: IssueRowProps) {
  // A selected row with no run information (e.g. the docs preview) is a lone
  // selection. The list always passes explicit start/end flags.
  const runStart = selected && (firstSelected ?? true)
  const runEnd = selected && (lastSelected ?? true)

  return (
    <div
      data-slot="issue-row"
      data-selected={selected || undefined}
      data-sel-start={selected ? String(runStart) : undefined}
      data-sel-end={selected ? String(runEnd) : undefined}
      data-keyboard-active={keyboardActive || undefined}
      onClick={(event) => onClick?.(issue, event)}
      className={cn(
        "group/row relative grid h-row cursor-default grid-cols-[18px_16px_56px_16px_minmax(0,1fr)_60px] items-center gap-2 rounded-md pr-[18px] pl-4 outline-none",
        "before:absolute before:inset-0 before:rounded-[inherit] before:bg-row-hover before:opacity-0 before:content-[''] before:transition-[background-color,opacity] before:duration-hover-out hover:before:opacity-100 hover:before:duration-instant",
        "data-selected:before:bg-selected data-selected:before:opacity-100",
        // Grouped selection: a lone selected row rounds all four corners; run
        // starts drop the bottom pair, run ends drop the top pair, middles
        // drop both (square). The fill pseudo inherits the row radius.
        "data-selected:rounded-md",
        "[&[data-selected][data-sel-start=false]]:rounded-t-none",
        "[&[data-selected][data-sel-end=false]]:rounded-b-none",
        "data-keyboard-active:outline data-keyboard-active:outline-[0.5px] data-keyboard-active:outline-fg-3 data-keyboard-active:-outline-offset-1",
        // < 1024: drop the created column.
        "max-lg:grid-cols-[18px_16px_56px_16px_minmax(0,1fr)]",
        // < 640: drop identifier + checkbox too.
        "max-sm:grid-cols-[16px_16px_minmax(0,1fr)]",
        className
      )}
    >
      {/* Checkbox (14×22 cell, revealed on hover / while selected) */}
      <div
        data-slot="issue-row-checkbox"
        onClick={(event) => event.stopPropagation()}
        className="relative flex items-center opacity-0 transition-opacity group-hover/row:opacity-100 group-data-[selected]/row:opacity-100 max-sm:hidden"
      >
        <Checkbox
          checked={selected}
          aria-label={`Select ${issue.identifier}`}
          onClick={(event) => onToggleSelect?.(issue, event)}
        />
      </div>

      {/* Priority 16 */}
      <div className="relative flex items-center">
        <PriorityIcon priority={issue.priority} />
      </div>

      {/* Identifier 56 */}
      <div className="relative min-w-0 max-sm:hidden">
        <IdentifierText className="block truncate">
          {issue.identifier}
        </IdentifierText>
      </div>

      {/* Status 16 */}
      <div className="relative flex items-center">
        <StatusIcon status={issue.status} />
      </div>

      {/* Title 1fr + right-aligned chips + assignee */}
      <div className="relative flex min-w-0 items-center gap-2">
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-fg-1">
          {issue.title}
        </span>
        {(issue.labels.length > 0 || issue.dueDate) && (
          <div className="flex shrink-0 items-center gap-1">
            {issue.labels.map((label) => (
              <LabelChip key={label.name} label={label} />
            ))}
            {issue.dueDate && <DueChip date={issue.dueDate} />}
          </div>
        )}
        {issue.assignee ? (
          <IssueAvatar user={issue.assignee} className="mr-[3px]" />
        ) : (
          <IssueAvatarPlaceholder className="mr-[3px]" />
        )}
      </div>

      {/* Created 60, right-aligned 12/450 fg-3 */}
      <span className="relative text-right text-xs font-ui text-fg-3 max-lg:hidden">
        {formatDay(issue.createdAt)}
      </span>
    </div>
  )
}
