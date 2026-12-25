import * as React from "react"
import { cn } from "cn"
import {
  BotIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CircleDotIcon,
  CircleHelpIcon,
  CircleUserIcon,
  DownloadIcon,
  EllipsisIcon,
  FileTextIcon,
  GitPullRequestIcon,
  HouseIcon,
  InboxIcon,
  PlusIcon,
  Rows3Icon,
  SearchIcon,
  SquareKanbanIcon,
  UserPlusIcon,
  type LucideIcon,
} from "#/components/icons/icon"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "#/components/ui/collapsible.tsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu.tsx"
import {
  primaryNav,
  favoritesSection,
  teamSections,
  teams,
  trySection,
  workspace,
  workspaceSections,
  type NavItem as NavItemData,
  type NavSection as NavSectionData,
} from "#/demo/workspace.ts"

/* ==========================================================================
   NavSidebar — Sidebar structure (spec §4.2 / §4b):

   - top row: workspace switcher (16px avatar tile r4 + name 13/500 + chevron,
     h-7 r10) + search + new-issue icon buttons (28, round, bg-control)
   - primary links: Inbox (count badge) · My issues · Reviews (unread dot) ·
     Documents · Agent
   - collapsible sections "Workspace" (Favorites nested inside, child rows) /
     "Your teams" → team → Issues, Projects, Views / "Try" — collapse state
     persisted in
     localStorage, animated with a critically-damped spring feel
     (~120ms ease-out-expo; implemented with duration-quick ease-out-expo)
   - items: h-7, rounded-md, pl-2 pr-[9px] gap 6, icon 14, 13/500 text-fg-nav,
     margin 1px 0, hover bg-nav-hover + fg-1 (instant in / 150ms out),
     active bg-nav-active fg-1
   - section headers: 12/500 fg-3, text-only hover → fg-1, ▸/▾ chevron
   - bottom bar: logo mark left, help right (outside the panel)
   ========================================================================== */

const iconMap: Record<string, LucideIcon> = {
  inbox: InboxIcon,
  "circle-user": CircleUserIcon,
  "git-pull-request": GitPullRequestIcon,
  "file-text": FileTextIcon,
  bot: BotIcon,
  "square-kanban": SquareKanbanIcon,
  "rows-3": Rows3Icon,
  ellipsis: EllipsisIcon,
  house: HouseIcon,
  "circle-dot": CircleDotIcon,
  download: DownloadIcon,
  "user-plus": UserPlusIcon,
}

/** Simplified workspace mark (diagonal rounded strokes). */
function WorkspaceMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="text-fg-3"
      >
        <path d="M2.6 10.4l3 3" />
        <path d="M2.6 6.3l7.1 7.1" />
        <path d="M3.4 3.2l9.4 9.4" />
        <path d="M6.8 2.6l6.6 6.6" />
        <path d="M10.8 2.7l2.5 2.5" />
      </g>
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Collapse persistence (localStorage)
   -------------------------------------------------------------------------- */

const COLLAPSED_KEY = "app-sidebar-collapsed-sections"

function readCollapsedSections(): Set<string> {
  if (typeof window === "undefined") return new Set()
  try {
    const raw = window.localStorage.getItem(COLLAPSED_KEY)
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set()
  } catch {
    return new Set()
  }
}

function writeCollapsedSections(collapsed: Set<string>) {
  try {
    window.localStorage.setItem(COLLAPSED_KEY, JSON.stringify([...collapsed]))
  } catch {
    // Private mode / storage full — collapse state just won't persist.
  }
}

function useCollapsedSections() {
  // Start empty so SSR and the first client render match (localStorage is a
  // client-only concern — reading it during render breaks hydration on
  // reload), then adopt the persisted set after mount.
  const [collapsed, setCollapsed] = React.useState<Set<string>>(() => new Set())

  React.useEffect(() => {
    const stored = readCollapsedSections()
    if (stored.size > 0) setCollapsed(stored)
  }, [])

  const toggle = React.useCallback((id: string) => {
    setCollapsed((previous) => {
      const next = new Set(previous)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      writeCollapsedSections(next)
      return next
    })
  }, [])

  return { collapsed, toggle }
}

