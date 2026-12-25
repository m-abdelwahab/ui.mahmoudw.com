import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "group/alert relative grid w-full gap-x-2 gap-y-0.5 rounded-md border-[0.5px] border-line-block bg-raised p-3 text-left text-sm text-fg-2 has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "*:[svg]:text-fg-3",
        destructive:
          "border-destructive/30 text-destructive *:data-[slot=alert-description]:text-fg-2 *:[svg]:text-current",
        // Status variants carry the colour on the hairline and glyph; the
        // title stays fg-1 so amber/green never drops below AA as body text.
        success:
          "border-success/40 *:data-[slot=alert-description]:text-fg-2 *:[svg]:text-success",
        warning:
          "border-status-in-progress/50 *:data-[slot=alert-description]:text-fg-2 *:[svg]:text-status-in-progress",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium text-fg-1 group-data-[variant=destructive]/alert:text-destructive group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-fg-1",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-fg-2 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-fg-1 [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-3 right-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
