import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react"
import { XIcon } from "#/components/icons/icon"
import { cn } from "cn"

import { Button } from "#/components/ui/button"
import { Kbd } from "#/components/ui/kbd"
import { GroupHeader } from "#/components/app/group-header"
import { IssueRow } from "#/components/app/issue-row"
import type { Issue } from "#/demo/issues"
import { computeSelectionEdges } from "#/lib/selection"

export interface IssueGroup {
  key: string
  label: string
  project?: Issue["project"]
  issues: Issue[]
}

export interface IssueListProps {
  groups: IssueGroup[]
  /** Controlled selection. */
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (selectedIds: string[]) => void
  /** Controlled collapse (group keys). */
  collapsedKeys?: string[]
  defaultCollapsedKeys?: string[]
  onCollapsedKeysChange?: (collapsedKeys: string[]) => void
  onOpen?: (issue: Issue) => void
  className?: string
}

/**
 * Grouped issue list with the app keyboard model:
 * - `J` / `K` (or ↑ / ↓) move the keyboard cursor
 * - `X` toggles selection of the row under the cursor
 * - Shift+click selects a range from the last anchor
 * - `Esc` clears the selection (does NOT navigate)
 * - `Enter` opens the row under the cursor (onOpen)
 *
 * When ≥1 row is selected a floating bottom-centre SelectionBar is rendered.
 */
