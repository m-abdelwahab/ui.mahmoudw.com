import * as React from 'react'
import type { DateRange } from 'react-day-picker'
import { CalendarDaysIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { Calendar } from '#/components/ui/calendar'
import { DatePicker, DateRangePicker } from '#/components/ui/date-picker'
import { Separator } from '#/components/ui/separator'

const MONTH = new Date(2026, 10, 1)

/** Fixed reference "today" so the demo's relative hints stay stable. */
const TODAY = new Date(2026, 10, 29)

/** Days the demo keeps unavailable (checked-in release window). */
const DISABLED_DAYS = [
  new Date(2026, 10, 23),
  new Date(2026, 10, 24),
  new Date(2026, 11, 1),
]

function format(date: Date | undefined) {
  return date
    ? date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' })
    : 'No date selected'
}

function formatRange(range: DateRange | undefined) {
  if (!range?.from) return 'No range selected'
  const from = format(range.from)
  if (!range.to) return `${from} → …`
  return `${from} → ${format(range.to)}`
}

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 10, 30))
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 10, 9),
    to: new Date(2026, 10, 20),
  })

  function shift(days: number) {
    const base = new Date(2026, 10, 29)
    base.setDate(base.getDate() + days)
    setDate(base)
  }

  return (
    <div className="flex flex-col gap-3">
      {/* DatePicker — the field + menu grammar, above the raw calendar. */}
      <div className="flex flex-col gap-2 rounded-lg border-[0.5px] border-line-panel bg-background p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-fg-2">Due date · DatePicker</span>
          <span className="text-2xs text-fg-4">type “next friday”</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DatePicker defaultValue={new Date(2026, 11, 1)} today={TODAY} />
          <DatePicker defaultValue={new Date(2026, 10, 30)} today={TODAY} />
          <DatePicker placeholder="Set date" today={TODAY} />
          <DatePicker
            defaultValue={new Date(2026, 11, 4)}
            today={TODAY}
            disabled
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t-[0.5px] border-line-panel pt-2">
          <DateRangePicker
            defaultValue={{
              from: new Date(2026, 11, 1),
              to: new Date(2026, 11, 12),
            }}
            today={TODAY}
          />
          <DateRangePicker placeholder="Set release window" today={TODAY} />
          <span className="text-2xs text-fg-3">Sprint 14 · Dec 1 – Dec 12</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">Due date · single</span>
        <span className="text-xs font-medium text-fg-1" role="status">{format(date)}</span>
      </div>

      <div className="w-fit rounded-lg border-[0.5px] border-line-chip p-2">
        <Calendar
          mode="single"
          defaultMonth={MONTH}
          selected={date}
          onSelect={setDate}
          disabled={DISABLED_DAYS}
          className="bg-transparent p-0"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Button variant="outline" size="xs" onClick={() => shift(0)}>
          <CalendarDaysIcon /> Today
        </Button>
        <Button variant="outline" size="xs" onClick={() => shift(1)}>
          Tomorrow
        </Button>
        <Button variant="outline" size="xs" onClick={() => shift(7)}>
          Next week
        </Button>
        <Button variant="ghost" size="xs" onClick={() => setDate(undefined)}>
          Clear
        </Button>
      </div>

      <p className="text-xs text-fg-3">
        {date
          ? `Week ${Math.ceil(date.getDate() / 7)} · ${date.getFullYear()}. Arrow keys move by day, Page Up/Down by month.`
          : 'No due date. Picking a day keeps the issue in the active cycle.'}
      </p>

      <Separator />

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">Release freeze · range</span>
        <span className="text-xs font-medium text-fg-1 tabular-nums" role="status">
          {formatRange(range)}
        </span>
      </div>

      <div className="max-w-full overflow-x-auto pb-1">
        <Calendar
          mode="range"
          numberOfMonths={2}
          defaultMonth={MONTH}
          selected={range}
          onSelect={setRange}
          disabled={DISABLED_DAYS}
          className="bg-transparent p-0"
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-2xs text-fg-3">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-primary" aria-hidden="true" />
          Start / end
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-5 rounded-xs bg-control" aria-hidden="true" />
          In range
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-xs ring-1 ring-fg-3 ring-inset"
            aria-hidden="true"
          />
          Today (inset ring)
        </span>
        <span className="ml-auto">23–24 Nov and 1 Dec unavailable</span>
      </div>
    </div>
  )
}
