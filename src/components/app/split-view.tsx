import * as React from "react"
import { cn } from "cn"

/* ==========================================================================
   SplitView — list column + detail pane (spec §4.4 / §7.5):

   - list column 400 wide with a 0.5px line-panel divider
   - detail pane takes the remainder
   - below 640px the detail pane hides and the list goes full-width
     (approximation: the real responsive behaviour swaps panes on
     selection, which needs routing state this component deliberately
     doesn't own)
   ========================================================================== */

function SplitView({
  list,
  detail,
  listWidth = 400,
  className,
  listClassName,
  detailClassName,
}: {
  list: React.ReactNode
  detail?: React.ReactNode
  listWidth?: number
  className?: string
  listClassName?: string
  detailClassName?: string
}) {
  return (
    <div
      data-slot="split-view"
      className={cn("flex min-h-0 w-full", className)}
    >
      <div
        data-slot="split-view-list"
        style={listWidth !== 400 ? { width: listWidth } : undefined}
        className={cn(
          "flex min-h-0 w-full shrink-0 flex-col border-r-[0.5px] border-line-panel sm:w-[400px]",
          listClassName
        )}
      >
        {list}
      </div>
      <div
        data-slot="split-view-detail"
        className={cn(
          "hidden min-h-0 min-w-0 flex-1 sm:block",
          detailClassName
        )}
      >
        {detail}
      </div>
    </div>
  )
}

export { SplitView }
