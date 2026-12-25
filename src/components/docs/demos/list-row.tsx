import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { IssueList, type IssueGroup } from '#/components/app/issue-list'
import { issueStatusLabels, mockIssues } from '#/demo/issues'

const STATUSES = ['in-progress', 'todo', 'backlog', 'done'] as const

export default function ListRowDemo() {
  // Three shapes side by side: a lone row (MAH-4), a run of 3 (5/9/14) and
  // two separate runs (2/6 and 11/15) split by an unselected row.
  const [selected, setSelected] = React.useState<string[]>([
    '4',
    '5',
    '9',
    '14',
    '2',
    '6',
    '11',
    '15',
  ])
  const [collapsed, setCollapsed] = React.useState<string[]>([])
  const [opened, setOpened] = React.useState<string | null>(null)

  const groups = React.useMemo<IssueGroup[]>(
    () =>
      STATUSES.map((status) => ({
        key: status,
        label: issueStatusLabels[status],
        issues: mockIssues.filter((issue) => issue.status === status),
      })).filter((group) => group.issues.length),
    [],
  )

  const total = groups.reduce((sum, group) => sum + group.issues.length, 0)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium text-fg-1">Grouped by status</h3>
        <Badge variant="secondary" size="sm">{total} rows</Badge>
        <Badge variant="outline" size="sm">{groups.length} groups</Badge>
        <span className="ml-auto text-2xs text-fg-3">
          {collapsed.length ? `${collapsed.length} collapsed` : 'All groups open'}
        </span>
      </div>
      <div className="rounded-lg border-[0.5px] border-line-panel bg-background p-1">
        <IssueList
          groups={groups}
          selectedIds={selected}
          onSelectionChange={setSelected}
          collapsedKeys={collapsed}
          onCollapsedKeysChange={setCollapsed}
          onOpen={(issue) => setOpened(`${issue.identifier} · ${issue.title}`)}
        />
      </div>
      <p className="text-xs text-fg-3" role="status">
        {opened
          ? `Opened ${opened}`
          : 'Single row, a run of 3, and two separate runs merge into blocks. J/K moves the cursor, X toggles, Shift-click ranges, Esc clears.'}
      </p>
    </div>
  )
}
