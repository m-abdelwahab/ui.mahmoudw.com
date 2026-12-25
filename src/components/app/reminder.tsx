import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { AlarmClockIcon } from "#/components/icons/icon"

import { cn } from "cn"
import { toast } from "#/components/ui/toast.tsx"
import { Button } from "#/components/ui/button.tsx"
import { Calendar } from "#/components/ui/calendar.tsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuShortcut,
} from "#/components/ui/dropdown-menu.tsx"
import { Popover, PopoverContent, PopoverTrigger } from "#/components/ui/popover.tsx"
import { PickerShell, type IssueContext } from "./command-menu.tsx"
import { Dialog, DialogContent } from "#/components/ui/dialog.tsx"

/* --------------------------------------------------------------------------
   Formatting helpers
   -------------------------------------------------------------------------- */

function formatTime(date: Date): string {
  let h = date.getHours()
  const ampm = h >= 12 ? "PM" : "AM"
  h = h % 12
  if (h === 0) h = 12
  return `${h}:${String(date.getMinutes()).padStart(2, "0")} ${ampm}`
}

/** "Sun, 22 Nov, 3:26 AM" (spec §4c.6 right-aligned preset times) */
export function formatAbsoluteTime(date: Date): string {
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" })
  const month = date.toLocaleDateString("en-GB", { month: "short" })
  return `${weekday}, ${date.getDate()} ${month}, ${formatTime(date)}`
}

/** "Nov 23, 9:00 AM" (toast body) */
export function formatToastDateTime(date: Date): string {
  const month = date.toLocaleDateString("en-US", { month: "short" })
  return `${month} ${date.getDate()}, ${formatTime(date)}`
}

/** "1 day from now" (reminder pill label) */
export function formatRelativeLabel(target: Date, now: Date = new Date()): string {
  const diffMinutes = Math.max(1, Math.round((target.getTime() - now.getTime()) / 60000))
  if (diffMinutes < 60) return `${diffMinutes} minutes from now`
  const diffHours = Math.round(diffMinutes / 60)
  if (diffHours < 48) return `${diffHours} hours from now`
  const diffDays = Math.round(diffHours / 24)
  if (diffDays < 28) return `${diffDays} days from now`
  const diffWeeks = Math.round(diffDays / 7)
  return `${diffWeeks} weeks from now`
}

/* --------------------------------------------------------------------------
   Natural-language parser — grammar (spec §4c.6 "Try: 4 pm, 2 days, in 5
   weeks…"):
     in N minutes|hours|days|weeks|months   → now + N (date-level → 9:00 AM)
     N days|weeks                           → same, 9:00 AM
     tomorrow | tonight | this evening      → 9:00 AM / 6:00 PM today
     next week                              → next Monday, 9:00 AM
     4 pm | 4:30 pm | 16:00                 → today (tomorrow if past) at time
     monday … sunday                        → next occurrence, 9:00 AM
   Returns a Date, or null when nothing parses.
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

function at9(date: Date): Date {
  const next = new Date(date)
  next.setHours(9, 0, 0, 0)
  return next
}

function at18(date: Date): Date {
  const next = new Date(date)
  next.setHours(18, 0, 0, 0)
  return next
}

function nextWeekday(from: Date, weekday: number): Date {
  const next = at9(from)
  next.setDate(next.getDate() + (((weekday - next.getDay()) % 7) + 7 || 7))
  return next
}

function parseClockTime(match: string): number | null {
  // "4", "4 pm", "4:30 pm", "16:00" → minutes since midnight
  const m = match
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/)
  if (!m) return null
  let h = Number(m[1])
  const min = m[2] ? Number(m[2]) : 0
  const meridiem = m[3]
  if (meridiem === "pm" && h < 12) h += 12
  if (meridiem === "am" && h === 12) h = 0
  if (h > 23 || min > 59) return null
  return h * 60 + min
}

function applyClockTime(from: Date, minutes: number): Date {
  const next = new Date(from)
  next.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0)
  if (next.getTime() <= from.getTime()) next.setDate(next.getDate() + 1)
  return next
}

export function parseNaturalReminder(
  input: string,
  now: Date = new Date()
): Date | null {
  const text = input.trim().toLowerCase()
  if (!text) return null

  let m: RegExpMatchArray | null

  if ((m = text.match(/^in\s+(\d+)\s*(minute|min|hour|hr|day|week|month)s?$/))) {
    const n = Number(m[1])
    const unit = m[2]
    const next = new Date(now)
    if (unit.startsWith("minute") || unit.startsWith("min")) {
      next.setMinutes(next.getMinutes() + n)
    } else if (unit.startsWith("hour") || unit.startsWith("hr")) {
      next.setHours(next.getHours() + n)
    } else if (unit === "day") {
      return at9(new Date(now.getTime() + n * 86400000))
    } else if (unit === "week") {
      return at9(new Date(now.getTime() + n * 7 * 86400000))
    } else {
      next.setMonth(next.getMonth() + n)
    }
    return next
  }

  if ((m = text.match(/^(\d+)\s*(day|week)s?$/))) {
    const n = Number(m[1])
    const ms = m[2] === "day" ? n * 86400000 : n * 7 * 86400000
    return at9(new Date(now.getTime() + ms))
  }

  if (/^(tomorrow)$/.test(text)) {
    return at9(new Date(now.getTime() + 86400000))
  }

  if (/^(tonight|this evening|evening)$/.test(text)) {
    return now.getHours() < 18 ? at18(now) : at9(new Date(now.getTime() + 86400000))
  }

  if (/^next week$/.test(text)) {
    return nextWeekday(now, 1)
  }

  if ((m = text.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/))) {
    const minutes = parseClockTime(m[0])
    return minutes === null ? null : applyClockTime(now, minutes)
  }

  const weekday = WEEKDAYS.findIndex((day) =>
    new RegExp(`^(next\\s+)?${day}$`).test(text)
  )
  if (weekday !== -1) return nextWeekday(now, weekday)

  return null
}

/* --------------------------------------------------------------------------
   Presets (spec §4c.6 step 1 — "This evening" only shown before 6pm)
   -------------------------------------------------------------------------- */

