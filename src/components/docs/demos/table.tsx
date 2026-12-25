import * as React from 'react'
import { ChevronDownIcon, ChevronUpIcon, PlusIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Checkbox } from '#/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { DueChip } from '#/components/app/due-chip'
import { IdentifierText } from '#/components/app/identifier-text'
import { LabelChip } from '#/components/app/label-chip'
import { PriorityIcon } from '#/components/app/priority-icon'
import { StatusIcon } from '#/components/app/status-icon'
import {
  issuePriorityLabels,
  issueStatusLabels,
  mockIssues,
  type Issue,
} from '#/demo/issues'
import { computeSelectionEdges } from '#/lib/selection'

type SortKey = 'title' | 'status' | 'priority' | 'dueDate'

const ISSUES = mockIssues.slice(0, 10)
const PRIORITY_ORDER = ['urgent', 'high', 'medium', 'low', 'none'] as const

function compare(a: Issue, b: Issue, key: SortKey) {
  if (key === 'priority') {
    return PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority)
  }
  if (key === 'status') {
    return issueStatusLabels[a.status].localeCompare(issueStatusLabels[b.status])
  }
  if (key === 'dueDate') {
    return (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')
  }
  return a.title.localeCompare(b.title)
}

export default function TableDemo() {
  const [sort, setSort] = React.useState<{ key: SortKey; direction: 'asc' | 'desc' }>({
    key: 'priority',
    direction: 'asc',
  })
  // In the default (priority) order: a lone row (MAH-1), a run of 3
  // (MAH-2/6/9), then two separate runs (MAH-7 and MAH-4/8).
  const [selected, setSelected] = React.useState<string[]>([
    '1',
    '2',
    '6',
    '9',
    '7',
    '4',
    '8',
  ])
  const [opened, setOpened] = React.useState<string | null>(null)

  const rows = React.useMemo(() => {
    const sorted = [...ISSUES].sort((a, b) => compare(a, b, sort.key))
    return sort.direction === 'desc' ? sorted.reverse() : sorted
  }, [sort])

  const allSelected = selected.length === rows.length
  const selectionEdges = React.useMemo(
    () => computeSelectionEdges([rows.map((issue) => issue.id)], selected),
    [rows, selected],
  )

  function toggleSort(key: SortKey) {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' },
    )
  }

  function SortHead({ column, children }: { column: SortKey; children: React.ReactNode }) {
    const active = sort.key === column
    return (
      <button
        type="button"
        onClick={() => toggleSort(column)}
        className="inline-flex items-center gap-1 text-left text-2xs font-medium text-fg-3 hover:text-fg-1"
        aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
      >
        {children}
        {active ? (
          sort.direction === 'asc' ? (
            <ChevronUpIcon className="size-3" />
          ) : (
            <ChevronDownIcon className="size-3" />
          )
        ) : null}
      </button>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium text-fg-1">All issues</h3>
        <Badge variant="secondary" size="sm">
          {rows.length} rows
        </Badge>
        {selected.length ? (
          <span className="text-2xs text-fg-3 tabular-nums">
            {selected.length} selected
          </span>
        ) : null}
        <span className="ml-auto flex items-center gap-1.5">
          <Button variant="outline" size="xs" onClick={() => setSelected([])}>
            Clear
          </Button>
          <Button size="xs" onClick={() => setOpened('New issue composer opened')}>
            <PlusIcon /> New issue
          </Button>
        </span>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8">
              <Checkbox
                checked={allSelected}
                aria-label="Select all issues"
                onCheckedChange={(next) =>
                  setSelected(next === true ? rows.map((issue) => issue.id) : [])
                }
              />
            </TableHead>
            <TableHead className="w-[84px]">ID</TableHead>
            <TableHead>
              <SortHead column="title">Issue</SortHead>
            </TableHead>
            <TableHead className="w-[120px]">
              <SortHead column="status">Status</SortHead>
            </TableHead>
            <TableHead className="w-[110px]">
              <SortHead column="priority">Priority</SortHead>
            </TableHead>
            <TableHead className="w-[150px]">Labels</TableHead>
            <TableHead className="w-[116px]">Assignee</TableHead>
            <TableHead className="w-[112px]">
              <SortHead column="dueDate">Due</SortHead>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((issue) => {
            const isSelected = selected.includes(issue.id)
            const edge = selectionEdges.get(issue.id)
            return (
              <TableRow
                key={issue.id}
                aria-selected={isSelected || undefined}
                data-selected={isSelected || undefined}
                data-sel-start={isSelected ? String(edge?.start ?? true) : undefined}
                data-sel-end={isSelected ? String(edge?.end ?? true) : undefined}
                className="cursor-pointer"
                onClick={() => setOpened(`${issue.identifier} · ${issue.title}`)}
              >
                <TableCell onClick={(event) => event.stopPropagation()}>
                  <Checkbox
                    checked={isSelected}
                    aria-label={`Select ${issue.identifier}`}
                    onCheckedChange={(next) =>
                      setSelected((ids) =>
                        next === true
                          ? [...ids, issue.id]
                          : ids.filter((id) => id !== issue.id),
                      )
                    }
                  />
                </TableCell>
                <TableCell>
                  <IdentifierText>{issue.identifier}</IdentifierText>
                </TableCell>
                <TableCell>
                  <span className="flex min-w-0 items-center gap-1.5">
                    <StatusIcon status={issue.status} />
                    <span className="truncate">{issue.title}</span>
                  </span>
                </TableCell>
                <TableCell className="text-xs text-fg-2">
                  {issueStatusLabels[issue.status]}
                </TableCell>
                <TableCell>
                  <span className="flex items-center gap-1.5 text-xs text-fg-2">
                    <PriorityIcon priority={issue.priority} />
                    {issuePriorityLabels[issue.priority]}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
                    {issue.labels.length ? (
                      issue.labels.map((label) => <LabelChip key={label.name} label={label} />)
                    ) : (
                      <span className="text-xs text-fg-4">—</span>
                    )}
                  </span>
                </TableCell>
                <TableCell>
                  {issue.assignee ? (
                    <span className="flex items-center gap-1.5 text-xs text-fg-2">
                      <Avatar className="size-4">
                        <AvatarFallback className="text-[8px]">
                          {issue.assignee.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="truncate">{issue.assignee.name}</span>
                    </span>
                  ) : (
                    <span className="text-xs text-fg-4">Unassigned</span>
                  )}
                </TableCell>
                <TableCell>
                  {issue.dueDate ? (
                    <DueChip date={issue.dueDate} />
                  ) : (
                    <span className="text-xs text-fg-4">No date</span>
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <p className="text-xs text-fg-3" role="status">
        {opened
          ? `Opened ${opened}`
          : 'Lone row, run of 3, and two separate runs merge into continuous blocks. Sort headers recompute the runs.'}
      </p>
    </div>
  )
}
