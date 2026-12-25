import { CalendarIcon } from "#/components/icons/icon"
import { cn } from "cn"

import { dueTone, formatDay, type DueTone } from "#/components/app/date"

const toneClasses: Record<DueTone, string> = {
  overdue: "border-due-overdue/40 text-due-overdue",
  soon: "text-due-soon",
  normal: "text-fg-3",
}

export interface DueChipProps {
  date: string | Date
  /** Override the automatic overdue/soon/normal tone. */
  tone?: DueTone
  className?: string
}

/**
 * Same chip shape as LabelChip with a 14px calendar icon. Overdue uses
 * --due-overdue, due within a week --due-soon, otherwise fg-3.
 */
export function DueChip({ date, tone, className }: DueChipProps) {
  const resolved = tone ?? dueTone(date)
  return (
    <span
      data-slot="due-chip"
      data-tone={resolved}
      className={cn(
        "inline-flex h-chip shrink-0 cursor-default items-center gap-1.5 rounded-chip border-[0.5px] border-line-chip px-2 transition-colors duration-hover-out hover:bg-control-hover hover:duration-instant",
        toneClasses[resolved],
        className
      )}
    >
      <CalendarIcon className="size-3.5 shrink-0" />
      <span className="text-xs font-ui">{formatDay(date)}</span>
    </span>
  )
}