export interface ReminderPreset {
  id: string
  label: string
  /** null = Custom… */
  date: Date | null
}

function nextMonday(from: Date): Date {
  return nextWeekday(from, 1)
}

export function getReminderPresets(now: Date = new Date()): ReminderPreset[] {
  const hour = new Date(now.getTime() + 3600000)
  const threeHours = new Date(now.getTime() + 3 * 3600000)
  const tomorrow = at9(new Date(now.getTime() + 86400000))
  const nextWeek = nextMonday(now)
  const month = at9(new Date(now))
  month.setMonth(month.getMonth() + 1)

  const presets: ReminderPreset[] = [
    { id: "hour", label: "An hour from now", date: hour },
    { id: "three-hours", label: "In 3 hours", date: threeHours },
  ]
  if (now.getHours() < 18) {
    presets.push({ id: "evening", label: "This evening", date: at18(now) })
  }
  presets.push(
    { id: "tomorrow", label: "Tomorrow", date: tomorrow },
    { id: "next-week", label: "Next week", date: nextWeek },
    { id: "month", label: "A month from now", date: month },
    { id: "custom", label: "Custom…", date: null }
  )
  return presets
}

/* --------------------------------------------------------------------------
   Toasts (via the ui/toast imperative manager)
   -------------------------------------------------------------------------- */

export function reminderSetToast(date: Date) {
  toast.add({
    title: "Reminder set",
    description: `You will receive a reminder on ${formatToastDateTime(date)}`,
    type: "success",
  })
}

export function reminderCanceledToast() {
  toast.add({ title: "Reminder canceled" })
}

/* --------------------------------------------------------------------------
   CustomReminderDialog — 562×416 r12: alarm icon + 15/600 title, two-month
   calendar, Cancel / Apply footer (spec §4c.6 step 2).
   -------------------------------------------------------------------------- */

