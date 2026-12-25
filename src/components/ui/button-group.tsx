import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { ChevronDownIcon } from "#/components/icons/icon"
import { Button } from "#/components/ui/button.tsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu.tsx"
import { Separator } from "#/components/ui/separator.tsx"

const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-md! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
        vertical:
          "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-md! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-2 rounded-md border-[0.5px] border-line-chip bg-control px-2.5 text-xs font-medium text-fg-2 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  })
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch bg-line-block data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

/* ---------------------------------------------------------------- split button */

export interface SplitButtonAction {
  label: string
  onSelect?: () => void
  /** Right-aligned keycap, e.g. "⌘⏎". */
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

/**
 * Split button: one primary body plus a
 * square chevron segment that opens its own menu. The joined edge is carried by
 * `data-part="start"` / `data-part="end"`, never by sibling position, so a
 * focus guard or an extra wrapper can never steal a corner.
 */
function SplitButton({
  label,
  menuLabel,
  items,
  onAction,
  variant = "default",
  size = "default",
  open,
  defaultOpen,
  onOpenChange,
  disabled = false,
  className,
  ref,
}: {
  label: React.ReactNode
  /** Accessible name for the menu trigger, e.g. "More ways to add an issue". */
  menuLabel: string
  items: SplitButtonAction[]
  onAction?: () => void
  variant?: "default" | "secondary" | "outline"
  size?: "default" | "lg"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  className?: string
  ref?: React.Ref<HTMLDivElement>
}) {
  const iconSize = size === "lg" ? "icon-lg" : "icon"
  return (
    <div
      ref={ref}
      role="group"
      aria-label={typeof label === "string" ? label : menuLabel}
      data-slot="split-button"
      data-size={size}
      data-variant={variant}
      className={cn(
        // One joined control: no gap. `data-part` owns the shared outer
        // corners so wrappers between the parts can never steal an edge.
        // The main part drops its right border; the trigger's left border is
        // the single divider (two adjoining borders read as a double line).
        "isolate inline-flex items-stretch [&>[data-part=start]]:rounded-r-none [&>[data-part=start]]:border-r-0 [&>[data-part=end]]:rounded-l-none",
        className
      )}
    >
      <Button
        data-slot="split-button-main"
        data-part="start"
        variant={variant}
        size={size === "lg" ? "lg" : "default"}
        disabled={disabled}
        onClick={onAction}
        className="relative focus-visible:z-10"
      >
        {label}
      </Button>
      <DropdownMenu
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        modal={false}
      >
        <DropdownMenuTrigger
          render={
            <Button
              data-slot="split-button-trigger"
              data-part="end"
              variant={variant}
              size={iconSize}
              disabled={disabled}
              aria-label={menuLabel}
              className={cn(
                "relative focus-visible:z-10 aria-expanded:brightness-95",
                // Filled variants have no visible border, so the seam is drawn
                // in a contrasting hairline. Outline uses its own 0.5px border.
                variant === "default" && "border-l-primary-foreground/25",
                variant === "secondary" && "border-l-line-block"
              )}
            />
          }
          aria-label={menuLabel}
        >
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={4} className="min-w-44">
          {items.map((item) => (
            <DropdownMenuItem
              key={item.label}
              variant={item.destructive ? "destructive" : "default"}
              disabled={item.disabled}
              onClick={item.onSelect}
            >
              {item.label}
              {item.shortcut ? (
                <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>
              ) : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  SplitButton,
  buttonGroupVariants,
}
