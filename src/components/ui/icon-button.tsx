import * as React from "react"
import { cn } from "cn"

import { Button } from "#/components/ui/button.tsx"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "#/components/ui/tooltip.tsx"

const iconButtonSizes = {
  // 24
  sm: "icon-sm",
  // 28 (the default control)
  default: "icon",
  // 32
  lg: "icon-lg",
} as const

type IconButtonSize = keyof typeof iconButtonSizes

export type IconButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "size" | "children" | "aria-label"
> & {
  /** Required: an icon-only control has no visible text. */
  "aria-label": string
  /** 24 / 28 / 32, square. The glyph stays 14px at every size. */
  size?: IconButtonSize
  /** A toggle: sets aria-pressed and the selected fill. */
  selected?: boolean
  /** Tooltip text. Defaults to the accessible name; `false` renders no tooltip. */
  tooltip?: React.ReactNode | false
  tooltipSide?: React.ComponentProps<typeof TooltipContent>["side"]
  children: React.ReactNode
}

/**
 * Thin alias for `<Button size="icon" />`. Kept so existing imports keep
 * working; new code should use Button's icon sizes directly. It adds the
 * tooltip pattern (440ms delay at the app root, 0ms close) and the `selected`
 * toggle state on top of the square 24/28/32 Button.
 */
function IconButton({
  className,
  variant = "ghost",
  size = "default",
  selected,
  tooltip,
  tooltipSide = "top",
  children,
  ...props
}: IconButtonProps) {
  const button = (
    <Button
      data-slot="icon-button"
      data-size={size}
      data-selected={selected || undefined}
      {...(selected === undefined ? {} : { "aria-pressed": selected })}
      variant={variant}
      size={iconButtonSizes[size]}
      className={cn(
        "relative aria-pressed:bg-selected aria-pressed:text-fg-1 aria-pressed:hover:bg-selected",
        className
      )}
      {...props}
    >
      {children}
    </Button>
  )

  if (tooltip === false) return button

  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent side={tooltipSide}>
        {tooltip ?? props["aria-label"]}
      </TooltipContent>
    </Tooltip>
  )
}

export { IconButton, iconButtonSizes }
