import * as React from "react"
import { cn } from "cn"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-sm"
    >
      <table
        data-slot="table"
        className={cn(
          // Separate borders keep 0 spacing while allowing rounded cells on
          // selected rows. Cell borders (not row borders) draw the hairlines.
          "w-full border-separate border-spacing-0 caption-bottom text-sm",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:h-9 [&_th]:border-b-[0.5px] [&_th]:border-line-chip [&_tr]:hover:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child>td]:border-b-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-band font-medium [&>tr>td]:border-t-[0.5px] [&>tr>td]:border-line-chip",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "h-11 transition-colors duration-hover-out hover:bg-row-hover hover:duration-instant has-aria-expanded:bg-row-hover",
        // Selected rows are filled by their cells; keep the row itself clear so
        // hover can't paint square corner nubs behind the rounded cells.
        "[&[data-selected]:hover]:bg-transparent [&[aria-selected=true]:hover]:bg-transparent",
        // Row rules live on the cells so a selected run can clip its corners.
        "[&>td]:border-b-[0.5px] [&>td]:border-line-chip",
        // Selected fill is painted on the cells (not the row) so the outer
        // corners actually clip instead of showing a square row underneath.
        "[&:is([data-selected],[aria-selected=true],[data-state=selected])>td]:bg-selected",
        // A lone selected row rounds the left edge of its first cell and the
        // right edge of its last cell (all four corners).
        "[&:is([data-selected],[aria-selected=true],[data-state=selected])>td:first-child]:rounded-l-md",
        "[&:is([data-selected],[aria-selected=true],[data-state=selected])>td:last-child]:rounded-r-md",
        // Runs: square the sides that touch another selected row.
        "[&[data-selected][data-sel-start=false]>td:first-child]:rounded-tl-none",
        "[&[data-selected][data-sel-start=false]>td:last-child]:rounded-tr-none",
        "[&[data-selected][data-sel-end=false]>td:first-child]:rounded-bl-none",
        "[&[data-selected][data-sel-end=false]>td:last-child]:rounded-br-none",
        // One continuous block: no divider between two selected rows.
        "[&[data-selected][data-sel-end=false]>td]:border-b-transparent",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-9 px-3 text-left align-middle text-xs font-[450] whitespace-nowrap text-fg-3 [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3 align-middle text-sm whitespace-nowrap text-fg-2 [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-xs text-fg-3", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
