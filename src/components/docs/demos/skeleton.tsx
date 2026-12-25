import * as React from 'react'
import { RotateCcwIcon } from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Button } from '#/components/ui/button'
import { Skeleton } from '#/components/ui/skeleton'
import { StatusIcon } from '#/components/app/status-icon'
import { IdentifierText } from '#/components/app/identifier-text'
import { mockIssues } from '#/demo/issues'

const ROWS = mockIssues.slice(0, 6)

export default function SkeletonDemo() {
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    if (!loading) return
    const timer = window.setTimeout(() => setLoading(false), 1600)
    return () => window.clearTimeout(timer)
  }, [loading])

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">
          {loading ? 'Loading issues…' : `${ROWS.length} issues loaded`}
        </span>
        <Button variant="ghost" size="xs" onClick={() => setLoading(true)}>
          <RotateCcwIcon /> Reload
        </Button>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip p-1">
        {loading
          ? ROWS.map((issue, index) => (
              <div key={issue.id} className="flex h-11 items-center gap-2 px-2">
                <Skeleton className="size-4 rounded-xs" />
                <Skeleton className="size-5 rounded-avatar" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <Skeleton
                    className="h-2.5"
                    style={{ width: `${52 + ((index * 13) % 36)}%` }}
                  />
                  <Skeleton className="h-2 w-24" />
                </div>
                <Skeleton className="h-5 w-14 rounded-chip" />
                <Skeleton className="size-5 rounded-avatar" />
              </div>
            ))
          : ROWS.map((issue) => (
              <div
                key={issue.id}
                className="flex h-11 items-center gap-2 rounded-md px-2 text-xs text-fg-2 hover:bg-row-hover"
              >
                <StatusIcon status={issue.status} />
                <Avatar className="size-5">
                  <AvatarFallback className="text-[8px]">
                    {issue.assignee?.initials ?? '—'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-fg-1">{issue.title}</span>
                  <span className="text-2xs text-fg-3">
                    {issue.project.name} · {issue.labels[0]?.name ?? 'No label'}
                  </span>
                </div>
                <IdentifierText>{issue.identifier}</IdentifierText>
              </div>
            ))}
      </div>

      <div className="flex flex-col gap-1.5 rounded-lg border-[0.5px] border-line-chip p-2">
        <Skeleton className="h-2.5 w-3/4" />
        <Skeleton className="h-2.5 w-full" />
        <Skeleton className="h-2.5 w-1/2" />
        <div className="mt-1 flex items-center gap-2">
          <Skeleton className="size-7 rounded-avatar" />
          <Skeleton className="h-2.5 w-20" />
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {loading
          ? 'The list keeps its row height while loading, so the real rows swap in without a jump.'
          : 'Loaded. Press Reload to replay the skeleton state.'}
      </p>
    </div>
  )
}