export function CustomReminderDialog({
  open,
  onOpenChange,
  context,
  initialDate,
  onApply,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  context?: IssueContext
  initialDate?: Date
  onApply: (date: Date) => void
}) {
  const [selected, setSelected] = React.useState<Date | undefined>(undefined)
  const now = React.useMemo(() => new Date(), [])

  React.useEffect(() => {
    if (open) {
      if (initialDate) {
        setSelected(initialDate)
      } else {
        const tomorrow = at9(now)
        tomorrow.setDate(tomorrow.getDate() + 1)
        setSelected(tomorrow)
      }
    }
  }, [open, initialDate, now])

  return (
    <DialogShell open={open} onOpenChange={onOpenChange}>
      <div className="flex h-full flex-col px-8 pt-8">
        <div className="mb-1.5 flex items-center gap-2">
          <AlarmClockIcon className="size-4 text-fg-3" />
          <h2 className="text-base font-semibold text-fg-1">
            Remind me about this issue on
          </h2>
        </div>
        {context && (
          <p className="mb-2 text-xs text-fg-3">
            {context.id} · {context.title}
          </p>
        )}
        <div className="flex flex-1 items-start justify-center overflow-y-auto py-2">
          <Calendar
            mode="single"
            size="lg"
            numberOfMonths={2}
            selected={selected}
            onSelect={(date) => setSelected(date ?? undefined)}
            defaultMonth={selected ?? now}
            className="bg-transparent p-2"
          />
        </div>
        <div className="flex items-center justify-end gap-2 pt-4 pb-8">
          <Button variant="secondary" size="lg" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            size="lg"
            disabled={!selected}
            onClick={() => {
              if (selected) {
                onApply(at9(selected))
                onOpenChange(false)
              }
            }}
          >
            Apply
          </Button>
        </div>
      </div>
    </DialogShell>
  )
}

function DialogShell({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="h-[416px] w-[562px] max-w-[562px] sm:max-w-[562px] p-0"
      >
        {children}
      </DialogContent>
    </Dialog>
  )
}

/* --------------------------------------------------------------------------
   RemindMeMenu — step 1 preset list.
   variant "command": the 720 command-menu shell (spec §4c.6).
   variant "popover": compact side popover, 313 wide, natural-language input
   ("Try: 4 pm, 2 days, in 5 weeks…"), first row pre-highlighted, Enter sets.
   -------------------------------------------------------------------------- */

function ReminderRows({
  presets,
  highlighted,
  onHover,
  onSelect,
  dense = false,
}: {
  presets: ReminderPreset[]
  highlighted?: number
  onHover?: (index: number) => void
  onSelect: (preset: ReminderPreset) => void
  dense?: boolean
}) {
  return (
    <div className="flex flex-col">
      {presets.map((preset, index) => (
        <button
          key={preset.id}
          type="button"
          onMouseEnter={onHover ? () => onHover(index) : undefined}
          onClick={() => onSelect(preset)}
          className={cn(
            "flex cursor-default items-center gap-2 rounded-md text-left font-ui text-sm text-fg-2 outline-none select-none hover:bg-highlight hover:text-fg-1",
            dense
              ? "h-8 px-3.5"
              : "h-[46px] px-3",
            highlighted === index && "bg-highlight text-fg-1"
          )}
        >
          <AlarmClockIcon className="size-4 shrink-0 text-fg-3" />
          <span className="truncate">
            {preset.label.charAt(0).toUpperCase() + preset.label.slice(1)}
          </span>
          <span className="ml-auto shrink-0 text-sm text-fg-3">
            {preset.date ? formatAbsoluteTime(preset.date) : null}
          </span>
        </button>
      ))}
    </div>
  )
}

export function RemindMeMenu({
  open,
  onOpenChange,
  context,
  onSet,
  onCustom,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  context?: IssueContext
  onSet: (date: Date) => void
  /** opens the custom dialog instead of the built-in one */
  onCustom?: () => void
}) {
  const now = React.useMemo(() => new Date(), [])
  const presets = React.useMemo(() => getReminderPresets(now), [now])

  return (
    <PickerShell
      open={open}
      onOpenChange={onOpenChange}
      context={context}
      placeholder="Remind me…"
      title="Remind me"
      description="Pick a reminder time"
    >
      <CommandPrimitive.List className="max-h-[370px] overflow-y-auto overflow-x-hidden outline-none">
        <ReminderRows
          presets={presets}
          onSelect={(preset) => {
            if (preset.date) {
              onSet(preset.date)
              onOpenChange(false)
            } else if (onCustom) {
              onCustom()
            }
          }}
        />
      </CommandPrimitive.List>
    </PickerShell>
  )
}

