import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { DueChip } from '#/components/app/due-chip'
import { LabelChip } from '#/components/app/label-chip'
import { PriorityIcon } from '#/components/app/priority-icon'
import { PropertyPill } from '#/components/app/property-pill'
import { ReminderPill } from '#/components/app/reminder'
import { StatusIcon } from '#/components/app/status-icon'
import { mockIssues } from '#/demo/issues'

type Variant = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'

const VARIANTS: Variant[] = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link']
const issue = mockIssues[0]
const ACTIVE = ['Design', 'Docs']

export default function BadgeDemo() {
  const [active, setActive] = React.useState<string[]>(ACTIVE)
  const [reminder, setReminder] = React.useState(() => new Date(Date.now() + 86_400_000))

  function toggle(name: string) {
    setActive((names) =>
      names.includes(name) ? names.filter((item) => item !== name) : [...names, name],
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1">
        {VARIANTS.map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant === 'destructive' ? 'Overdue' : variant}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Badge variant="secondary" size="sm">sm</Badge>
        <Badge variant="outline" size="sm">sm outline</Badge>
        <Badge variant="secondary" size="sm">12 open</Badge>
        <Badge variant="secondary" size="sm">3 unread</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {issue.labels.map((label) => {
          const on = active.includes(label.name)
          return (
            <button key={label.name} type="button" onClick={() => toggle(label.name)}>
              <LabelChip
                label={label}
                className={on ? '' : 'opacity-60'}
              />
            </button>
          )
        })}
        <Button variant="ghost" size="xs" onClick={() => setActive([])}>
          Clear filters
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <DueChip date="2026-11-01" tone="overdue" />
        <DueChip date="2026-11-25" tone="soon" />
        <DueChip date="2026-12-18" tone="normal" />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <PropertyPill icon={<StatusIcon status={issue.status} />}>In Progress</PropertyPill>
        <PropertyPill icon={<PriorityIcon priority={issue.priority} />} open>
          Urgent
        </PropertyPill>
        <ReminderPill
          date={reminder}
          onReschedule={() => setReminder(new Date(Date.now() + 3 * 86_400_000))}
          onCancel={() => setReminder(new Date(Date.now() - 60_000))}
        />
      </div>

      <p className="text-xs text-fg-3" role="status">
        {active.length
          ? `Filtering by ${active.join(' + ')}. Click a label chip to toggle it.`
          : 'No label filter. The reminder pill opens its own menu.'}
      </p>
    </div>
  )
}
