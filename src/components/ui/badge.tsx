import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-chip border-[0.5px] px-2 py-0 text-xs font-ui whitespace-nowrap transition-colors duration-hover-out outline-none hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        // Brand chip: primary fill, no border.
        default:
          "border-transparent bg-primary text-primary-foreground [a]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-control text-fg-2 [a]:hover:bg-control-hover",
        outline:
          "border-line-chip bg-transparent text-fg-2 [a]:hover:bg-control-hover",
        destructive:
          "border-destructive/30 bg-transparent text-destructive [a]:hover:bg-destructive/10",
        ghost: "border-transparent hover:bg-control-hover hover:text-fg-1",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
      },
      size: {
        // Chip: 24.
        default: "h-chip",
        sm: "h-5 gap-1 px-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant, size }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
