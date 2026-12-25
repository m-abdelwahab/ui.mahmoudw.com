import * as React from 'react'
import { AlarmClockIcon, CalendarDaysIcon, ClockIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Kbd } from '#/components/ui/kbd'
import {
  CustomReminderDialog,
  RemindMeSidePopover,
  ReminderPill,
  parseNaturalReminder,
} from '#/components/app/reminder'

function tomorrowAt9() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  date.setHours(9, 0, 0, 0)
  return date
}

function hoursFromNow(hours: number) {
  return new Date(Date.now() + hours * 3_600_000)
}

export default function RemindersDemo() {
  const [reminder, setReminder] = React.useState<Date | null>(tomorrowAt9)
  const [popoverOpen, setPopoverOpen] = React.useState(false)
  const [customOpen, setCustomOpen] = React.useState(false)
  const [typed, setTyped] = React.useState('in 2 hours')
  const [note, setNote] = React.useState('')
  const parsed = typed.trim() ? parseNaturalReminder(typed) : null

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-lg border-[0.5px] border-line-panel bg-background p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-fg-3 tabular-nums">MAH-41</span>
          <span className="min-w-0 flex-1 truncate text-sm text-fg-1">
            Tighten the design-token docs
          </span>
          {reminder ? (
            <ReminderPill
              date={reminder}
              onReschedule={() => setPopoverOpen(true)}
              onCancel={() => {
                setReminder(null)
                setNote('Reminder canceled.')
              }}
            />
          ) : (
            <Button variant="outline" size="sm" onClick={() => setPopoverOpen(true)}>
              <AlarmClockIcon /> Remind me <Kbd>⇧H</Kbd>
            </Button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t-[0.5px] border-line-panel pt-3">
          <RemindMeSidePopover
            open={popoverOpen}
            onOpenChange={setPopoverOpen}
            trigger={
              <Button variant="outline" size="sm">
                <AlarmClockIcon /> Presets
              </Button>
            }
            onSet={(date) => {
              setReminder(date)
              setNote(`Reminder set for ${date.toLocaleString()}.`)
            }}
            onCustom={() => {
              setPopoverOpen(false)
              setCustomOpen(true)
            }}
          />
          <Button variant="ghost" size="sm" onClick={() => setCustomOpen(true)}>
            <CalendarDaysIcon /> Custom date…
          </Button>
          <span className="ml-auto flex items-center gap-1.5 text-2xs text-fg-3">
            <ClockIcon className="size-3" /> local time
          </span>
        </div>
      </div>

      <div className="grid gap-2 md:grid-cols-3">
        {[
          {
            label: 'In 2 hours',
            date: hoursFromNow(2),
            tone: 'secondary' as const,
            hint: 'Due soon',
          },
          {
            label: 'Tomorrow 9:00',
            date: tomorrowAt9(),
            tone: 'outline' as const,
            hint: 'Next working day',
          },
          {
            label: 'Next week',
            date: hoursFromNow(168),
            tone: 'outline' as const,
            hint: 'Later',
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-2 rounded-lg border-[0.5px] border-line-chip p-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-2xs text-fg-3">{item.hint}</span>
              <Badge variant={item.tone} size="sm">
                {item.label}
              </Badge>
            </div>
            <ReminderPill
              date={item.date}
              onReschedule={() => setNote(`Rescheduling ${item.label.toLowerCase()}.`)}
              onCancel={() => setNote(`Canceled ${item.label.toLowerCase()}.`)}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 rounded-lg border-[0.5px] border-line-chip p-3">
        <label htmlFor="reminder-natural" className="text-xs text-fg-3">
          Natural-language parser
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            id="reminder-natural"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            className="h-control w-[260px]"
            placeholder="tomorrow 9am"
          />
          <Button
            size="sm"
            variant="secondary"
            disabled={!parsed}
            onClick={() => {
              if (parsed) {
                setReminder(parsed)
                setNote(`Parsed “${typed}” into a reminder.`)
              }
            }}
          >
            Use parsed time
          </Button>
          <span className="text-xs text-fg-3" role="status">
            {parsed
              ? parsed.toLocaleString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })
              : 'No date understood.'}
          </span>
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {note || 'Presets are relative to now; “This evening” only appears before 6pm.'}
      </p>

      <CustomReminderDialog
        open={customOpen}
        onOpenChange={setCustomOpen}
        initialDate={reminder ?? tomorrowAt9()}
        onApply={(date) => {
          setReminder(date)
          setCustomOpen(false)
          setNote('Custom reminder applied.')
        }}
      />
    </div>
  )
}
