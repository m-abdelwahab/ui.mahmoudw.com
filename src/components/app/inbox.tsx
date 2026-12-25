import * as React from "react"
import { cn } from "cn"
import {
  BellIcon,
  CalendarX2Icon,
  ClockIcon,
  EllipsisIcon,
  ListFilterIcon,
  SlidersHorizontalIcon,
} from "#/components/icons/icon"

import { SplitView } from "./split-view.tsx"
import { InboxDetailEmpty } from "./empty-states.tsx"
import {
  notifications as defaultNotifications,
  type NotificationPriority,
  type NotificationStatus,
  type WorkspaceNotification,
} from "#/demo/workspace.ts"
import type { IssuePriority } from "#/demo/issues"
import { PriorityGlyphPaths, priorityColor } from "./priority-icon.tsx"
import { StatusGlyphPaths, statusColor } from "./status-icon.tsx"
import { computeSelectionEdges } from "#/lib/selection"

/* ==========================================================================
   Inbox — split view with keyboard navigation (spec §7.5):

   - header 44px: title "Inbox" + ⋯, right icon buttons (unread filter,
     filter, display) gap 6
   - list column 400 wide (divider 0.5px line-panel) + detail pane
   - rows 55px, rounded-md, no vertical gap (pitch 55): 30px type icon tile,
     unread dot (fg-1 — no chromatic accent) + title 13/500 fg-1 (read =
     fg-2), subtitle 12/450 fg-3, right relative time 12 fg-3 + status and
     priority mini icons
   - hover bg-row-hover (instant in / 150ms out), selected bg-selected,
      J/K/↑/↓ move the keyboard cursor (data-keyboard-active), Enter
      opens the notification under the cursor, Esc clears cursor + selection
   - detail pane shows the selected notification, or the illustrated
     "N unread notifications" empty state when nothing is selected
   ========================================================================== */

/* --------------------------------------------------------------------------
   Status + priority glyphs (Hugeicons square family) — shared grammar with
   the issue rows, using the option's token colour.
   -------------------------------------------------------------------------- */

const PRIORITY_MAP: Record<NotificationPriority, IssuePriority> = {
  0: "none",
  1: "low",
  2: "medium",
  3: "urgent",
}

function StatusDonut({ status }: { status: NotificationStatus }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="size-3.5 shrink-0"
      aria-hidden="true"
      style={{ color: statusColor[status] }}
    >
      <StatusGlyphPaths status={status} />
    </svg>
  )
}

function PriorityBars({ priority }: { priority: NotificationPriority }) {
  const key = PRIORITY_MAP[priority]
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="size-3.5 shrink-0"
      aria-hidden="true"
      style={{ color: priorityColor[key] }}
    >
      <PriorityGlyphPaths priority={key} />
    </svg>
  )
}

