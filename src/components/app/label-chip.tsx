import { cn } from "cn"

import type { IssueLabel } from "#/demo/issues"

export interface LabelChipProps {
  label: IssueLabel
  className?: string
}

/**
 * h-6 pill: 0.5px line-chip border, 8px coloured dot, 12/450 text,
 * px-2 / gap-1.5, hover bg-control-hover.
 */
export function LabelChip({ label, className }: LabelChipProps) {
  return (
    <span
      data-slot="label-chip"
      className={cn(
        "group/chip inline-flex h-chip shrink-0 cursor-default items-center gap-1.5 rounded-chip border-[0.5px] border-line-chip px-2 transition-colors duration-hover-out hover:bg-control-hover hover:duration-instant",
        className
      )}
    >
      <span
        className="size-2 shrink-0 rounded-dot"
        style={{ backgroundColor: label.color }}
      />
      <span className="truncate text-xs font-ui text-fg-2">{label.name}</span>
    </span>
  )
}
