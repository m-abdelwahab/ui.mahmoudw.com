"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"
import { cn } from "cn"

import { Calendar } from "#/components/ui/calendar.tsx"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#/components/ui/popover.tsx"
import {
  ArrowLeftIcon,
  CalendarDaysIcon,
  CalendarIcon,
  CheckIcon,
  XIcon,
} from "#/components/icons/icon"

/* --------------------------------------------------------------------------
   Date maths + formatting (pure, unit-tested in date-picker.test.ts).

   Due dates are date-only values: parsing and presets return local midnight.
   The picker calendar starts the week on Monday, matching the app, so
   "End of this week" is always the coming Sunday.
   -------------------------------------------------------------------------- */

const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
]

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
]

export function startOfDay(date: Date): Date {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

function addDays(date: Date, days: number): Date {
  const next = startOfDay(date)
  next.setDate(next.getDate() + days)
  return next
}

export function daysBetween(from: Date, to: Date): number {
  const a = startOfDay(from).getTime()
  const b = startOfDay(to).getTime()
  return Math.round((b - a) / 86_400_000)
}

function makeDate(year: number, month: number, day: number): Date | null {
  const date = new Date(year, month, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null
  }
  return startOfDay(date)
}

/** Next occurrence of a weekday, strictly after `now` (today → +7). */
function nextWeekday(now: Date, weekday: number): Date {
  const diff = (weekday - startOfDay(now).getDay() + 7) % 7 || 7
  return addDays(now, diff)
}

/** Monday of next week. */
function nextMonday(now: Date): Date {
  return nextWeekday(now, 1)
}

/** The coming Sunday (today when today is Sunday). */
function endOfWeek(now: Date): Date {
  return addDays(now, (7 - startOfDay(now).getDay()) % 7)
}

function weekdayIndex(token: string): number | null {
  const t = token.toLowerCase()
  if (t.length < 3) return null
  const index = WEEKDAYS.findIndex((day) => day.startsWith(t))
  return index === -1 ? null : index
}

function monthIndex(token: string): number | null {
  const t = token.toLowerCase()
  if (t.length < 3) return null
  const index = MONTHS.findIndex((month) => month.startsWith(t))
  return index === -1 ? null : index
}

/**
 * Resolve a date for a month/day pair. When no year is typed, the current
 * year is used unless that date already passed — then next year.
 */
function monthDayYear(now: Date, month: number, day: number, year?: number) {
  if (year !== undefined) return makeDate(year, month, day)
  const thisYear = startOfDay(now).getFullYear()
  const candidate = makeDate(thisYear, month, day)
  if (!candidate) return null
  if (daysBetween(now, candidate) < 0) {
    return makeDate(thisYear + 1, month, day)
  }
  return candidate
}

/**
 * Natural-language date parser for the picker's input. It deliberately has no
 * clock component: "4 pm" is not a due date.
 *
 * Grammar (all case-insensitive):
 *   today · tomorrow · yesterday
 *   next week · end of this week · next month
 *   in N day(s) | week(s) | month(s)      ·  N day(s) | week(s)
 *   friday · next friday · fri
 *   dec 12 · december 12 · dec 12 2027 · 12 dec · 12 december
 *   2026-12-12 · 12/12 · 12/12/2027
 *
 * Returns local midnight, or null when nothing parses.
 */
export function parseNaturalDate(
  input: string,
  now: Date = new Date()
): Date | null {
  const text = input.trim().toLowerCase().replace(/\s+/g, " ").replace(/\.$/, "")
  if (!text) return null

  if (text === "today") return startOfDay(now)
  if (text === "tomorrow") return addDays(now, 1)
  if (text === "yesterday") return addDays(now, -1)
  if (text === "next week") return nextMonday(now)
  if (/^(end of (this )?week|end of week|eow)$/.test(text)) {
    return endOfWeek(now)
  }
  if (text === "next month") {
    const next = startOfDay(now)
    next.setMonth(next.getMonth() + 1)
    return next
  }

  const relative = text.match(
    /^(?:in\s+)?(\d+)\s*(day|week|month)s?$/
  )
  if (relative) {
    const n = Number(relative[1])
    if (!n) return null
    if (relative[2] === "day") return addDays(now, n)
    if (relative[2] === "week") return addDays(now, n * 7)
    const next = startOfDay(now)
    next.setMonth(next.getMonth() + n)
    return next
  }

  // ISO date: 2026-12-12
  let match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (match) {
    return makeDate(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  }

  // Numeric month/day (US order): 12/12, 12/12/2027
  match = text.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/)
  if (match) {
    const year = match[3]
      ? match[3].length === 2
        ? 2000 + Number(match[3])
        : Number(match[3])
      : undefined
    return monthDayYear(now, Number(match[1]) - 1, Number(match[2]), year)
  }

  // Month-first: dec 12 · december 12 · dec 12 2027 · dec 12, 2027
  match = text.match(/^([a-z]+)\s+(\d{1,2})(?:,?\s+(\d{4}))?$/)
  if (match) {
    const month = monthIndex(match[1])
    if (month !== null) {
      return monthDayYear(
        now,
        month,
        Number(match[2]),
        match[3] ? Number(match[3]) : undefined
      )
    }
  }

  // Day-first: 12 dec · 12 december 2027
  match = text.match(/^(\d{1,2})\s+([a-z]+)(?:\s+(\d{4}))?$/)
  if (match) {
    const month = monthIndex(match[2])
    if (month !== null) {
      return monthDayYear(
        now,
        month,
        Number(match[1]),
        match[3] ? Number(match[3]) : undefined
      )
    }
  }

  // Weekday, optionally prefixed by next / this.
  match = text.match(/^(?:(next|this)\s+)?([a-z]+)$/)
  if (match) {
    const weekday = weekdayIndex(match[2])
    if (weekday !== null) return nextWeekday(now, weekday)
  }

  return null
}

/* --------------------------------------------------------------------------
   Presets
   -------------------------------------------------------------------------- */

export interface DatePreset {
  id: "today" | "tomorrow" | "end-of-week" | "next-week" | "in-two-weeks"
  label: string
  date: Date
}

export function buildDatePresets(now: Date = new Date()): DatePreset[] {
  const monday = nextMonday(now)
  return [
    { id: "today", label: "Today", date: startOfDay(now) },
    { id: "tomorrow", label: "Tomorrow", date: addDays(now, 1) },
    { id: "end-of-week", label: "End of this week", date: endOfWeek(now) },
    { id: "next-week", label: "Next week", date: monday },
    { id: "in-two-weeks", label: "In 2 weeks", date: addDays(monday, 7) },
  ]
}

/* --------------------------------------------------------------------------
   Display formatting
   -------------------------------------------------------------------------- */

const SHORT_DATE: Intl.DateTimeFormatOptions = {
  weekday: "short",
  month: "short",
  day: "numeric",
}

/** "Mon, Dec 1" (with the year when it differs from `reference`). */
export function formatDateShort(date: Date, reference?: Date): string {
  const sameYear =
    !reference || date.getFullYear() === reference.getFullYear()
  return date.toLocaleDateString("en-US", {
    ...SHORT_DATE,
    ...(sameYear ? {} : { year: "numeric" as const }),
  })
}

/** "Dec 1" */
export function formatMonthDay(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

/** Trigger label: "Today" / "Tomorrow" / "Mon, Dec 1". */
export function formatDateValue(
  date: Date,
  now: Date = new Date()
): string {
  const diff = daysBetween(now, date)
  if (diff === 0) return "Today"
  if (diff === 1) return "Tomorrow"
  if (diff === -1) return "Yesterday"
  return formatDateShort(date, now)
}

/** Trigger label for a range: "Dec 1 – Dec 12". */
export function formatRangeValue(
  range: DateRange | null | undefined
): string | null {
  const from = range?.from
  if (!from) return null
  const to = range?.to
  if (!to) return `${formatMonthDay(from)} – …`
  if (from.getFullYear() === to.getFullYear()) {
    return `${formatMonthDay(from)} – ${formatMonthDay(to)}`
  }
  return `${formatMonthDay(from)}, ${from.getFullYear()} – ${formatMonthDay(
    to
  )}, ${to.getFullYear()}`
}

function sameDay(a: Date | undefined, b: Date | undefined): boolean {
  return !!a && !!b && a.toDateString() === b.toDateString()
}

/* --------------------------------------------------------------------------
   Controlled / uncontrolled state
   -------------------------------------------------------------------------- */

function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void
) {
  const [internal, setInternal] = React.useState<T>(defaultValue)
  const isControlled = controlled !== undefined
  const value = isControlled ? controlled : internal

  const setValue = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next)
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  return [value, setValue] as const
}

