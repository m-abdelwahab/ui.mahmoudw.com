import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cn } from "cn"

function Avatar({
  className,
  size = "default",
  shape = "person",
  ...props
}: AvatarPrimitive.Root.Props & {
  /** 16 / 20 / 24 / 32. */
  size?: "sm" | "md" | "default" | "lg"
  /** `tile` is the neutral object avatar (companies, deals, teams). */
  shape?: "person" | "tile"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-shape={shape}
      className={cn(
        "group/avatar relative flex shrink-0 rounded-avatar select-none after:absolute after:inset-0 after:rounded-avatar after:border after:border-line-chip data-[size=lg]:size-8 data-[size=md]:size-5 data-[size=sm]:size-4 size-6",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-avatar object-cover",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-avatar bg-avatar font-[450] text-on-solid group-data-[size=lg]/avatar:text-[11px] group-data-[size=md]/avatar:text-[10px] group-data-[size=sm]/avatar:text-[9px] text-[10px] group-data-[shape=tile]/avatar:bg-control group-data-[shape=tile]/avatar:text-fg-2 [&>svg]:size-3 group-data-[size=lg]/avatar:[&>svg]:size-3.5 group-data-[size=sm]/avatar:[&>svg]:size-2.5",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-avatar-badge bg-primary text-primary-foreground ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-1.5 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2 group-data-[size=default]/avatar:[&>svg]:size-1.5",
        "group-data-[size=md]/avatar:size-2 group-data-[size=md]/avatar:[&>svg]:size-1.5",
        "group-data-[size=lg]/avatar:size-2.5 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-1 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-6 shrink-0 items-center justify-center rounded-avatar bg-avatar font-[450] text-[10px] text-on-solid ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-8 group-has-data-[size=lg]/avatar-group:text-[11px] group-has-data-[size=sm]/avatar-group:size-4 group-has-data-[size=sm]/avatar-group:text-[9px] group-has-data-[size=md]/avatar-group:size-5 group-has-data-[size=md]/avatar-group:text-[10px] [&>svg]:size-3.5 group-has-data-[size=lg]/avatar-group:[&>svg]:size-4 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