function NotificationTypeIcon({ type }: { type: WorkspaceNotification["type"] }) {
  if (type === "reminder") {
    return <ClockIcon className="size-4" aria-hidden="true" />
  }
  if (type === "overdue") {
    return <CalendarX2Icon className="size-4 text-fg-2" aria-hidden="true" />
  }
  if (type === "welcome") {
    // Simplified workspace mark (diagonal rounded strokes).
    return (
      <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true" fill="none">
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M2.6 10.4l3 3" />
          <path d="M2.6 6.3l7.1 7.1" />
          <path d="M3.4 3.2l9.4 9.4" />
          <path d="M6.8 2.6l6.6 6.6" />
          <path d="M10.8 2.7l2.5 2.5" />
        </g>
      </svg>
    )
  }
  // Issue: filled dot in an outline circle.
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true" fill="none">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="2.5" fill="currentColor" />
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Rows
   -------------------------------------------------------------------------- */

const rowClass = cn(
  "flex h-[55px] w-full shrink-0 items-center gap-3 rounded-md px-2 text-left",
  "transition-colors duration-hover-out outline-none hover:bg-row-hover hover:duration-instant",
  "focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
  "data-selected:bg-selected data-selected:hover:bg-selected",
  // Grouped selection: lone rows round all four corners, run starts drop the
  // bottom pair, run ends drop the top pair, middles stay square.
  "data-selected:rounded-md",
  "[&[data-selected][data-sel-start=false]]:rounded-t-none",
  "[&[data-selected][data-sel-end=false]]:rounded-b-none",
  // Keyboard cursor, same treatment as the issue rows (IssueList).
  "data-keyboard-active:outline data-keyboard-active:outline-[0.5px] data-keyboard-active:outline-fg-3 data-keyboard-active:-outline-offset-1"
)

function InboxRow({
  item,
  index,
  selected,
  selectionStart,
  selectionEnd,
  keyboardActive,
  onSelect,
}: {
  item: WorkspaceNotification
  index: number
  selected: boolean
  /** First row of a contiguous selected block. */
  selectionStart?: boolean
  /** Last row of a contiguous selected block. */
  selectionEnd?: boolean
  keyboardActive?: boolean
  onSelect: (id: string, event: React.MouseEvent<HTMLButtonElement>) => void
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      data-row-index={index}
      data-selected={selected || undefined}
      data-sel-start={selected ? String(selectionStart ?? true) : undefined}
      data-sel-end={selected ? String(selectionEnd ?? true) : undefined}
      data-keyboard-active={keyboardActive || undefined}
      onClick={(event) => onSelect(item.id, event)}
      className={rowClass}
    >
      <span className="flex size-[30px] shrink-0 items-center justify-center rounded-md bg-control text-fg-3">
        <NotificationTypeIcon type={item.type} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-1.5">
          {item.unread ? (
            <span
              aria-label="Unread"
              className="size-1.5 shrink-0 rounded-dot bg-fg-1"
            />
          ) : null}
          <span
            className={cn(
              "truncate text-sm font-medium",
              item.unread ? "text-fg-1" : "text-fg-2"
            )}
          >
            {item.title}
          </span>
        </span>
        <span className="truncate text-xs font-[450] text-fg-3">
          {item.subtitle}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5 text-fg-3">
        {item.status ? <StatusDonut status={item.status} /> : null}
        {item.priority !== undefined ? (
          <PriorityBars priority={item.priority} />
        ) : null}
        <span className="w-9 text-right text-xs tabular-nums">{item.time}</span>
      </span>
    </button>
  )
}

/* --------------------------------------------------------------------------
   Inbox
   -------------------------------------------------------------------------- */

const inboxIconButtonClass = cn(
  "flex size-control shrink-0 items-center justify-center rounded-action-28 text-fg-3",
  "transition-colors duration-hover-out outline-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant",
  "active:bg-control-hover active:duration-instant aria-pressed:bg-selected aria-pressed:text-fg-1",
  "focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
)

function Inbox({
  items = defaultNotifications,
  selectedIds: selectedIdsProp,
  defaultSelectedIds,
  onSelectionChange,
  className,
}: {
  items?: WorkspaceNotification[]
  /** Controlled selection. */
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (selectedIds: string[]) => void
  className?: string
}) {
  const [internalSelected, setInternalSelected] = React.useState<string[]>(
    defaultSelectedIds ?? []
  )
  const selectedIds = selectedIdsProp ?? internalSelected
  // Primary row = the one whose detail is open (last clicked / default tail).
  const [detailId, setDetailId] = React.useState<string | undefined>(
    defaultSelectedIds?.at(-1)
  )
  const [cursorId, setCursorId] = React.useState<string | null>(null)
  const [unreadsOnly, setUnreadsOnly] = React.useState(false)
  const listRef = React.useRef<HTMLDivElement>(null)
  const anchorRef = React.useRef<number | null>(null)

  const visible = unreadsOnly ? items.filter((item) => item.unread) : items
  const unreadCount = items.filter((item) => item.unread).length
  const primaryId =
    detailId && selectedIds.includes(detailId)
      ? detailId
      : selectedIds.at(-1)
  const selected = items.find((item) => item.id === primaryId)

  const setSelected = React.useCallback(
    (next: string[]) => {
      setInternalSelected(next)
      onSelectionChange?.(next)
    },
    [onSelectionChange]
  )

  /** Grouped run edges for the rows currently on screen. */
  const selectionEdges = React.useMemo(
    () => computeSelectionEdges([visible.map((item) => item.id)], selectedIds),
    [visible, selectedIds]
  )

  const selectRow = React.useCallback(
    (
      item: WorkspaceNotification,
      index: number,
      event: React.MouseEvent<HTMLButtonElement>
    ) => {
      setDetailId(item.id)
      if (event.shiftKey && anchorRef.current !== null) {
        const [from, to] = [
          Math.min(anchorRef.current, index),
          Math.max(anchorRef.current, index),
        ]
        const range = visible.slice(from, to + 1).map((entry) => entry.id)
        setSelected(Array.from(new Set([...selectedIds, ...range])))
        return
      }
      if (event.metaKey || event.ctrlKey) {
        anchorRef.current = index
        setSelected(
          selectedIds.includes(item.id)
            ? selectedIds.filter((id) => id !== item.id)
            : [...selectedIds, item.id]
        )
        return
      }
      anchorRef.current = index
      setSelected([item.id])
    },
    [selectedIds, setSelected, visible]
  )

  /** Move the keyboard cursor (J/K/↑/↓) and keep it in view. */
  const moveCursor = React.useCallback(
    (offset: number) => {
      if (visible.length === 0) return
      const index = visible.findIndex((item) => item.id === cursorId)
      const next =
        index === -1
          ? offset > 0
            ? 0
            : visible.length - 1
          : Math.min(visible.length - 1, Math.max(0, index + offset))
      setCursorId(visible[next].id)
      const list = listRef.current
      if (list) {
        const row = list.querySelector<HTMLElement>(`[data-row-index="${next}"]`)
        row?.scrollIntoView({ block: "nearest" })
      }
    },
    [visible, cursorId]
  )

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "j" || event.key === "J" || event.key === "ArrowDown") {
      event.preventDefault()
      moveCursor(1)
    } else if (event.key === "k" || event.key === "K" || event.key === "ArrowUp") {
      event.preventDefault()
      moveCursor(-1)
    } else if (event.key === "Enter") {
      // Open the notification under the keyboard cursor.
      event.preventDefault()
      const item = visible.find((entry) => entry.id === cursorId)
      if (item) {
        setDetailId(item.id)
        setSelected([item.id])
      }
    } else if (event.key === "x" || event.key === "X") {
      // Toggle the row under the cursor, keeping other selected rows.
      event.preventDefault()
      const item = visible.find((entry) => entry.id === cursorId)
      if (item) {
        setDetailId(item.id)
        setSelected(
          selectedIds.includes(item.id)
            ? selectedIds.filter((id) => id !== item.id)
            : [...selectedIds, item.id]
        )
      }
    } else if (event.key === "Home") {
      event.preventDefault()
      const first = visible[0]
      if (first) setCursorId(first.id)
    } else if (event.key === "End") {
      event.preventDefault()
      const last = visible.at(-1)
      if (last) setCursorId(last.id)
    } else if (event.key === "Escape") {
      // Clear the cursor and the selection (does NOT navigate).
      event.preventDefault()
      setCursorId(null)
      setDetailId(undefined)
      setSelected([])
    }
  }

  return (
    <div data-slot="inbox" className={cn("flex h-full min-h-0 flex-col", className)}>
      {/* Header (44): title + ⋯ — right icon buttons gap 6 */}
      <header className="flex h-header shrink-0 items-center justify-between gap-2 pr-2 pl-4">
        <div className="flex min-w-0 items-center gap-1.5">
          <h2 className="truncate text-sm font-medium text-fg-1">Inbox</h2>
          <button type="button" aria-label="Inbox options" className={inboxIconButtonClass}>
            <EllipsisIcon className="size-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            aria-label="Show unreads only"
            aria-pressed={unreadsOnly}
            onClick={() => setUnreadsOnly((value) => !value)}
            className={inboxIconButtonClass}
          >
            <BellIcon className="size-3.5" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Add filter" className={inboxIconButtonClass}>
            <ListFilterIcon className="size-3.5" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Display options" className={inboxIconButtonClass}>
            <SlidersHorizontalIcon className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <SplitView
        className="min-h-0 flex-1"
        list={
          <div
            ref={listRef}
            role="listbox"
            aria-label="Notifications"
            aria-multiselectable
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="min-h-0 flex-1 overflow-y-auto px-1 py-1 outline-none focus-visible:outline-none"
          >
            {visible.length === 0 ? (
              <p className="p-4 text-sm text-fg-3">No notifications match this filter.</p>
            ) : (
              visible.map((item, index) => {
                const isSelected = selectedIds.includes(item.id)
                const edges = selectionEdges.get(item.id)
                return (
                  <InboxRow
                    key={item.id}
                    item={item}
                    index={index}
                    selected={isSelected}
                    selectionStart={isSelected && (edges?.start ?? true)}
                    selectionEnd={isSelected && (edges?.end ?? true)}
                    keyboardActive={item.id === cursorId}
                    onSelect={(_id, event) => selectRow(item, index, event)}
                  />
                )
              })
            )}
          </div>
        }
        detail={
          selected ? (
            <NotificationDetail item={selected} />
          ) : (
            <InboxDetailEmpty unreadCount={unreadCount} />
          )
        }
      />
    </div>
  )
}