/* --------------------------------------------------------------------------
   Shared trigger
   -------------------------------------------------------------------------- */

const TRIGGER_CLASS =
  "inline-flex h-control max-w-full cursor-default items-center gap-1.5 rounded-action-28 border-[0.5px] border-line-chip bg-transparent pl-2 pr-2.5 text-xs font-medium text-fg-2 transition-colors duration-hover-out outline-none select-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:bg-control-hover active:duration-instant aria-expanded:bg-control-hover aria-expanded:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-60"

const DateTrigger = React.forwardRef<
  HTMLButtonElement,
  {
    label: string
    hasValue: boolean
  } & React.ComponentPropsWithoutRef<typeof PopoverTrigger>
>(function DateTrigger({ label, hasValue, ...props }, ref) {
  return (
    <PopoverTrigger
      ref={ref}
      nativeButton
      data-slot="date-picker"
      render={
        <button
          type="button"
          data-slot="date-picker-trigger"
          className={TRIGGER_CLASS}
        />
      }
      {...props}
    >
      <CalendarIcon className="size-3.5 shrink-0 text-fg-3" aria-hidden="true" />
      <span
        data-slot="date-picker-value"
        className={cn(
          "truncate tabular-nums",
          hasValue ? "text-fg-1" : "text-fg-4"
        )}
      >
        {label}
      </span>
    </PopoverTrigger>
  )
})

