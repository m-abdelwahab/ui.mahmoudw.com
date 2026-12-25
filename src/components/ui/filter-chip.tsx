import * as React from "react"
import { cn } from "cn"

import { PlusIcon, XIcon } from "#/components/icons/icon"
import { Button } from "#/components/ui/button.tsx"

const chipSizing =
  "[--filter-chip-radius:var(--radius-action-28)] data-[size=lg]:[--filter-chip-radius:var(--radius-action-32)]"

/**
 * Filter chip: one joined 28/32-high control made
 * of `attribute | operator | value` segments, each of which opens its own
 * picker, followed by a remove segment. Segment edges come from
 * `data-part="start" | "middle" | "end"`; no `:first-child` / `:last-child`.
 */
function FilterChip({
  className,
  label,
  size = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Accessible name for the whole filter, e.g. "Status is not Done". */
  label: string
  size?: "default" | "lg"
}) {
  return (
    <div
      role="group"
      aria-label={label}
      data-slot="filter-chip"
      data-size={size}
      className={cn(
        "group/filter-chip inline-flex h-control max-w-full items-stretch rounded-(--filter-chip-radius) border-[0.5px] border-line-chip bg-control text-xs font-medium whitespace-nowrap text-fg-2 transition-colors duration-hover-out data-[size=lg]:h-control-lg",
        chipSizing,
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function FilterChipSegment({
  className,
  part = "middle",
  children,
  ...props
}: React.ComponentProps<"button"> & {
  part?: "start" | "middle" | "end"
}) {
  return (
    <button
      type="button"
      data-slot="filter-chip-segment"
      data-part={part}
      className={cn(
        "relative inline-flex min-w-0 cursor-default items-center gap-1 px-2 text-fg-2 outline-none transition-colors duration-hover-out select-none hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-60 data-[part=start]:rounded-l-(--filter-chip-radius) data-[part=start]:border-l-0 data-[part=end]:rounded-r-(--filter-chip-radius) data-[part=middle]:border-l-[0.5px] data-[part=middle]:border-line-chip data-[part=end]:border-l-[0.5px] data-[part=end]:border-line-chip",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

function FilterChipValue({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="filter-chip-value"
      className={cn("max-w-[180px] truncate text-fg-3", className)}
      {...props}
    >
      {children}
    </span>
  )
}

function FilterChipRemove({
  className,
  label = "Remove filter",
  ...props
}: React.ComponentProps<"button"> & { label?: string }) {
  return (
    <button
      type="button"
      data-slot="filter-chip-remove"
      data-part="end"
      aria-label={label}
      className={cn(
        "relative inline-flex w-control shrink-0 cursor-default items-center justify-center rounded-r-(--filter-chip-radius) border-l-[0.5px] border-line-chip text-fg-3 outline-none transition-colors duration-hover-out select-none hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-60 group-data-[size=lg]/filter-chip:w-control-lg",
        className
      )}
      {...props}
    >
      <XIcon className="size-3" />
    </button>
  )
}

function FilterChipAdd({
  className,
  children = "Filter",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="filter-chip-add"
      variant="ghost"
      size="sm"
      className={cn("px-2 text-fg-3", className)}
      {...props}
    >
      <PlusIcon />
      {children}
    </Button>
  )
}

export {
  FilterChip,
  FilterChipAdd,
  FilterChipRemove,
  FilterChipSegment,
  FilterChipValue,
}