export function RemindMeSidePopover({
  open,
  onOpenChange,
  trigger,
  onSet,
  onCustom,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** a React element rendered as the popover trigger */
  trigger: React.ReactElement
  onSet: (date: Date) => void
  onCustom?: () => void
}) {
  const now = React.useMemo(() => new Date(), [])
  const presets = React.useMemo(() => getReminderPresets(now), [now])
  const [query, setQuery] = React.useState("")
  const [highlighted, setHighlighted] = React.useState(0)

  React.useEffect(() => {
    if (!open) {
      setQuery("")
      setHighlighted(0)
    }
  }, [open])

  React.useEffect(() => setHighlighted(0), [query])

  const parsed = query.trim() ? parseNaturalReminder(query, now) : null
  const rows: ReminderPreset[] = parsed
    ? [{ id: "parsed", label: query.trim(), date: parsed }]
    : presets

  const commit = (preset: ReminderPreset) => {
    if (preset.date) {
      onSet(preset.date)
      onOpenChange(false)
    } else if (onCustom) {
      onCustom()
    }
  }

  // Callers may render the trigger as a real <Button> (component) or as a
  // plain element like a zero-width anchor <span>. Base UI needs to know
  // which: a non-button render requires nativeButton={false} or it warns.
  // Component triggers (Button etc.) render a native <button>; string types
  // are checked directly.
  const triggerIsButton =
    React.isValidElement(trigger) &&
    (typeof trigger.type === "function" || trigger.type === "button")

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger nativeButton={triggerIsButton} render={trigger} />
      <PopoverContent
        align="start"
        sideOffset={4}
        className="w-[313px] max-w-[313px] gap-0 rounded-xl p-0"
      >
        {/* input row 36.5 (pad 0 12 0 14) */}
        <div className="flex h-9 items-center border-b border-line-floating px-3.5 pt-0.5">
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                const row = rows[highlighted]
                if (row) commit(row)
              }
              if (event.key === "ArrowDown") {
                event.preventDefault()
                setHighlighted((i) => Math.min(i + 1, rows.length - 1))
              }
              if (event.key === "ArrowUp") {
                event.preventDefault()
                setHighlighted((i) => Math.max(i - 1, 0))
              }
            }}
            placeholder="Try: 4 pm, 2 days, in 5 weeks…"
            className="h-8 w-full bg-transparent text-sm text-fg-1 outline-hidden placeholder:text-fg-4"
          />
        </div>
        <div className="p-1.5">
          <ReminderRows
            dense
            presets={rows}
            highlighted={highlighted}
            onHover={setHighlighted}
            onSelect={commit}
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}

/* --------------------------------------------------------------------------
   ReminderPill — 28h pill in the header (alarm icon 14, 12/500, relative
   label, 0.5px line-block border). Click menu: Reschedule reminder ⇧H ▸ /
   Cancel reminder. Cancel fires the "Reminder canceled" toast.
   -------------------------------------------------------------------------- */

export function ReminderPill({
  date,
  onReschedule,
  onCancel,
}: {
  date: Date
  onReschedule: () => void
  onCancel: () => void
}) {
  const now = React.useMemo(() => new Date(), [])
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="inline-flex h-control cursor-default items-center gap-1.5 rounded-action-28 border-[0.5px] border-line-block pl-2 pr-2.5 text-xs font-medium text-fg-2 transition-colors duration-hover-out outline-none select-none hover:bg-control-hover hover:text-fg-1 hover:duration-instant active:duration-instant active:bg-control-hover focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1"
          />
        }
      >
        <AlarmClockIcon className="size-3.5 shrink-0 text-fg-3" />
        <span>{formatRelativeLabel(date, now)}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[241px]">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <AlarmClockIcon />
            Reschedule reminder
            <DropdownMenuShortcut>⇧H</DropdownMenuShortcut>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-[241px]">
            {getReminderPresets().map((preset) =>
              preset.date ? (
                <DropdownMenuItem
                  key={preset.id}
                  onClick={() => {
                    onReschedule()
                    reminderSetToast(preset.date as Date)
                  }}
                >
                  <AlarmClockIcon />
                  {preset.label}
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem key={preset.id} onClick={onReschedule}>
                  <AlarmClockIcon />
                  {preset.label}
                </DropdownMenuItem>
              )
            )}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            onCancel()
            reminderCanceledToast()
          }}
        >
          <AlarmClockIcon />
          Cancel reminder
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