/* --------------------------------------------------------------------------
   Menu pieces
   -------------------------------------------------------------------------- */

const MENU_ITEM_CLASS =
  "flex h-8 w-full cursor-default items-center gap-2 rounded-md px-2 text-left font-ui text-sm text-fg-2 outline-none select-none [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-fg-3"

interface MenuRow {
  key: string
  label: string
  hint?: string
  icon: React.ReactNode
  selected?: boolean
  action: () => void
}

function MenuSeparator() {
  return <div role="separator" className="my-1.5 h-px bg-line-floating" />
}

function MenuRows({
  rows,
  highlighted,
  actionsStart,
  onHighlight,
  onSelect,
}: {
  rows: MenuRow[]
  highlighted: number
  actionsStart: number
  onHighlight: (index: number) => void
  onSelect: (row: MenuRow) => void
}) {
  return (
    <>
      {rows.map((row, index) => (
        <React.Fragment key={row.key}>
          {index === actionsStart && <MenuSeparator />}
          <button
            type="button"
            role="option"
            id={row.key}
            aria-selected={!!row.selected}
            data-highlighted={highlighted === index ? "" : undefined}
            tabIndex={-1}
            onMouseEnter={() => onHighlight(index)}
            onClick={() => onSelect(row)}
            className={cn(
              MENU_ITEM_CLASS,
              highlighted === index && "bg-highlight text-fg-1"
            )}
          >
            {row.icon}
            <span className="truncate">{row.label}</span>
            {row.hint || row.selected ? (
              <span className="ml-auto flex shrink-0 items-center gap-1.5">
                {row.hint ? (
                  <span className="text-xs text-fg-3 tabular-nums">
                    {row.hint}
                  </span>
                ) : null}
                {row.selected ? (
                  <CheckIcon className="size-4 text-fg-3" />
                ) : null}
              </span>
            ) : null}
          </button>
        </React.Fragment>
      ))}
    </>
  )
}

/* --------------------------------------------------------------------------
   DatePicker — single date, menu with natural language + presets, then the
   single-month calendar behind "Custom date…".
   -------------------------------------------------------------------------- */

