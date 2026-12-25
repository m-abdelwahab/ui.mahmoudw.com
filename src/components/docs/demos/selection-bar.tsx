import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Checkbox } from '#/components/ui/checkbox'
import { SelectionBar } from '#/components/app/issue-list'
import { StatusIcon } from '#/components/app/status-icon'
import { IdentifierText } from '#/components/app/identifier-text'
import { mockIssues } from '#/demo/issues'

const ROWS = mockIssues.slice(0, 9)

export default function SelectionBarDemo() {
  const [selected, setSelected] = React.useState<string[]>(['1', '2', '3'])
  const [action, setAction] = React.useState<string | null>(null)

  function toggle(id: string) {
    setSelected((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3 tabular-nums">
          {selected.length} of {ROWS.length} issues selected
        </span>
        <Badge variant={selected.length ? 'secondary' : 'outline'} size="sm">
          {selected.length ? 'Bulk actions ready' : 'Nothing selected'}
        </Badge>
      </div>

      <div className="relative overflow-hidden rounded-lg border-[0.5px] border-line-chip">
        <div className="flex flex-col p-1">
          {ROWS.map((issue) => (
            <label
              key={issue.id}
              className="flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-xs text-fg-2 hover:bg-row-hover"
            >
              <Checkbox
                checked={selected.includes(issue.id)}
                onCheckedChange={() => toggle(issue.id)}
                aria-label={`Select ${issue.identifier}`}
              />
              <StatusIcon status={issue.status} />
              <IdentifierText>{issue.identifier}</IdentifierText>
              <span className="min-w-0 flex-1 truncate text-fg-1">{issue.title}</span>
              {issue.labels[0] ? (
                <Badge variant="secondary" size="sm">{issue.labels[0].name}</Badge>
              ) : null}
            </label>
          ))}
        </div>
        {selected.length ? (
          <div className="pointer-events-none sticky inset-x-0 bottom-0 flex justify-center p-2">
            <div className="pointer-events-auto">
              <SelectionBar
                count={selected.length}
                onClear={() => setSelected([])}
                onActions={() => setAction(`Actions opened for ${selected.length} issues`)}
              />
            </div>
          </div>
        ) : null}
      </div>

      <p className="text-xs text-fg-3" role="status">
        {action ??
          (selected.length
            ? 'The bar floats at the bottom: count, Actions ⌘K, clear ✕. Drag a range with Shift-click.'
            : 'Select any row to raise the bar again.')}
      </p>
    </div>
  )
}
