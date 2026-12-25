"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"
import { useContext } from "react"
import { OverlayContainer } from "./overlay-container"

/**
 * Shared surface + type recipe for the tooltip content. Positioning, portal
 * origin and the open/close animation live on the TooltipContent element
 * itself, not here. The `has-data-[slot=kbd]:pr-1` rule tightens the right
 * padding when a `Kbd` keycap is the trailing item, and the `**` kbd rules
 * lift the keycap onto its own stacking context so its hairline sits cleanly
 * on the floating surface.
 */
const TOOLTIP_CONTENT =
  "inline-flex h-7 w-fit max-w-xs items-center gap-1.5 rounded-md border-[0.5px] border-line-floating bg-floating px-2 text-xs text-fg-2 shadow-menu has-data-[slot=kbd]:pr-1 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-keycap"

function TooltipProvider({
  delay = 440,
  closeDelay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      closeDelay={closeDelay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  anchor,
  positionMethod,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "side"
    | "sideOffset"
    | "anchor"
    | "positionMethod"
  >) {
  return (
    <TooltipPrimitive.Portal container={useContext(OverlayContainer)}>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        anchor={anchor}
        positionMethod={positionMethod}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 origin-(--transform-origin) outline-hidden data-open:animate-pop-in data-closed:animate-pop-out",
            TOOLTIP_CONTENT,
            className
          )}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