export interface DatePickerProps {
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | null) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  align?: "start" | "center" | "end"
  /** Fixed reference date for demos and tests. */
  today?: Date
  id?: string
}

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  function DatePicker(
    {
      value: controlledValue,
      defaultValue = null,
      onValueChange,
      placeholder = "Set date",
      disabled,
      className,
      align = "start",
      today,
      id,
    },
    ref
  ) {
    const [value, setValue] = useControllableState<Date | null>(
      controlledValue,
      defaultValue,
      onValueChange
    )
    const [open, setOpen] = React.useState(false)
    const [custom, setCustom] = React.useState(false)
    const [query, setQuery] = React.useState("")
    const [highlighted, setHighlighted] = React.useState(0)
    const [draft, setDraft] = React.useState<Date | undefined>(undefined)
    const listId = React.useId()

    const now = React.useMemo(
      () => startOfDay(today ?? new Date()),
      [today]
    )
    const presets = React.useMemo(() => buildDatePresets(now), [now])
    const parsed = query.trim() ? parseNaturalDate(query, now) : null

    React.useEffect(() => {
      if (!open) {
        setCustom(false)
        setQuery("")
        setHighlighted(0)
        return
      }
      const index = presets.findIndex((preset) =>
        sameDay(value ?? undefined, preset.date)
      )
      setHighlighted(index === -1 ? 0 : index)
    }, [open, presets, value])

    React.useEffect(() => {
      setHighlighted(0)
    }, [query])

    React.useEffect(() => {
      if (custom) setDraft(value ?? undefined)
    }, [custom, value])

    const close = () => setOpen(false)

    const commit = (date: Date | null) => {
      setValue(date)
      close()
    }

    const rows = React.useMemo<MenuRow[]>(() => {
      const list: MenuRow[] = []
      if (parsed) {
        list.push({
          key: `${listId}-parsed`,
          label: `Use “${query.trim()}”`,
          hint: formatDateShort(parsed, now),
          icon: <CalendarIcon />,
          action: () => commit(parsed),
        })
      }
      presets.forEach((preset) => {
        list.push({
          key: `${listId}-${preset.id}`,
          label: preset.label,
          hint: formatDateShort(preset.date, now),
          icon: <CalendarIcon />,
          selected: sameDay(value ?? undefined, preset.date),
          action: () => commit(preset.date),
        })
      })
      list.push({
        key: `${listId}-custom`,
        label: "Custom date…",
        icon: <CalendarDaysIcon />,
        action: () => setCustom(true),
      })
      if (value) {
        list.push({
          key: `${listId}-clear`,
          label: "Clear",
          icon: <XIcon />,
          action: () => commit(null),
        })
      }
      return list
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [parsed, query, presets, value, now, listId])

    const actionsStart = (parsed ? 1 : 0) + presets.length
    const active = rows[highlighted]

    const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "ArrowDown") {
        event.preventDefault()
        setHighlighted((index) => Math.min(index + 1, rows.length - 1))
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        setHighlighted((index) => Math.max(index - 1, 0))
      } else if (event.key === "Home") {
        event.preventDefault()
        setHighlighted(0)
      } else if (event.key === "End") {
        event.preventDefault()
        setHighlighted(rows.length - 1)
      } else if (event.key === "Enter") {
        event.preventDefault()
        if (active) {
          active.action()
        }
      }
    }

    const label = value ? formatDateValue(value, now) : placeholder

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <DateTrigger
          ref={ref}
          id={id}
          className={className}
          label={label}
          hasValue={!!value}
          disabled={disabled}
          aria-label={value ? `Date: ${label}` : placeholder}
          onKeyDown={(event: React.KeyboardEvent) => {
            if (event.key === "ArrowDown") {
              event.preventDefault()
              setOpen(true)
            }
          }}
        />
        <PopoverContent
          data-slot="date-picker-content"
          align={align}
          sideOffset={4}
          className={cn(
            "gap-0 overflow-hidden rounded-xl bg-floating p-0",
            custom ? "w-auto" : "w-[280px]"
          )}
        >
          {custom ? (
            <div className="flex flex-col">
              <div className="flex h-9 items-center gap-1 border-b border-line-floating pl-2 pr-3">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setCustom(false)}
                  aria-label="Back to presets"
                  className="inline-flex size-6 cursor-default items-center justify-center rounded-action-24 text-fg-3 outline-none select-none hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
                >
                  <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-fg-2">Pick a date</span>
                {value ? (
                  <button
                    type="button"
                    onClick={() => commit(null)}
                    className="ml-auto inline-flex h-6 cursor-default items-center rounded-action-24 px-2 text-xs font-medium text-fg-3 outline-none select-none hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
                  >
                    Clear
                  </button>
                ) : null}
              </div>
              <Calendar
                mode="single"
                weekStartsOn={1}
                className="bg-transparent p-1.5"
                defaultMonth={draft ?? value ?? now}
                selected={draft}
                onSelect={(date) => {
                  if (date) commit(startOfDay(date))
                }}
              />
            </div>
          ) : (
            <>
              <div className="flex h-9 items-center gap-2 border-b border-line-floating pl-3 pr-3">
                <CalendarIcon
                  className="size-3.5 shrink-0 text-fg-3"
                  aria-hidden="true"
                />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Try: next friday, in 2 weeks…"
                  role="combobox"
                  aria-label="Set date"
                  aria-expanded={open}
                  aria-controls={listId}
                  aria-activedescendant={active?.key}
                  aria-autocomplete="list"
                  className="h-8 min-w-0 flex-1 bg-transparent text-sm text-fg-1 outline-hidden placeholder:text-fg-4"
                />
                {parsed ? (
                  <span className="shrink-0 text-xs text-fg-3 tabular-nums">
                    {formatDateShort(parsed, now)}
                  </span>
                ) : null}
              </div>
              <div className="p-1.5">
                {query.trim() && !parsed ? (
                  <p className="px-2 py-1.5 text-sm text-fg-3">No date found</p>
                ) : null}
                <div
                  id={listId}
                  role="listbox"
                  aria-label="Suggested dates"
                >
                  <MenuRows
                    rows={rows}
                    highlighted={highlighted}
                    actionsStart={actionsStart}
                    onHighlight={setHighlighted}
                    onSelect={(row) => row.action()}
                  />
                </div>
              </div>
            </>
          )}
        </PopoverContent>
      </Popover>
    )
  }
)