export function IssueList({
  groups,
  selectedIds: selectedIdsProp,
  defaultSelectedIds,
  onSelectionChange,
  collapsedKeys: collapsedKeysProp,
  defaultCollapsedKeys,
  onCollapsedKeysChange,
  onOpen,
  className,
}: IssueListProps) {
  const [internalSelected, setInternalSelected] = useState<string[]>(
    defaultSelectedIds ?? []
  )
  const [internalCollapsed, setInternalCollapsed] = useState<string[]>(
    defaultCollapsedKeys ?? []
  )
  const [cursorId, setCursorId] = useState<string | null>(null)

  const selectedIds = selectedIdsProp ?? internalSelected
  const collapsedKeys = collapsedKeysProp ?? internalCollapsed
  const anchorRef = useRef<number | null>(null)

  const setSelected = useCallback(
    (next: string[]) => {
      setInternalSelected(next)
      onSelectionChange?.(next)
    },
    [onSelectionChange]
  )

  const setCollapsed = useCallback(
    (next: string[]) => {
      setInternalCollapsed(next)
      onCollapsedKeysChange?.(next)
    },
    [onCollapsedKeysChange]
  )

  /** Flat, visible issue order — drives cursor movement and ranges. */
  const flat = useMemo(
    () =>
      groups
        .filter((group) => !collapsedKeys.includes(group.key))
        .flatMap((group) => group.issues),
    [groups, collapsedKeys]
  )

  const toggleSelect = useCallback(
    (issue: Issue) => {
      setSelected(
        selectedIds.includes(issue.id)
          ? selectedIds.filter((id) => id !== issue.id)
          : [...selectedIds, issue.id]
      )
    },
    [selectedIds, setSelected]
  )

  const handleRowClick = useCallback(
    (issue: Issue, event: ReactMouseEvent<HTMLDivElement>) => {
      const index = flat.findIndex((item) => item.id === issue.id)
      if (event.shiftKey && anchorRef.current !== null) {
        const [from, to] = [
          Math.min(anchorRef.current, index),
          Math.max(anchorRef.current, index),
        ]
        const range = flat.slice(from, to + 1).map((item) => item.id)
        setSelected(Array.from(new Set([...selectedIds, ...range])))
      } else if (event.metaKey || event.ctrlKey) {
        toggleSelect(issue)
        anchorRef.current = index
      } else {
        anchorRef.current = index
        setCursorId(issue.id)
        onOpen?.(issue)
      }
    },
    [flat, onOpen, selectedIds, setSelected, toggleSelect]
  )

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement
      if (
        target.closest(
          "input, textarea, select, button, [role=checkbox], [contenteditable]"
        )
      ) {
        return
      }
      const cursorIndex = flat.findIndex((item) => item.id === cursorId)
      const move = (delta: number) => {
        const next = Math.max(0, Math.min(flat.length - 1, cursorIndex + delta))
        if (flat[next]) setCursorId(flat[next].id)
      }

      switch (event.key) {
        case "j":
        case "J":
        case "ArrowDown":
          event.preventDefault()
          move(1)
          break
        case "k":
        case "K":
        case "ArrowUp":
          event.preventDefault()
          move(-1)
          break
        case "x":
        case "X":
          event.preventDefault()
          if (flat[cursorIndex]) toggleSelect(flat[cursorIndex])
          break
        case "Enter":
          event.preventDefault()
          if (flat[cursorIndex]) onOpen?.(flat[cursorIndex])
          break
        case "Escape":
          event.preventDefault()
          setSelected([])
          break
      }
    },
    [cursorId, flat, onOpen, setSelected, toggleSelect]
  )

  /**
   * Run start/end per visible group. Every selected row gets explicit flags so
   * a middle row can be square; runs never merge across a group header.
   */
  const selectionEdges = useMemo(
    () =>
      computeSelectionEdges(
        groups
          .filter((group) => !collapsedKeys.includes(group.key))
          .map((group) => group.issues.map((issue) => issue.id)),
        selectedIds
      ),
    [groups, collapsedKeys, selectedIds]
  )

  return (
    <div
      data-slot="issue-list"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn("flex flex-col rounded-md outline-none focus-visible:outline-1 focus-visible:outline-ring", className)}
    >
      {groups.map((group) => {
        const collapsed = collapsedKeys.includes(group.key)
        return (
          <section key={group.key} className="group/section mb-0.5">
            <GroupHeader
              label={group.label}
              count={group.issues.length}
              project={group.project}
              collapsed={collapsed}
              onToggle={() =>
                setCollapsed(
                  collapsed
                    ? collapsedKeys.filter((key) => key !== group.key)
                    : [...collapsedKeys, group.key]
                )
              }
            />
            {!collapsed && (
              <div data-slot="issue-list-rows" className="mt-0.5">
                {group.issues.map((issue) => {
                  const selected = selectedIds.includes(issue.id)
                  const edges = selectionEdges.get(issue.id)
                  return (
                    <IssueRow
                      key={issue.id}
                      issue={issue}
                      selected={selected}
                      firstSelected={selected && (edges?.start ?? true)}
                      lastSelected={selected && (edges?.end ?? true)}
                      keyboardActive={cursorId === issue.id}
                      onToggleSelect={() => toggleSelect(issue)}
                      onClick={handleRowClick}
                    />
                  )
                })}
              </div>
            )}
          </section>
        )
      })}

      {selectedIds.length > 0 && (
        <SelectionBar
          count={selectedIds.length}
          onClear={() => setSelected([])}
        />
      )}
    </div>
  )
}

export interface SelectionBarProps {
  count: number
  onClear?: () => void
  onActions?: () => void
  className?: string
}

/** Floating bottom-centre pill: "N selected · Actions ⌘K · ✕". */
export function SelectionBar({
  count,
  onClear,
  onActions,
  className,
}: SelectionBarProps) {
  return (
    <div
      data-slot="selection-bar"
      className={cn(
        "pointer-events-none sticky bottom-4 z-20 flex justify-center",
        className
      )}
    >
      <div className="pointer-events-auto flex h-9 animate-pop-in items-center gap-2 rounded-toolbar border-[0.5px] border-line-floating bg-floating px-2 shadow-modal">
        <span className="pl-1.5 text-xs font-medium text-fg-1">
          {count} selected
        </span>
        <Button variant="ghost" size="xs" onClick={onActions}>
          Actions <Kbd>⌘K</Kbd>
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Clear selection"
          onClick={onClear}
        >
          <XIcon />
        </Button>
      </div>
    </div>
  )
}
