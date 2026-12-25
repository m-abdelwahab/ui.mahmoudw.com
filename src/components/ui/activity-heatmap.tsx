"use client"

/**
 * Contribution-style activity calendar.
 *
 * Behaviour adapted from Arc UI's Activity heatmap
 * (https://uiarc.dev/components/activity-heatmap).
 * Copyright (c) 2026 Elia Kuratli — MIT licence.
 * Rebuilt with the system's tokens, control grammar and motion roles.
 */

import * as React from "react"
import { cn } from "cn"

export interface HeatmapDay {
  /** Calendar day as YYYY-MM-DD. */
  date: string
  count: number
}

export type HeatmapLevel = 0 | 1 | 2 | 3 | 4

export interface HeatmapCell {
  date: string
  count: number
  level: HeatmapLevel
  week: number
  weekday: number
}

export interface HeatmapMonth {
  week: number
  label: string
}

export interface HeatmapModel {
  weeks: (HeatmapCell | null)[][]
  months: HeatmapMonth[]
  total: number
  max: number
  thresholds: [number, number, number]
  first: string | null
  last: string | null
}

export interface ActivityHeatmapProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** One entry per day as YYYY-MM-DD, oldest first. Missing days count as zero. */
  days: HeatmapDay[]
  /** Accessible name for the grid, such as "Contributions in 2026". */
  label: string
  /** Finishes the summary: "1,284 contributions in {period}". */
  period: string
  /** Nouns for the count. */
  unit?: { one: string; other: string }
  /** Upper bounds for levels one to three. Defaults to quarters of the busiest day. */
  thresholds?: [number, number, number]
  /** Sunday (0) or Monday (1) as the first row. */
  weekStartsOn?: 0 | 1
  /** Day drawn with a selection ring. */
  selectedDate?: string | null
  /** Called on click, Enter, or Space. */
  onSelectDate?: (date: string) => void
  /** Controls beside the summary, such as a range switch. */
  actions?: React.ReactNode
  /** Formatting locale. */
  locale?: string
  ref?: React.Ref<HTMLDivElement>
}

const DAY_MS = 86_400_000
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export function parseDay(date: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  if (!match) return Number.NaN
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const epoch = Date.UTC(year, month - 1, day)
  const parsed = new Date(epoch)
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return Number.NaN
  }
  return epoch
}

export function formatDay(epoch: number): string {
  return new Date(epoch).toISOString().slice(0, 10)
}

export function defaultThresholds(max: number): [number, number, number] {
  if (max <= 0) return [0, 0, 0]
  const step = Math.ceil(max / 4)
  return [step, step * 2, step * 3]
}

export function levelFor(
  count: number,
  thresholds: [number, number, number]
): HeatmapLevel {
  if (count <= 0) return 0
  if (count > thresholds[2]) return 4
  if (count > thresholds[1]) return 3
  if (count > thresholds[0]) return 2
  return 1
}

/**
 * Builds week columns from the first to the last day supplied, padding the
 * first and last columns with null cells so the weekday rows stay aligned.
 */
