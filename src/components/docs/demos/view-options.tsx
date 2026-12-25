import * as React from 'react'
import { SlidersHorizontalIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Popover, PopoverTrigger } from '#/components/ui/popover'
import {
  DisplayOptions,
  displayOptionsDefaults,
  type DisplayOptionsValue,
} from '#/components/app/display-options'
import { StatusIcon } from '#/components/app/status-icon'
import { PriorityIcon } from '#/components/app/priority-icon'
import { IdentifierText } from '#/components/app/identifier-text'
import {
  issuePriorityLabels,
  issueStatusLabels,
  mockIssues,
  type Issue,
} from '#/demo/issues'

function groupIssues(issues: Issue[], grouping: string) {
  const groups = new Map<string, Issue[]>()
  for (const issue of issues) {
    const key =
      grouping === 'status'
        ? issueStatusLabels[issue.status]
        : grouping === 'priority'
          ? issuePriorityLabels[issue.priority]
          : issue.project.name
    groups.set(key, [...(groups.get(key) ?? []), issue])
  }
  return [...groups.entries()]
}

export default function ViewOptionsDemo() {
  const [value, setValue] = React.useState<DisplayOptionsValue>(displayOptionsDefaults)
  const [query, setQuery] = React.useState('')

  const visible = React.useMemo(() => {
    const needle = query.trim().toLowerCase()
    const filtered = needle
      ? mockIssues.filter((issue) => issue.title.toLowerCase().includes(needle))
      : mockIssues
    const withCompleted =
      value.showCompleted === 'hide' ? filtered.filter((issue) => issue.status !== 'done') : filtered
    const sorted = [...withCompleted]
    if (value.ordering === 'priority') {
      const order = ['urgent', 'high', 'medium', 'low', 'none']
      sorted.sort((a, b) => order.indexOf(a.priority) - order.indexOf(b.priority))
    } else if (value.ordering === 'due-date') {
      sorted.sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'))
    }
    return sorted
  }, [query, value])

  const groups = groupIssues(visible, value.grouping)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium text-fg-1">My issues</h3>
        <span className="text-2xs text-fg-3 tabular-nums">{visible.length} shown</span>
        <span className="ml-auto flex items-center gap-1.5">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter issues…"
            aria-label="Filter issues"
            className="h-7 w-44"
          />
          <Popover>
            <PopoverTrigger
              render={<Button variant="secondary" size="sm" aria-label="Display options" />}
            >
              <SlidersHorizontalIcon /> Display
            </PopoverTrigger>
            <DisplayOptions value={value} onValueChange={setValue} align="end" />
          </Popover>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-md border-[0.5px] border-line-chip bg-raised px-2 py-1.5 text-2xs text-fg-3">
        <span className="font-medium text-fg-2">
          {value.view === 'list' ? 'List' : 'Board'}
        </span>
        <span aria-hidden="true">·</span>
        <span>grouped by {value.grouping}</span>
        <span aria-hidden="true">·</span>
        <span>ordered by {value.ordering.replace('-', ' ')}</span>
        <span aria-hidden="true">·</span>
        <span>{value.showCompleted === 'hide' ? 'completed hidden' : 'completed shown'}</span>
        <span aria-hidden="true">·</span>
        <span>{value.properties.length} properties</span>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-panel bg-background">
        {groups.map(([label, issues]) => (
          <section key={label}>
            <header className="flex h-8 items-center gap-2 border-b-[0.5px] border-line-panel bg-raised px-2">
              <span className="text-xs font-medium text-fg-2">{label}</span>
              <span className="text-2xs text-fg-3 tabular-nums">{issues.length}</span>
            </header>
            <div className="flex flex-col p-1">
              {issues.slice(0, 5).map((issue) => (
                <div
                  key={issue.id}
                  className="flex h-8 items-center gap-2 rounded-md px-2 text-xs text-fg-2 hover:bg-row-hover"
                >
                  <PriorityIcon priority={issue.priority} />
                  <StatusIcon status={issue.status} />
                  <IdentifierText>{issue.identifier}</IdentifierText>
                  <span className="min-w-0 flex-1 truncate">{issue.title}</span>
                  {value.properties.includes('Due date') && issue.dueDate ? (
                    <span className="text-2xs text-fg-3 tabular-nums">{issue.dueDate}</span>
                  ) : null}
                  {value.properties.includes('Labels') && issue.labels[0] ? (
                    <span className="text-2xs text-fg-3">{issue.labels[0].name}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ))}
        {!groups.length ? (
          <p className="px-3 py-8 text-sm text-fg-3">Nothing matches that filter.</p>
        ) : null}
      </div>
      <p className="text-xs text-fg-3" role="status">
        Open Display to switch list/board, regroup, reorder, hide completed and
        toggle row properties; the preview and summary follow every change.
      </p>
    </div>
  )
}
