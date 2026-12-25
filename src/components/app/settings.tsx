import * as React from "react"
import { cn } from "cn"
import { ArrowLeftIcon, EllipsisIcon, GripVerticalIcon, PlusIcon, SquareIcon } from "#/components/icons/icon"

import { Button } from "#/components/ui/button.tsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu.tsx"
import { Input } from "#/components/ui/input.tsx"

/* ==========================================================================
   Settings primitives (spec §7.11 / §4b "Settings"):

   - SettingsLayout: own sidebar ("Back to app" + grouped nav, items 220 wide
     at x 12) and a 640px content column centred with the page H1 (24/600) +
     description (13 fg-3); content scrolls independently
   - SettingsSection: h3 15/500 fg-1 (wrapper pad 0 16) + 640 card; section
     gap ≈ 32
   - SettingsCard: `ul` rounded-[10px], 0.5px line-chip border so the grouping
     card matches the outline button, rows stacked with row dividers
   - SettingsRow: `li` min-h 65, p 16, gap 12 — label 13/500 + description
     12/450 fg-3 (gap 3) left, control (select 30h / switch / pill) right
   - SettingsListRow: 44px list-page row — drag handle ⋮⋮ on hover, 32px
     tinted icon tile, name, "Default" tag, count, ⋯ 32×32 menu 12px from the
     edge
   - CategoryHeader: 36px group row with `+` (statuses page grouping)
   - InlineCreateRow: icon button + name + description inputs +
     Cancel/Create
   ========================================================================== */

/* --------------------------------------------------------------------------
   SettingsLayout
   -------------------------------------------------------------------------- */

export interface SettingsNavItemLike {
  id: string
  label: string
}

export interface SettingsNavGroupLike {
  id: string
  label: string
  items: SettingsNavItemLike[]
}

const settingsNavItemClass = cn(
  "my-[1px] flex h-control w-full items-center gap-1.5 rounded-md pr-[9px] pl-2 text-left",
  "text-sm font-medium text-fg-nav transition-colors duration-hover-out",
  "hover:bg-nav-hover hover:text-fg-1 hover:duration-instant active:bg-nav-hover active:duration-instant",
  "outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
)

