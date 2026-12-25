import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { IdentifierText } from '#/components/app/identifier-text'
import { PriorityIcon } from '#/components/app/priority-icon'
import { StatusIcon } from '#/components/app/status-icon'
import {
  issuePriorityLabels,
  issueStatusLabels,
  mockIssues,
  type IssuePriority,
  type IssueStatus,
} from '#/demo/issues'

const STATUSES = Object.keys(issueStatusLabels) as IssueStatus[]
const PRIORITIES = Object.keys(issuePriorityLabels) as IssuePriority[]

export default function StatusGlyphDemo() {
  const [filter, setFilter] = React.useState<IssueStatus | null>(null)
  const rows = mockIssues
    .filter((issue) => (filter ? issue.status === filter : true))
    .slice(0, 7)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium text-fg-3 uppercase">Status</span>
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter((current) => (current === status ? null : status))}
              className={`flex items-center gap-1.5 rounded-md border-[0.5px] px-2 py-1 text-xs ${
                filter === status
                  ? 'border-line-block bg-selected text-fg-1'
                  : 'border-line-chip text-fg-3 hover:bg-row-hover'
              }`}
            >
              <StatusIcon status={status} />
              {issueStatusLabels[status]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium text-fg-3 uppercase">Priority</span>
        <div className="flex flex-wrap gap-3">
          {PRIORITIES.map((priority) => (
            <span key={priority} className="flex items-center gap-1.5 text-xs text-fg-3">
              <PriorityIcon priority={priority} />
              {issuePriorityLabels[priority]}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium text-fg-3 uppercase">Identifier</span>
        <div className="flex flex-wrap items-center gap-2">
          <IdentifierText>MAH-41</IdentifierText>
          <IdentifierText>MAH-142</IdentifierText>
          <IdentifierText>ATL-307</IdentifierText>
          <IdentifierText>DES-8</IdentifierText>
        </div>
      </div>

      <div className="flex flex-col rounded-lg border-[0.5px] border-line-chip p-1">
        {rows.map((issue) => (
          <div
            key={issue.id}
            className="flex h-8 items-center gap-2 rounded-md px-1.5 text-xs text-fg-2 hover:bg-row-hover"
          >
            <PriorityIcon priority={issue.priority} />
            <StatusIcon status={issue.status} />
            <IdentifierText>{issue.identifier}</IdentifierText>
            <span className="min-w-0 flex-1 truncate">{issue.title}</span>
            <Badge variant="outline" size="sm">{issue.project.name.split(' ')[0]}</Badge>
          </div>
        ))}
      </div>

      <p className="text-xs text-fg-3" role="status">
        {filter
          ? `Filtering ${issueStatusLabels[filter]} · ${rows.length} rows. Tap the status again to clear.`
          : 'Eight status glyphs and five priorities, drawn smaller than the row text so they read as metadata.'}
      </p>
    </div>
  )
}
