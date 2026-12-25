import type { IconSvgElement } from "@hugeicons/react"
import {
  AlertSquareIcon,
  SquareArrowUp02Icon,
  SquareArrowUpDoubleIcon,
  SquareChevronUpIcon,
  SquareMinusIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "cn"

import type { IssuePriority } from "#/demo/issues"
import { GlyphPaths } from "./glyph-paths"

/**
 * Priority glyphs: Hugeicons free (stroke-rounded) *Square* variants.
 *
 * - none    square + dash
 * - low     square + one chevron
 * - medium  square + arrow
 * - high    square + double chevron
 * - urgent  square + exclamation
 */
export const priorityGlyphIcons: Record<IssuePriority, IconSvgElement> = {
  none: SquareMinusIcon,
  low: SquareChevronUpIcon,
  medium: SquareArrowUp02Icon,
  high: SquareArrowUpDoubleIcon,
  urgent: AlertSquareIcon,
}

/** Priority colours from the content palette (tokens.css `--priority-*`). */
export const priorityColor: Record<IssuePriority, string> = {
  none: "var(--priority-bar-off)",
  low: "var(--priority-bar-on)",
  medium: "var(--priority-bar-on)",
  high: "var(--priority-bar-on)",
  urgent: "var(--priority-urgent)",
}

/** Draw one priority glyph (24x24 grid, currentColor). */
export function PriorityGlyphPaths({ priority }: { priority: IssuePriority }) {
  return <GlyphPaths icon={priorityGlyphIcons[priority]} />
}

export interface PriorityIconProps {
  priority: IssuePriority
  className?: string
}

/** 16px priority glyph (Hugeicons square family priority colours). */
export function PriorityIcon({ priority, className }: PriorityIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      role="img"
      aria-label={priority}
      className={cn("size-4 shrink-0", className)}
      style={{ color: priorityColor[priority] }}
    >
      <PriorityGlyphPaths priority={priority} />
    </svg>
  )
}
