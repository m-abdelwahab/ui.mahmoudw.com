import * as React from "react"
import { cn } from "cn"

import { ArrowUpRightIcon } from "#/components/icons/icon"

export type LinkProps = React.ComponentProps<"a"> & {
  /** Adds the external-arrow glyph, opens a new tab and announces it. */
  external?: boolean
  /** `default` is body ink; `muted` recedes one rung. */
  variant?: "default" | "muted"
}

/**
 * Text link: inline, no underline at rest,
 * underline appears on hover, an arrow marks external destinations, and the
 * visited state is deliberately not styled (both link states share one ink).
 */
function Link({
  className,
  variant = "default",
  external = false,
  href,
  target,
  rel,
  children,
  ...props
}: LinkProps) {
  const opensNewTab = external && (target ?? "_blank") === "_blank"
  return (
    <a
      href={href}
      data-slot="link"
      data-variant={variant}
      data-external={external || undefined}
      target={external ? target ?? "_blank" : target}
      rel={external ? rel ?? "noreferrer noopener" : rel}
      className={cn(
        "group/link inline cursor-pointer rounded-xs underline-offset-2 outline-none transition-colors duration-hover-out hover:duration-instant hover:underline focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
        variant === "default"
          ? "text-fg-1 visited:text-fg-1 hover:decoration-fg-3"
          : "text-fg-2 visited:text-fg-2 hover:text-fg-1 hover:decoration-fg-4",
        className
      )}
      {...props}
    >
      {children}
      {external ? (
        <>
          {'\u00a0'}
          <ArrowUpRightIcon
            aria-hidden="true"
            className="inline size-3 align-[-0.1em] text-fg-3"
          />
          {opensNewTab ? (
            <span className="sr-only"> (opens in a new tab)</span>
          ) : null}
        </>
      ) : null}
    </a>
  )
}

export { Link }