function SettingsLayout({
  title,
  description,
  nav,
  active,
  onNavigate,
  onBack,
  children,
  className,
}: {
  title: string
  description?: string
  nav: SettingsNavGroupLike[]
  active?: string
  onNavigate?: (id: string) => void
  onBack?: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="settings-layout"
      className={cn("flex h-full min-h-0 w-full bg-background", className)}
    >
      <aside
        data-slot="settings-sidebar"
        className="flex w-sidebar shrink-0 flex-col overflow-y-auto py-3"
      >
        <div className="px-3">
          <button
            type="button"
            onClick={onBack}
            className={settingsNavItemClass}
          >
            <ArrowLeftIcon className="size-3.5 shrink-0" aria-hidden="true" />
            Back to app
          </button>
        </div>
        <nav aria-label="Settings" className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
          {nav.map((group) => (
            <div key={group.id} className="mt-3 first:mt-1">
              {/* Caption text on the nav text line (sidebar x 12 + px-2 = 20). */}
              <div className="my-1 h-4 px-2 text-xs font-medium text-fg-3">
                {group.label}
              </div>
              {group.items.map((item) => {
                const isActive = item.id === active
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onNavigate?.(item.id)}
                    className={cn(
                      settingsNavItemClass,
                      isActive && "bg-nav-active text-fg-1"
                    )}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>
      </aside>
      <main
        data-slot="settings-content"
        className="min-h-0 min-w-0 flex-1 overflow-y-auto"
      >
        {/* 640px card + 2×24 gutters (spec §4b: settings card 640 wide). */}
        <div className="mx-auto w-full max-w-[688px] px-6 pt-16 pb-24">
          <div className="px-4">
            <h1 className="text-2xl font-semibold tracking-display text-fg-1">
              {title}
            </h1>
            {description ? (
              <p className="mt-1 text-sm font-[450] text-fg-3">{description}</p>
            ) : null}
          </div>
          <div className="mt-10 flex flex-col gap-8">{children}</div>
        </div>
      </main>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Section / card / row
   -------------------------------------------------------------------------- */

function SettingsSection({
  title,
  description,
  children,
  className,
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section data-slot="settings-section" className={cn("flex flex-col gap-6", className)}>
      <div className="px-4">
        <h3 className="text-[15px] font-medium text-fg-1">{title}</h3>
        {description ? (
          <p className="mt-0.5 text-xs font-[450] text-fg-3">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  )
}

function SettingsCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <ul
      data-slot="settings-card"
      className={cn(
        "m-0 flex list-none flex-col rounded-lg border-[0.5px] border-line-chip p-0",
        "[&>li+li]:border-t-[0.5px] [&>li+li]:border-line-chip",
        className
      )}
    >
      {children}
    </ul>
  )
}

function SettingsRow({
  label,
  description,
  children,
  className,
}: {
  label: React.ReactNode
  description?: React.ReactNode
  /** Right-hand control cluster: select (30h), switch, pill button… */
  children: React.ReactNode
  className?: string
}) {
  return (
    <li
      data-slot="settings-row"
      className={cn("flex min-h-[65px] items-center gap-3 p-4", className)}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-px">
        <span className="text-sm leading-4 font-medium text-fg-1">{label}</span>
        {description ? (
          <span className="text-xs leading-4 font-[450] text-fg-3">{description}</span>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-1">{children}</div>
    </li>
  )
}

/* --------------------------------------------------------------------------
   List-page row (labels / statuses / templates…)
   -------------------------------------------------------------------------- */

function SettingsListRow({
  icon,
  iconColor,
  name,
  tag,
  count,
  menu,
  onMenuClick,
  dragHandle = true,
  className,
}: {
  /** Any node; typically a 16px icon or a two-letter glyph. */
  icon: React.ReactNode
  /** Raw CSS colour (a content-palette token) tints the 32px tile. */
  iconColor?: string
  name: React.ReactNode
  /** Small tag after the name, e.g. "Default". */
  tag?: React.ReactNode
  count?: React.ReactNode
  /** Dropdown menu content; renders the ⋯ trigger when provided. */
  menu?: React.ReactNode
  onMenuClick?: () => void
  dragHandle?: boolean
  className?: string
}) {
  const menuButton = (
    <button
      type="button"
      aria-label={`Options for ${typeof name === "string" ? name : "row"}`}
      onClick={menu ? undefined : onMenuClick}
      className="flex size-control-lg shrink-0 items-center justify-center rounded-action-32 text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:bg-control-hover active:duration-instant focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
    >
      <EllipsisIcon className="size-3.5" aria-hidden="true" />
    </button>
  )

  return (
    <li
      data-slot="settings-list-row"
      className={cn(
        "group/row flex h-row items-center gap-2 pr-3 pl-1",
        "rounded-card-row transition-colors duration-hover-out hover:bg-row-hover hover:duration-instant",
        className
      )}
    >
      {dragHandle ? (
        <span
          aria-hidden="true"
          className="ml-1 flex size-5 shrink-0 cursor-grab items-center justify-center rounded-xs text-fg-4 opacity-0 transition-opacity duration-hover-out group-hover/row:opacity-100"
        >
          <GripVerticalIcon className="size-3.5" />
        </span>
      ) : null}
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-md text-fg-2 [&_svg]:size-4"
        style={
          iconColor
            ? {
                backgroundColor: `color-mix(in oklab, ${iconColor} 18%, transparent)`,
                color: iconColor,
              }
            : undefined
        }
      >
        {icon}
      </span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="truncate text-sm font-medium text-fg-1">{name}</span>
        {tag}
      </span>
      <span className="min-w-0 flex-1 truncate text-xs font-[450] text-fg-3">
        {count}
      </span>
      {menu ? (
        <DropdownMenu>
          <DropdownMenuTrigger render={menuButton} />
          <DropdownMenuContent align="end" className="w-44">
            {menu}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        menuButton
      )}
    </li>
  )
}

/* --------------------------------------------------------------------------
   Statuses page pieces
   -------------------------------------------------------------------------- */

/** 36px category band with the `+` affordance (Backlog / Unstarted / …). */
function CategoryHeader({
  label,
  onAdd,
  className,
}: {
  label: React.ReactNode
  onAdd?: () => void
  className?: string
}) {
  return (
    <li
      data-slot="category-header"
      className={cn(
        "flex h-group items-center gap-2 rounded-md bg-transparent pr-2 pl-2",
        className
      )}
    >
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-fg-1">
        {label}
      </span>
      {onAdd ? (
        <button
          type="button"
          aria-label={`Add status to ${typeof label === "string" ? label : "group"}`}
          onClick={onAdd}
          className="flex size-6 shrink-0 items-center justify-center rounded-action-24 text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:bg-control-hover active:duration-instant focus-visible:outline-1 focus-visible:outline-ring"
        >
          <PlusIcon className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </li>
  )
}

/**
 * Inline create row: icon button + name + description inputs +
 * Cancel / Create (Enter submits the name).
 */
function InlineCreateRow({
  onCancel,
  onCreate,
  placeholderName = "Name",
  placeholderDescription = "Description…",
  className,
}: {
  onCancel: () => void
  onCreate?: (name: string, description: string) => void
  placeholderName?: string
  placeholderDescription?: string
  className?: string
}) {
  const [name, setName] = React.useState("")
  const [description, setDescription] = React.useState("")

  const submit = () => {
    if (!name.trim()) return
    onCreate?.(name.trim(), description.trim())
    setName("")
    setDescription("")
  }

  return (
    <li
      data-slot="inline-create-row"
      className={cn("flex h-row items-center gap-2 pr-3 pl-1", className)}
    >
      <span
        aria-hidden="true"
        className="ml-1 flex size-5 shrink-0 items-center justify-center text-fg-4"
      />
      <button
        type="button"
        aria-label="Choose icon"
        className="flex size-8 shrink-0 items-center justify-center rounded-md border-[0.5px] border-line-chip text-fg-3 transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-1 focus-visible:outline-ring"
      >
        <SquareIcon className="size-4" />
      </button>
      <Input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder={placeholderName}
        autoFocus
        onKeyDown={(event) => {
          if (event.key === "Enter") submit()
          if (event.key === "Escape") onCancel()
        }}
        className="h-control w-40"
      />
      <Input
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder={placeholderDescription}
        className="h-control min-w-0 flex-1"
      />
      <div className="flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="default" size="sm" disabled={!name.trim()} onClick={submit}>
          Create
        </Button>
      </div>
    </li>
  )
}

export {
  SettingsLayout,
  SettingsSection,
  SettingsCard,
  SettingsRow,
  SettingsListRow,
  CategoryHeader,
  InlineCreateRow,
}
