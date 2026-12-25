import { ChevronRightIcon, PlusIcon } from "#/components/icons/icon"
import { cn } from "cn"

import type { IssueProject } from "#/demo/issues"

/**
 * Band fill: dark ≈ lch(10.2) — `--band` (7.32) mixed 2% with the project
 * colour (spec §5.4). Light theme gets a barely-there band instead: 3% of fg
 * mixed into the panel (≈ lch 95.3), still tinted 2% by the project hue —
 * matching 15-light/pages/issues-list.png. `light-dark()` resolves via the
 * document color-scheme, so no new token is needed.
 */
function bandColor(projectColor?: string): string | undefined {
  if (!projectColor) return undefined
  const light = `color-mix(in oklab, var(--fg-1) 3%, var(--panel))`
  const dark = `color-mix(in oklab, ${projectColor} 2%, var(--band))`
  return `light-dark(color-mix(in oklab, ${projectColor} 2%, ${light}), ${dark})`
}

export interface GroupHeaderProps {
  label: string
  count: number
  /** Project colours the 36px band via a 2% color-mix tint. */
  project?: IssueProject
  collapsed?: boolean
  onToggle?: () => void
  onAdd?: () => void
  className?: string
}

/**
 * 36px group band: margin 0 8px, rounded-md, band tinted 2% with the project
 * colour; 20×20 collapse chevron (rotate duration-quick), 16px project icon,
 * 13/500 name, 12/500 count, hover-revealed 24×24 `+` at the right.
 * Collapse itself is instant — no height animation.
 */
export function GroupHeader({
  label,
  count,
  project,
  collapsed = false,
  onToggle,
  onAdd,
  className,
}: GroupHeaderProps) {
  return (
    <div
      data-slot="group-header"
      className={cn(
        "mx-2 flex h-group items-center gap-2 rounded-md pr-1",
        className
      )}
      style={{ backgroundColor: bandColor(project?.color) }}
    >
      <button
        type="button"
        data-slot="group-header-chevron"
        aria-label={collapsed ? "Expand group" : "Collapse group"}
        aria-expanded={!collapsed}
        onClick={onToggle}
        className="grid size-5 shrink-0 place-items-center rounded-action-20 text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-1 focus-visible:outline-ring"
      >
        <ChevronRightIcon
          className={cn(
            "size-3.5 transition-transform duration-quick",
            !collapsed && "rotate-90"
          )}
        />
      </button>

      {project ? (
        <span
          data-slot="group-header-icon"
          aria-hidden
          className="grid size-4 shrink-0 place-items-center text-[13px] leading-none"
          style={{ color: project.color }}
        >
          {project.icon}
        </span>
      ) : null}

      <span
        data-slot="group-header-name"
        className="min-w-0 truncate px-0.5 text-sm font-medium text-fg-1"
      >
        {label}
      </span>

      <span data-slot="group-header-count" className="text-xs font-medium text-fg-3">
        {count}
      </span>

      <button
        type="button"
        data-slot="group-header-add"
        aria-label="Add issue to group"
        onClick={onAdd}
        className="ml-auto grid size-6 shrink-0 place-items-center rounded-action-24 text-fg-3 opacity-0 transition-[opacity,color,background-color] duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:opacity-100 focus-visible:outline-1 focus-visible:outline-ring group-hover/section:opacity-100"
      >
        <PlusIcon className="size-3.5" />
      </button>
    </div>
  )
}
