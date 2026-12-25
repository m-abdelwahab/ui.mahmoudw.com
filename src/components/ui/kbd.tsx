import { cn } from "cn"

export type KbdTone = "default" | "media"

function Kbd({
  className,
  tone = "default",
  ...props
}: React.ComponentProps<"kbd"> & { tone?: KbdTone }) {
  return (
    <kbd
      data-slot="kbd"
      data-tone={tone}
      className={cn(
        "pointer-events-none inline-flex h-[17px] w-fit min-w-[18px] items-center justify-center gap-0.5 rounded-keycap border-[0.5px] px-1 text-2xs font-normal select-none [&_svg:not([class*='size-'])]:size-3",
        tone === "media"
          ? "border-on-solid-line bg-on-solid-fill text-on-solid"
          : "border-line-chip bg-control text-fg-icon",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-0.5", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
