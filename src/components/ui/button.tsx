import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding whitespace-nowrap transition-colors duration-hover-out outline-none select-none hover:duration-instant active:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-60 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        // Primary action: black (light) / white (dark), one shadow rung, press dims.
        default:
          "bg-primary text-primary-foreground shadow-button hover:bg-primary/90 active:brightness-90",
        // Filled control: one rung lighter on hover, bg snaps on press.
        secondary:
          "bg-control text-secondary-foreground hover:bg-control-hover active:bg-control-hover",
        // Transparent + 0.5px hairline: hover fill + text lifts one rung.
        outline:
          "border-[0.5px] border-line-chip bg-transparent text-fg-2 hover:bg-control-hover hover:text-fg-1 active:bg-control-hover aria-expanded:bg-control-hover aria-expanded:text-fg-1",
        ghost:
          "bg-transparent hover:bg-control-hover hover:text-fg-1 active:bg-control-hover aria-expanded:bg-control-hover aria-expanded:text-fg-1",
        destructive:
          "bg-destructive text-on-solid shadow-button hover:bg-destructive/90 active:brightness-90",
        // Dark translucent control floating over imagery/video/3D: scrim
        // surface, on-solid-line hairline, media ink, one-channel hover fill.
        media:
          "border-[0.5px] border-on-solid-line bg-media-scrim text-on-solid shadow-button hover:bg-on-solid-fill-hover hover:text-on-solid active:bg-on-solid-fill-hover aria-expanded:bg-on-solid-fill-hover aria-expanded:text-on-solid",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        // 28 default control (spec §4b/§5.1): 12px/500, 14px icons, 6px gap.
        default:
          "h-control gap-1.5 rounded-action-28 px-2.5 text-xs font-medium has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2",
        // 24 chip.
        xs: "h-chip gap-1 rounded-action-24 px-2 text-xs font-medium has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        // 28, tighter padding.
        sm: "h-control gap-1 rounded-action-28 px-2 text-xs font-medium has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-1.5",
        // 32 large control: 13px/500.
        lg: "h-control-lg gap-1.5 rounded-action-32 px-3 text-sm font-medium has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-2.5",
        // Icon-only controls are square: 28 / 24 / 24 / 32.
        icon: "size-control rounded-action-28 p-0",
        "icon-xs": "size-chip rounded-action-24 p-0",
        "icon-sm": "size-chip rounded-action-24 p-0",
        "icon-lg": "size-control-lg rounded-action-32 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/** Icon-only sizes render a square control and require an accessible name. */
const ICON_SIZES = ["icon", "icon-xs", "icon-sm", "icon-lg"] as const
type IconSize = (typeof ICON_SIZES)[number]
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>

/** `aria-label` is required only when `size` is exactly an icon size. */
type IconLabelRequirement<S> = [S] extends [IconSize]
  ? { "aria-label": string }
  : { "aria-label"?: string }

export type ButtonProps<S extends ButtonSize | undefined = undefined> = Omit<
  ButtonPrimitive.Props,
  "size"
> &
  Omit<VariantProps<typeof buttonVariants>, "size"> & {
    size?: S
  } & IconLabelRequirement<S>

function Button<S extends ButtonSize | undefined = undefined>(
  props: ButtonProps<S>
) {
  const { className, variant = "default", size = "default", ...rest } =
    props as ButtonProps<undefined>
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...rest}
    />
  )
}

export { Button, buttonVariants }
