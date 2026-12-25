import * as React from 'react'
import { PlusIcon, SlidersHorizontalIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Board } from '#/components/app/board'
import { issueStatusLabels, mockIssues, type IssueStatus } from '#/demo/issues'

const COLUMNS: IssueStatus[] = ['backlog', 'todo', 'in-progress', 'done']

export default function BoardDemo() {
  const [opened, setOpened] = React.useState<string | null>(null)
  const [compact, setCompact] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium text-fg-1">Cycle 24 · Nov 18 – Dec 1</h3>
        <Badge variant="secondary" size="sm">
          {mockIssues.length} issues
        </Badge>
        <span className="ml-auto flex items-center gap-1.5">
          <Button
            variant={compact ? 'secondary' : 'ghost'}
            size="xs"
            aria-pressed={compact}
            onClick={() => setCompact((value) => !value)}
          >
            <SlidersHorizontalIcon /> Compact
          </Button>
          <Button
            variant="outline"
            size="xs"
            onClick={() => setOpened('New issue composer opened')}
          >
            <PlusIcon /> New issue
          </Button>
        </span>
      </div>
      <div className="rounded-lg border-[0.5px] border-line-panel bg-background py-2">
        <Board
          issues={mockIssues}
          statuses={COLUMNS}
          onOpenCard={(issue) => setOpened(`${issue.identifier} · ${issue.title}`)}
          className={compact ? '[&_[data-slot=board-card]]:py-1.5' : undefined}
        />
      </div>
      <div className="flex flex-wrap gap-3 px-1 text-xs text-fg-3">
        {COLUMNS.map((status) => (
          <span key={status} className="tabular-nums">
            <span className="text-fg-2">{issueStatusLabels[status]}</span>{' '}
            {mockIssues.filter((issue) => issue.status === status).length}
          </span>
        ))}
      </div>
      <p className="text-xs text-fg-3" role="status">
        {opened
          ? `Opened: ${opened}`
          : 'Four status columns; click a card to open it, drag the horizontal rail on narrow screens.'}
      </p>
    </div>
  )
}