/* --------------------------------------------------------------------------
   Detail pane (placeholder body — real issue rendering is out of scope)
   -------------------------------------------------------------------------- */

function NotificationDetail({ item }: { item: WorkspaceNotification }) {
  return (
    <div data-slot="inbox-detail" className="min-h-0 flex-1 overflow-y-auto p-6">
      <div className="flex items-center gap-2 text-xs font-[450] text-fg-3">
        <span className="flex size-6 items-center justify-center rounded-md bg-control text-fg-3">
          <NotificationTypeIcon type={item.type} />
        </span>
        {item.time} ago
      </div>
      <h3 className="mt-3 text-xl font-semibold tracking-display text-fg-1">
        {item.title}
      </h3>
      <p className="mt-1 text-sm font-[450] text-fg-3">{item.subtitle}</p>
      <div className="mt-6 max-w-[640px] space-y-3 border-t-[0.5px] border-line-panel pt-6 text-sm font-[450] text-fg-2">
        <p>
          Open the issue to catch up on the thread, or press{" "}
          <kbd className="rounded-keycap border-[0.5px] border-line-chip bg-control px-1 text-2xs text-fg-icon">
            J
          </kbd>{" "}
          /{" "}
          <kbd className="rounded-keycap border-[0.5px] border-line-chip bg-control px-1 text-2xs text-fg-icon">
            K
          </kbd>{" "}
          to move through notifications.
        </p>
        <p>
          Marking a notification as read removes it from your unread count; the
          unread filter in the header shows only what still needs attention.
        </p>
      </div>
    </div>
  )
}

export { Inbox, InboxRow, PriorityBars, StatusDonut, NotificationTypeIcon }
