import * as React from 'react'

import { Label } from '#/components/ui/label'
import { Separator } from '#/components/ui/separator'
import { Switch } from '#/components/ui/switch'

const ROWS = [
  { id: 'inbox', label: 'Inbox notifications', hint: 'Assignments, mentions and subscriptions', on: true },
  { id: 'digest', label: 'Weekly digest', hint: 'One summary each Monday at 9am', on: true },
  { id: 'desktop', label: 'Desktop notifications', hint: 'Only when the app is in the background', on: false },
  { id: 'sounds', label: 'Notification sounds', hint: 'A soft chime for new assignments', on: false },
  { id: 'read', label: 'Mark as read on open', hint: 'Clear the unread dot when the issue opens', on: true },
]

export default function SwitchDemo() {
  const [state, setState] = React.useState<Record<string, boolean>>(
    Object.fromEntries(ROWS.map((row) => [row.id, row.on])),
  )

  const onCount = ROWS.filter((row) => state[row.id]).length

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">Notification settings</span>
        <span className="text-2xs text-fg-3 tabular-nums">{onCount} of {ROWS.length} on</span>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip p-1">
        {ROWS.map((row, index) => (
          <React.Fragment key={row.id}>
            {index ? <Separator /> : null}
            <div className="flex min-h-11 items-center gap-3 px-2 py-1.5">
              <span className="min-w-0 flex-1">
                <Label htmlFor={`switch-${row.id}`} className="block text-xs text-fg-1">
                  {row.label}
                </Label>
                <span className="block text-2xs text-fg-3">{row.hint}</span>
              </span>
              <Switch
                id={`switch-${row.id}`}
                checked={state[row.id]}
                onCheckedChange={(next) =>
                  setState((current) => ({ ...current, [row.id]: next }))
                }
              />
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="flex items-center gap-3 text-xs text-fg-3">
        <span className="flex items-center gap-1.5">
          <Switch size="sm" defaultChecked aria-label="Small on" /> sm
        </span>
        <span className="flex items-center gap-1.5">
          <Switch defaultChecked aria-label="Default on" /> default
        </span>
        <span className="flex items-center gap-1.5">
          <Switch disabled aria-label="Disabled" /> disabled
        </span>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {onCount} channels on. Track 30×20, thumb 16, 10px travel in 100ms; the
        small switch is 24×14.
      </p>
    </div>
  )
}