/* --------------------------------------------------------------------------
   Pieces
   -------------------------------------------------------------------------- */

const navItemClass = cn(
  "my-[1px] flex h-control items-center gap-1.5 rounded-md pl-2 pr-[9px]",
  "text-sm font-medium text-fg-nav transition-colors duration-hover-out",
  "hover:bg-nav-hover hover:text-fg-1 hover:duration-instant active:bg-nav-hover active:duration-instant",
  "outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
)

function NavItem({
  item,
  active,
  onSelect,
  depth = 0,
}: {
  item: NavItemData
  active?: boolean
  onSelect?: (id: string) => void
  depth?: number
}) {
  const Icon = iconMap[item.icon] ?? CircleDotIcon
  return (
    <a
      href={item.href}
      aria-current={active ? "page" : undefined}
      data-slot="nav-item"
      onClick={() => onSelect?.(item.id)}
      className={cn(
        navItemClass,
        active ? "bg-nav-active text-fg-1" : "bg-transparent",
        // One column deeper: the child icon starts where the parent's label
        // starts (pl-2 + icon 14 + gap 6 = 28 → icon box at sidebar x 40,
        // label at x 60). Spec §4b sidebar grammar.
        depth > 0 && "pl-[28px]"
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.unreadDot ? (
        <span
          aria-label="Unread"
          className="size-1.5 shrink-0 rounded-dot bg-fg-1"
        />
      ) : null}
      {item.badgeCount ? (
        <span className="shrink-0 text-xs text-fg-3 tabular-nums">
          {item.badgeCount}
        </span>
      ) : null}
    </a>
  )
}

function NavSection({
  section,
  collapsed,
  onToggle,
  activeId,
  onSelect,
  teams,
  /** Rendered as a nested collapsible INSIDE this section (spec §4.2:
   * Favorites lives inside Workspace, items as child rows). */
  nested,
  nestedCollapsed = false,
}: {
  section: NavSectionData
  collapsed: boolean
  onToggle: (id: string) => void
  activeId?: string
  onSelect?: (id: string) => void
  /** When true, children get the team-depth indent. */
  teams?: boolean
  nested?: NavSectionData
  nestedCollapsed?: boolean
}) {
  return (
    <Collapsible open={!collapsed} onOpenChange={() => onToggle(section.id)}>
      <div className="mt-2 first:mt-1">
        <CollapsibleTrigger
          data-slot="nav-section-header"
          className={cn(
            "group/section my-[1px] ml-[4px] flex h-control items-center gap-1 rounded-md px-1",
            "text-xs font-medium text-fg-3 transition-colors duration-hover-out hover:text-fg-1 hover:duration-instant",
            "outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          )}
        >
          {collapsed ? (
            <ChevronRightIcon
              className="size-4 shrink-0 transition-transform duration-quick"
              aria-hidden="true"
            />
          ) : (
            <ChevronDownIcon
              className="size-4 shrink-0 transition-transform duration-quick"
              aria-hidden="true"
            />
          )}
          {section.label}
        </CollapsibleTrigger>
        <CollapsibleContent>
          {section.items.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              depth={teams ? 1 : 0}
              active={activeId === item.id}
              onSelect={onSelect}
            />
          ))}
          {nested ? (
            <Collapsible
              open={!nestedCollapsed}
              onOpenChange={() => onToggle(nested.id)}
            >
              <div>
                <CollapsibleTrigger
                  data-slot="nav-section-header"
                  className={cn(
                    "group/section my-[1px] ml-[28px] flex h-control items-center gap-1 rounded-md px-1",
                    "text-xs font-medium text-fg-3 transition-colors duration-hover-out hover:text-fg-1 hover:duration-instant",
                    "outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
                  )}
                >
                  {nestedCollapsed ? (
                    <ChevronRightIcon
                      className="size-4 shrink-0 transition-transform duration-quick"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronDownIcon
                      className="size-4 shrink-0 transition-transform duration-quick"
                      aria-hidden="true"
                    />
                  )}
                  {nested.label}
                </CollapsibleTrigger>
                <CollapsibleContent>
                  {nested.items.map((item) => (
                    <NavItem
                      key={item.id}
                      item={item}
                      depth={1}
                      active={activeId === item.id}
                      onSelect={onSelect}
                    />
                  ))}
                </CollapsibleContent>
              </div>
            </Collapsible>
          ) : null}
        </CollapsibleContent>
      </div>
    </Collapsible>
  )
}

/* --------------------------------------------------------------------------
   Sidebar
   -------------------------------------------------------------------------- */

function NavSidebar({
  className,
  onNavigate,
  activeId: activeIdProp,
}: {
  className?: string
  onNavigate?: (id: string) => void
  /** Controlled active item (uncontrolled internal state is the default). */
  activeId?: string
}) {
  const { collapsed, toggle } = useCollapsedSections()
  const [innerActiveId, setActiveId] = React.useState(primaryNav[0]?.id)
  const activeId = activeIdProp ?? innerActiveId

  const select = React.useCallback(
    (id: string) => {
      setActiveId(id)
      onNavigate?.(id)
    },
    [onNavigate]
  )

  const sections = [...workspaceSections, ...teamSections(teams), trySection]

  return (
    <div
      data-slot="nav-sidebar"
      className={cn("flex h-full min-h-0 flex-col pt-3", className)}
    >
      {/* Top row: switcher + search + new issue */}
      <div className="flex shrink-0 items-center gap-1 px-3 pb-2">
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              "ml-1 flex h-control w-[124px] shrink-0 items-center gap-1.5 rounded-md pr-2 pl-1",
              "transition-colors duration-hover-out hover:bg-nav-hover hover:duration-instant",
              "outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
            )}
          >
            <span className="flex h-6 shrink-0 items-center">
              <span className="flex size-4 items-center justify-center rounded-xs bg-avatar text-[9px] leading-none font-medium text-on-solid">
                {workspace.initials}
              </span>
            </span>
            <span className="min-w-0 flex-1 truncate text-left text-sm font-medium text-fg-1">
              {workspace.name}
            </span>
            <ChevronDownIcon
              className="size-3.5 shrink-0 text-fg-3"
              aria-hidden="true"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>{workspace.name}</DropdownMenuLabel>
            <DropdownMenuItem>
              <CircleUserIcon aria-hidden="true" />
              Account settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <UserPlusIcon aria-hidden="true" />
              Invite people
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <button
          type="button"
          aria-label="Search"
          className="ml-auto flex size-control shrink-0 items-center justify-center rounded-action-28 text-fg-nav transition-colors duration-hover-out hover:bg-nav-hover hover:text-fg-1 hover:duration-instant active:bg-nav-hover active:duration-instant outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
        >
          <SearchIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="New issue"
          className="flex size-control shrink-0 items-center justify-center rounded-action-28 bg-control text-fg-2 transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:bg-control-hover active:duration-instant outline-none focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
        >
          <PlusIcon className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Primary links */}
      <nav aria-label="Primary" className="min-h-0 flex-1 overflow-y-auto px-3">
        {primaryNav.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            active={activeId === item.id}
            onSelect={select}
          />
        ))}
        {sections.map((section) => (
          <NavSection
            key={section.id}
            section={section}
            collapsed={collapsed.has(section.id)}
            onToggle={toggle}
            activeId={activeId}
            onSelect={select}
            teams={section.id.startsWith("team-")}
            nested={section.id === "workspace" ? favoritesSection : undefined}
            nestedCollapsed={collapsed.has(favoritesSection.id)}
          />
        ))}
      </nav>

      {/* Bottom bar: logo mark left, help right — outside the panel */}
      <div className="flex h-9 shrink-0 items-center justify-between px-6">
        <a
          href="#"
          aria-label="mahmoudw.com"
          className="flex size-6 items-center justify-center rounded-md outline-none focus-visible:outline-1 focus-visible:outline-ring"
        >
          <WorkspaceMark className="size-4" />
        </a>
        <button
          type="button"
          aria-label="Help"
          className="flex size-6 items-center justify-center rounded-action-24 text-fg-3 transition-colors duration-hover-out hover:text-fg-1 hover:duration-instant outline-none focus-visible:outline-1 focus-visible:outline-ring"
        >
          <CircleHelpIcon className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}


export { NavSidebar, NavItem, NavSection, WorkspaceMark }
