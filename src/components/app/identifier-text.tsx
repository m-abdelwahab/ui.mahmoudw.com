import { cn } from "cn"

export interface IdentifierTextProps {
  children: string
  className?: string
}

/** Issue identifier: 13/450, fg-3, tracking -0.26px. */
export function IdentifierText({ children, className }: IdentifierTextProps) {
  return (
    <span
      data-slot="identifier-text"
      className={cn(
        "shrink-0 text-sm font-ui tracking-[-0.26px] text-fg-3",
        className
      )}
    >
      {children}
    </span>
  )
}
