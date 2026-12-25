import * as React from "react"
import { cn } from "cn"
import {
  EllipsisIcon,
  PanelLeftIcon,
  PlusIcon,
  StarIcon,
} from "#/components/icons/icon"

import { Button } from "#/components/ui/button.tsx"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "#/components/ui/breadcrumb.tsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu.tsx"
import { useAppShell } from "./app-shell.tsx"

/* ==========================================================================
   PageHeader — List-page header (spec §4.3 / §4b "Header & toolbar"):

   - 44px row, padding 0 8 (detail pages: 0 12 0 8)
   - left: breadcrumb + ☆ favorite toggle + ⋯ options menu
   - right: 28px icon buttons (gap 6) + optional ghost "+ New issue" pill
   - optional SubToolbar: a second 44px row (pill tabs + right cluster) so a
     list-page header totals 88px
   - below ~900px (AppShell drawer mode) a hamburger appears before the
     breadcrumb
   ========================================================================== */

export interface Crumb {
  label: string
  href?: string
}

const iconButtonClass = cn(
  "flex size-control shrink-0 items-center justify-center rounded-action-28 text-fg-3",
  "transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant",
  "active:bg-control-hover active:duration-instant",
  "outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
)

/** Header row: breadcrumb + favorite + ⋯ on the left, actions on the right. */
function PageHeader({
  crumbs = [],
  breadcrumb,
  favorite,
  onFavoriteToggle,
  options,
  onOptionsClick,
  actions,
  newIssue,
  onNewIssue,
  detail = false,
  subToolbar,
  className,
}: {
  /** Convenience breadcrumb trail; overridden by `breadcrumb`. */
  crumbs?: Crumb[]
  /** Custom breadcrumb node (ui/breadcrumb) replacing `crumbs`. */
  breadcrumb?: React.ReactNode
  /** Favorite state; undefined hides the ☆ toggle. */
  favorite?: boolean
  onFavoriteToggle?: () => void
  /** Content of the ⋯ dropdown; without it the ⋯ is a plain button. */
  options?: React.ReactNode
  onOptionsClick?: () => void
  /** Right cluster (icon buttons); rendered inside a gap-1.5 flex. */
  actions?: React.ReactNode
  /** Shows the ghost "+ New issue" pill. */
  newIssue?: boolean
  onNewIssue?: () => void
  /** Detail-page padding: 0 12 0 8 instead of 0 8. */
  detail?: boolean
  /** Optional second 44px row (pill tabs + right cluster). */
  subToolbar?: React.ReactNode
  className?: string
}) {
  const shell = useAppShell()

  const optionsButton = (
    <button
      type="button"
      aria-label="Options"
      onClick={options ? undefined : onOptionsClick}
      className={iconButtonClass}
    >
      <EllipsisIcon className="size-3.5" aria-hidden="true" />
    </button>
  )

  return (
    <div data-slot="page-header" className={cn("flex shrink-0 flex-col", className)}>
      <div
        className={cn(
          "flex h-header items-center justify-between gap-2 pr-2 pl-2",
          detail && "pr-2 pl-3"
        )}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          {shell?.isDrawer ? (
            <button
              type="button"
              aria-label="Open navigation"
              onClick={shell.openSidebar}
              className={iconButtonClass}
            >
              <PanelLeftIcon className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
          {breadcrumb ?? (
            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="text-sm">
                {crumbs.map((crumb, index) => {
                  const isLast = index === crumbs.length - 1
                  return (
                    <React.Fragment key={`${crumb.label}-${index}`}>
                      <BreadcrumbItem className="min-w-0">
                        {isLast ? (
                          <BreadcrumbPage className="truncate font-medium text-fg-1">
                            {crumb.label}
                          </BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink href={crumb.href} className="truncate">
                            {crumb.label}
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                      {!isLast && <BreadcrumbSeparator />}
                    </React.Fragment>
                  )
                })}
              </BreadcrumbList>
            </Breadcrumb>
          )}
          {favorite !== undefined ? (
            <button
              type="button"
              role="switch"
              aria-checked={favorite}
              aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
              onClick={onFavoriteToggle}
              className={iconButtonClass}
            >
              <StarIcon
                aria-hidden="true"
                className={cn(
                  "size-3.5",
                  favorite && "fill-current text-fg-1"
                )}
              />
            </button>
          ) : null}
          {options ? (
            <DropdownMenu>
              <DropdownMenuTrigger render={optionsButton} />
              <DropdownMenuContent align="start" className="w-52">
                {options}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            optionsButton
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {newIssue ? (
            <Button
              variant="ghost"
              size="sm"
              className="pr-2.5 pl-2"
              onClick={onNewIssue}
            >
              <PlusIcon aria-hidden="true" />
              New issue
            </Button>
          ) : null}
          {actions}
        </div>
      </div>
      {subToolbar}
    </div>
  )
}

/* --------------------------------------------------------------------------
   SubToolbar — second 44px row: pill tabs left, right cluster
   -------------------------------------------------------------------------- */

function PillTabs({
  items,
  value,
  onChange,
  className,
  gap = 4,
}: {
  items: { id: string; label: string }[]
  value: string
  onChange?: (id: string) => void
  className?: string
  /** Tab gap: 4 for issue tabs, 6–8 elsewhere (spec §4.1). */
  gap?: number
}) {
  return (
    <div
      role="tablist"
      data-slot="pill-tabs"
      style={{ gap }}
      className={cn("flex items-center", className)}
    >
      {items.map((item) => {
        const active = item.id === value
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange?.(item.id)}
            className={cn(
              "flex h-control items-center rounded-action-28 px-[10px] text-xs font-medium whitespace-nowrap",
              "transition-colors duration-hover-out outline-none hover:duration-instant active:duration-instant",
              "focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
              active
                ? "bg-control text-fg-1"
                : "bg-transparent text-fg-2 hover:bg-control-hover hover:text-fg-1 active:bg-control-hover"
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

function SubToolbar({
  left,
  right,
  className,
}: {
  left?: React.ReactNode
  right?: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="sub-toolbar"
      className={cn("flex h-header items-center justify-between gap-6 pr-2 pl-2", className)}
    >
      {/* Tab box at left inset 10 (spec §4.1: row pad 8 + container pad 2). */}
      <div className="flex min-w-0 items-center gap-2">{left}</div>
      <div className="flex shrink-0 items-center gap-1.5">{right}</div>
    </div>
  )
}

export { PageHeader, PillTabs, SubToolbar }
