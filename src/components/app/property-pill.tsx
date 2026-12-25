import type { ComponentProps } from "react"
import { cn } from "cn"

export interface PropertyPillProps extends ComponentProps<"button"> {
  /** 14px icon slot (status/priority glyphs bring their own colour). */
  icon?: React.ReactNode
  /** Highlights the pill while its picker is open. */
  open?: boolean
}

/**
 * 28h property pill: transparent, icon 14 + 13/500 fg-2 label,
 * pl-1.5 pr-2.5 gap-1.5; hover bg-control-hover + text lift;
 * `open` / aria-expanded highlight.
 */
export function PropertyPill({
  icon,
  open,
  className,
  children,
  type = "button",
  ...props
}: PropertyPillProps) {
  return (
    <button
      type={type}
      data-slot="property-pill"
      data-open={open || undefined}
      className={cn(
        "inline-flex h-control max-w-full shrink-0 items-center gap-1.5 rounded-action-28 pr-2.5 pl-1.5 text-left text-sm font-medium text-fg-2 transition-colors duration-hover-out outline-none select-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:duration-instant active:bg-control-hover focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 aria-expanded:bg-control-hover aria-expanded:text-fg-1 data-open:bg-control-hover data-open:text-fg-1",
        className
      )}
      {...props}
    >
      {icon ? <span className="flex shrink-0 [&_svg]:size-3.5">{icon}</span> : null}
      <span className="min-w-0 truncate">{children}</span>
    </button>
  )
}
