import type { IconSvgElement } from "@hugeicons/react"
import {
  CancelSquareIcon,
  CheckmarkSquare02Icon,
  Copy01Icon,
  SquareDashedIcon,
  SquareDotIcon,
  SquareIcon,
} from "@hugeicons/core-free-icons"
import { useId } from "react"

import { cn } from "cn"

import type { IssueStatus } from "#/demo/issues"
import { GlyphPaths } from "./glyph-paths"

/**
 * Status glyphs: Hugeicons free (stroke-rounded) *Square* variants, so the
 * family reads as rounded squares rather than circles.
 *
 * - backlog      dashed square
 * - todo         empty square
 * - in-progress  square with the right half filled
 * - in-review    square with three quarters filled
 * - done         square + check
 * - canceled     square + x
 * - duplicate    two overlapping squares
 * - triage       square + centre dot
 */
export const statusGlyphIcons: Record<IssueStatus, IconSvgElement> = {
  backlog: SquareDashedIcon,
  todo: SquareIcon,
  "in-progress": SquareIcon,
  "in-review": SquareIcon,
  done: CheckmarkSquare02Icon,
  canceled: CancelSquareIcon,
  duplicate: Copy01Icon,
  triage: SquareDotIcon,
}

/**
 * Status colours from the content palette (tokens.css `--status-*`).
 *
 * The status colours keep the same hexes in both themes but darkens the todo ring stroke
 * in light, where `--status-todo` (#e2e2e2) is invisible on the white panel:
 * mix it ~18% toward fg-1 in light (≈ the backlog grey), keep the raw colour
 * in dark. In Review uses the cyan content colour, Triage the urgent orange.
 */
export const statusColor: Record<IssueStatus, string> = {
  backlog: "var(--status-backlog)",
  todo: `light-dark(color-mix(in oklab, var(--status-todo) 82%, var(--fg-1)), var(--status-todo))`,
  "in-progress": "var(--status-in-progress)",
  "in-review": "var(--c-cyan)",
  done: "var(--status-done)",
  canceled: "var(--status-canceled)",
  duplicate: "var(--status-canceled)",
  triage: "var(--priority-urgent)",
}

/** Inner square for the progress fill: 2.25 units inside the 2.5 path edge. */
const FILL_INSET = 4.75
const FILL_SIDE = 14.5
const FILL_RADIUS = 0.9

/**
 * Draw one status glyph. In Progress / In Review keep Hugeicons' square frame
 * and place a solid partial fill inside it, clipped to the icon's inner square
 * (matching its corner radius) — no pie, no circle.
 */
export function StatusGlyphPaths({ status }: { status: IssueStatus }) {
  const clipId = `status-fill-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

  if (status !== "in-progress" && status !== "in-review") {
    return <GlyphPaths icon={statusGlyphIcons[status]} />
  }

  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={FILL_INSET}
            y={FILL_INSET}
            width={FILL_SIDE}
            height={FILL_SIDE}
            rx={FILL_RADIUS}
          />
        </clipPath>
      </defs>
      <GlyphPaths icon={statusGlyphIcons[status]} />
      <g clipPath={`url(#${clipId})`} fill="currentColor">
        {/* Right half, then the bottom-left quarter for In Review's 3/4. */}
        <rect x="12" y={FILL_INSET} width="7.25" height={FILL_SIDE} />
        {status === "in-review" ? (
          <rect x={FILL_INSET} y="12" width="7.25" height="7.25" />
        ) : null}
      </g>
    </>
  )
}

export interface StatusIconProps {
  status: IssueStatus
  className?: string
}

/** 14px status glyph (Hugeicons square family, status colours). */
export function StatusIcon({ status, className }: StatusIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      role="img"
      aria-label={status}
      className={cn("size-3.5 shrink-0", className)}
      style={{ color: statusColor[status] }}
    >
      <StatusGlyphPaths status={status} />
    </svg>
  )
}