export function buildHeatmap(
  days: HeatmapDay[],
  options: {
    weekStartsOn?: 0 | 1
    thresholds?: [number, number, number]
    locale?: string
  } = {}
): HeatmapModel {
  const weekStartsOn = options.weekStartsOn ?? 0
  const locale = options.locale ?? "en-US"
  const valid = days
    .map((day) => ({ ...day, epoch: parseDay(day.date) }))
    .filter((day) => Number.isFinite(day.epoch))
    .sort((a, b) => a.epoch - b.epoch)

  if (!valid.length) {
    return {
      weeks: [],
      months: [],
      total: 0,
      max: 0,
      thresholds: options.thresholds ?? [0, 0, 0],
      first: null,
      last: null,
    }
  }

  const counts = new Map<string, number>()
  for (const day of valid) counts.set(day.date, (counts.get(day.date) ?? 0) + day.count)

  const firstEpoch = valid[0]!.epoch
  const lastEpoch = valid[valid.length - 1]!.epoch
  const firstWeekday = new Date(firstEpoch).getUTCDay()
  const lastWeekday = new Date(lastEpoch).getUTCDay()
  const leading = (firstWeekday - weekStartsOn + 7) % 7
  const trailing = (weekStartsOn + 6 - lastWeekday) % 7
  const start = firstEpoch - leading * DAY_MS
  const end = lastEpoch + trailing * DAY_MS
  const weekCount = Math.ceil((end - start + DAY_MS) / DAY_MS / 7)

  const max = Math.max(0, ...counts.values())
  const thresholds = options.thresholds ?? defaultThresholds(max)
  const weeks: (HeatmapCell | null)[][] = Array.from({ length: weekCount }, () =>
    Array.from({ length: 7 }, () => null)
  )

  for (let offset = 0; offset <= (end - start) / DAY_MS; offset += 1) {
    const epoch = start + offset * DAY_MS
    const date = formatDay(epoch)
    const week = Math.floor(offset / 7)
    const weekday = offset % 7
    if (epoch < firstEpoch || epoch > lastEpoch) continue
    const count = counts.get(date) ?? 0
    weeks[week]![weekday] = {
      date,
      count,
      level: levelFor(count, thresholds),
      week,
      weekday,
    }
  }

  const months: HeatmapMonth[] = []
  const monthFormat = new Intl.DateTimeFormat(locale, {
    month: "short",
    timeZone: "UTC",
  })
  let lastMonth = -1
  for (let week = 0; week < weeks.length; week += 1) {
    for (const cell of weeks[week]!) {
      if (!cell) continue
      const date = new Date(parseDay(cell.date))
      const month = date.getUTCMonth()
      if (month === lastMonth) continue
      lastMonth = month
      const previous = months[months.length - 1]
      if (previous && week - previous.week < 3) continue
      months.push({ week, label: monthFormat.format(date) })
      break
    }
  }

  return {
    weeks,
    months,
    total: valid.reduce((sum, day) => sum + day.count, 0),
    max,
    thresholds,
    first: formatDay(firstEpoch),
    last: formatDay(lastEpoch),
  }
}

function shiftDate(date: string, days: number): string {
  return formatDay(parseDay(date) + days * DAY_MS)
}

function levelFill(level: HeatmapLevel) {
  return level === 0
    ? "bg-control"
    : level === 1
      ? "bg-primary/15"
      : level === 2
        ? "bg-primary/30"
        : level === 3
          ? "bg-primary/55"
          : "bg-primary"
}