/* --------------------------------------------------------------------------
   DateRangePicker — two-month range calendar straight from the trigger.
   -------------------------------------------------------------------------- */

export interface DateRangePickerProps {
  value?: DateRange | null
  defaultValue?: DateRange | null
  onValueChange?: (value: DateRange | null) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  align?: "start" | "center" | "end"
  today?: Date
  id?: string
}

const DateRangePicker = React.forwardRef<
  HTMLButtonElement,
  DateRangePickerProps
>(function DateRangePicker(
  {
    value: controlledValue,
    defaultValue = null,
    onValueChange,
    placeholder = "Set date range",
    disabled,
    className,
    align = "start",
    today,
    id,
  },
  ref
) {
  const [value, setValue] = useControllableState<DateRange | null>(
    controlledValue,
    defaultValue,
    onValueChange
  )
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<DateRange | undefined>(undefined)

  const now = React.useMemo(() => startOfDay(today ?? new Date()), [today])

  React.useEffect(() => {
    if (open) setDraft(value ?? undefined)
  }, [open, value])

  const label = formatRangeValue(value) ?? placeholder

  const commit = (range: DateRange | null) => {
    setValue(range)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <DateTrigger
        ref={ref}
        id={id}
        className={className}
        label={label}
        hasValue={!!value?.from}
        disabled={disabled}
        aria-label={value?.from ? `Date range: ${label}` : placeholder}
        onKeyDown={(event: React.KeyboardEvent) => {
          if (event.key === "ArrowDown") {
            event.preventDefault()
            setOpen(true)
          }
        }}
      />
      <PopoverContent
        data-slot="date-picker-content"
        data-mode="range"
        align={align}
        sideOffset={4}
        className="w-auto gap-0 overflow-hidden rounded-xl bg-floating p-0"
      >
        <div className="flex h-9 items-center gap-2 border-b border-line-floating px-3">
          <CalendarDaysIcon
            className="size-3.5 shrink-0 text-fg-3"
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-fg-2">Select range</span>
          {value?.from ? (
            <button
              type="button"
              onClick={() => commit(null)}
              className="ml-auto inline-flex h-6 cursor-default items-center rounded-action-24 px-2 text-xs font-medium text-fg-3 outline-none select-none hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
            >
              Clear
            </button>
          ) : null}
        </div>
        <Calendar
          mode="range"
          weekStartsOn={1}
          numberOfMonths={2}
          className="bg-transparent p-1.5"
          defaultMonth={draft?.from ?? value?.from ?? now}
          selected={draft}
          onSelect={setDraft}
        />
        <div className="flex items-center justify-end gap-2 border-t border-line-floating px-3 py-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-7 cursor-default items-center rounded-action-28 px-2.5 text-xs font-medium text-fg-3 outline-none select-none hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!draft?.from || !draft?.to}
            onClick={() => {
              if (draft?.from && draft.to) {
                commit({ from: startOfDay(draft.from), to: startOfDay(draft.to) })
              }
            }}
            className="inline-flex h-7 cursor-default items-center rounded-action-28 bg-primary px-2.5 text-xs font-medium text-primary-foreground shadow-button outline-none select-none hover:bg-primary/90 active:brightness-90 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-60"
          >
            Apply
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
})

export { DatePicker, DateRangePicker }