function ActivityHeatmap({
  days,
  label,
  period,
  unit = { one: "contribution", other: "contributions" },
  thresholds,
  weekStartsOn = 0,
  selectedDate = null,
  onSelectDate,
  actions,
  locale = "en-US",
  className,
  ref,
  ...props
}: ActivityHeatmapProps) {
  const model = React.useMemo(
    () => buildHeatmap(days, { weekStartsOn, thresholds, locale }),
    [days, weekStartsOn, thresholds, locale]
  )
  const [activeLevel, setActiveLevel] = React.useState<HeatmapLevel | null>(null)
  const [focused, setFocused] = React.useState<string | null>(
    selectedDate ?? model.last
  )
  const [tip, setTip] = React.useState<{
    date: string
    left: number
    top: number
    align: "left" | "center" | "right"
  } | null>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (selectedDate) setFocused(selectedDate)
  }, [selectedDate])

  const dayFormat = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    [locale]
  )
  const totalFormat = React.useMemo(
    () => new Intl.NumberFormat(locale),
    [locale]
  )

  const byDate = React.useMemo(() => {
    const map = new Map<string, HeatmapCell>()
    for (const week of model.weeks) {
      for (const cell of week) {
        if (cell) map.set(cell.date, cell)
      }
    }
    return map
  }, [model.weeks])

  const rovingDate =
    focused && byDate.has(focused) ? focused : (model.last ?? null)
  const selected = selectedDate ? byDate.get(selectedDate) : undefined
  const hovered = tip ? byDate.get(tip.date) : undefined

  function countLabel(count: number) {
    return `${count} ${count === 1 ? unit.one : unit.other}`
  }

  function showTip(date: string, element: HTMLElement) {
    const week = byDate.get(date)?.week ?? 0
    const total = model.weeks.length
    const align: "left" | "center" | "right" =
      week < 3 ? "left" : week >= total - 3 ? "right" : "center"
    setTip({
      date,
      left:
        align === "left"
          ? element.offsetLeft
          : align === "right"
            ? element.offsetLeft + element.offsetWidth
            : element.offsetLeft + element.offsetWidth / 2,
      top: element.offsetTop - 6,
      align,
    })
  }

  function focusDate(date: string) {
    setFocused(date)
    const node = gridRef.current?.querySelector<HTMLElement>(
      `[data-date="${date}"]`
    )
    node?.focus()
    if (node) showTip(date, node)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, date: string) {
    let next: string | null = null
    switch (event.key) {
      case "ArrowUp":
        next = shiftDate(date, -1)
        break
      case "ArrowDown":
        next = shiftDate(date, 1)
        break
      case "ArrowLeft":
        next = shiftDate(date, -7)
        break
      case "ArrowRight":
        next = shiftDate(date, 7)
        break
      case "Home":
        next = model.first
        break
      case "End":
        next = model.last
        break
      case "Escape":
        event.preventDefault()
        setTip(null)
        return
    }
    if (!next || !byDate.has(next)) return
    event.preventDefault()
    focusDate(next)
  }

  const weeksWidth = `calc(${model.weeks.length} * (var(--heatmap-cell) + 3px))`
  const showRows = weekStartsOn === 0 ? [1, 3, 5] : [0, 2, 4]
  const t1 = Math.max(1, model.thresholds[0])
  const t2 = Math.max(t1 + 1, model.thresholds[1])
  const t3 = Math.max(t2 + 1, model.thresholds[2])
  const legendLabels = [
    `No ${unit.other}`,
    `1 to ${t1} ${unit.other}`,
    `${t1 + 1} to ${t2} ${unit.other}`,
    `${t2 + 1} to ${t3} ${unit.other}`,
    `${t3 + 1} or more ${unit.other}`,
  ]

  return (
    <div
      ref={ref}
      data-slot="activity-heatmap"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      style={{ "--heatmap-cell": "clamp(9px, 1.1vw, 13px)" } as React.CSSProperties}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-xs text-fg-2">
          <span className="font-medium text-fg-1 tabular-nums">
            {totalFormat.format(model.total)}
          </span>{" "}
          {model.total === 1 ? unit.one : unit.other} in {period}
        </p>
        {actions ? <div className="ml-auto flex items-center gap-1.5">{actions}</div> : null}
      </div>

      <div className="flex min-w-0 gap-1.5">
        <div
          aria-hidden="true"
          className="grid shrink-0 gap-[3px] pt-11"
          style={{
            gridTemplateRows: "repeat(7, var(--heatmap-cell))",
          }}
        >
          {showRows.map((row) => (
            <span
              key={row}
              className="text-2xs leading-none text-fg-3"
              style={{ gridRowStart: row + 1 }}
            >
              {WEEKDAYS[(weekStartsOn + row) % 7]}
            </span>
          ))}
        </div>

        <div className="relative min-w-0 flex-1 overflow-x-auto pt-6">
          <div className="relative" style={{ width: weeksWidth }}>
            <div aria-hidden="true" className="relative h-5">
              {model.months.map((month) => (
                <span
                  key={`${month.label}-${month.week}`}
                  className="absolute top-0 text-2xs leading-none text-fg-3"
                  style={{
                    left: `calc(${month.week} * (var(--heatmap-cell) + 3px))`,
                  }}
                >
                  {month.label}
                </span>
              ))}
            </div>

            <div
              ref={gridRef}
              role="grid"
              aria-label={label}
              className="relative grid gap-[3px]"
              style={{
                gridTemplateRows: "repeat(7, var(--heatmap-cell))",
                gridAutoFlow: "column",
                gridAutoColumns: "var(--heatmap-cell)",
              }}
            >
              {model.weeks.map((week, weekIndex) => (
                <div key={weekIndex} role="row" style={{ display: "contents" }}>
                  {week.map((cell, dayIndex) =>
                    cell ? (
                      <button
                        key={cell.date}
                        type="button"
                        role="gridcell"
                        data-date={cell.date}
                        data-level={cell.level}
                        tabIndex={rovingDate === cell.date ? 0 : -1}
                        aria-label={`${dayFormat.format(
                          new Date(parseDay(cell.date))
                        )}: ${countLabel(cell.count)}`}
                        aria-selected={
                          selectedDate === cell.date ? true : undefined
                        }
                        onClick={() => {
                          setFocused(cell.date)
                          onSelectDate?.(cell.date)
                        }}
                        onFocus={(event) => showTip(cell.date, event.currentTarget)}
                        onBlur={() => setTip(null)}
                        onMouseEnter={(event) =>
                          showTip(cell.date, event.currentTarget)
                        }
                        onMouseLeave={() => setTip(null)}
                        onKeyDown={(event) => onKeyDown(event, cell.date)}
                        className={cn(
                          "relative rounded-swatch border border-line-table/40 outline-none transition-[background-color,opacity] duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
                          levelFill(cell.level),
                          activeLevel !== null &&
                            cell.level !== activeLevel &&
                            "opacity-25",
                          selectedDate === cell.date &&
                            "outline-solid outline-1 outline-ring outline-offset-1"
                        )}
                        style={{ gridRowStart: dayIndex + 1 }}
                      />
                    ) : (
                      <span
                        key={`empty-${weekIndex}-${dayIndex}`}
                        aria-hidden="true"
                        style={{ gridRowStart: dayIndex + 1 }}
                      />
                    )
                  )}
                </div>
              ))}

              {hovered && tip ? (
                <span
                  aria-hidden="true"
                  data-slot="activity-heatmap-tooltip"
                  className={cn(
                    "pointer-events-none absolute z-20 rounded-md border-[0.5px] border-line-floating bg-floating px-2 py-1 text-2xs whitespace-nowrap text-fg-2 shadow-menu",
                    tip.align === "left"
                      ? "-translate-y-full"
                      : tip.align === "right"
                        ? "-translate-x-full -translate-y-full"
                        : "-translate-x-1/2 -translate-y-full"
                  )}
                  style={{ left: tip.left, top: tip.top }}
                >
                  <span className="font-medium text-fg-1">
                    {dayFormat.format(new Date(parseDay(hovered.date)))}
                  </span>
                  <span className="text-fg-3"> · {countLabel(hovered.count)}</span>
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <div className="flex items-center gap-1">
          <span className="text-2xs text-fg-3">Less</span>
          {([0, 1, 2, 3, 4] as HeatmapLevel[]).map((level) => (
            <button
              key={level}
              type="button"
              aria-label={`Highlight days with ${legendLabels[level]}`}
              aria-pressed={activeLevel === level}
              onClick={() =>
                setActiveLevel((current) => (current === level ? null : level))
              }
              className={cn(
                "size-2.5 rounded-swatch border border-line-table/50 outline-none transition-[background-color,box-shadow] duration-hover-out hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
                levelFill(level),
                activeLevel === level &&
                  "outline-solid outline-1 outline-ring outline-offset-1"
              )}
            />
          ))}
          <span className="text-2xs text-fg-3">More</span>
        </div>

        {selected ? (
          <span className="text-2xs text-fg-3">
            {dayFormat.format(new Date(parseDay(selected.date)))}:{" "}
            {countLabel(selected.count)} selected
          </span>
        ) : null}
      </div>

      <p className="sr-only">
        {legendLabels
          .map((text, index) => `Level ${index}: ${text}`)
          .join(". ")}
        .
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {hovered
          ? `${dayFormat.format(new Date(parseDay(hovered.date)))}: ${countLabel(hovered.count)}`
          : ""}
      </p>
    </div>
  )
}

export { ActivityHeatmap }
