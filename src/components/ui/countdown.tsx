"use client"

/**
 * Countdown to a fixed moment with rolling digits.
 *
 * Behaviour adapted from Arc UI's Countdown
 * (https://uiarc.dev/components/countdown).
 * Copyright (c) 2026 Elia Kuratli — MIT licence.
 * Rebuilt with the system's tokens, control grammar and motion roles.
 */

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "cn"

export type CountdownUnit = "days" | "hours" | "minutes" | "seconds"

export interface CountdownProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onComplete"> {
  /**
   * Moment to count to. Numbers are epoch ms; ISO strings with an offset are
   * exact; strings without an offset are wall time in `timeZone` (or UTC).
   */
  target: Date | number | string
  /** IANA zone for a target string without an offset. */
  timeZone?: string
  /** Units to show, largest first. The largest unit absorbs the rest. */
  units?: CountdownUnit[]
  /** Large digits with labels, or one compact line for banners and table cells. */
  variant?: "large" | "compact"
  /** Shown once the target passes. */
  completeLabel?: React.ReactNode
  /** Fires once when the countdown reaches zero while mounted. */
  onComplete?: () => void
  /** Accessible name, such as "Keynote starts in". */
  label?: string
  /** Clock source in epoch milliseconds. */
  clock?: () => number
  ref?: React.Ref<HTMLDivElement>
}

const DEFAULT_UNITS: CountdownUnit[] = [
  "days",
  "hours",
  "minutes",
  "seconds",
]
const SECONDS: Record<CountdownUnit, number> = {
  days: 86_400,
  hours: 3_600,
  minutes: 60,
  seconds: 1,
}
const LIMIT: Record<CountdownUnit, number> = {
  days: Number.POSITIVE_INFINITY,
  hours: 24,
  minutes: 60,
  seconds: 60,
}
const NAMES: Record<CountdownUnit, { long: string; short: string; one: string }> =
  {
    days: { long: "Days", short: "d", one: "day" },
    hours: { long: "Hours", short: "h", one: "hour" },
    minutes: { long: "Minutes", short: "m", one: "minute" },
    seconds: { long: "Seconds", short: "s", one: "second" },
  }

function zoneOffset(epoch: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(epoch))
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0)
  return (
    Date.UTC(
      get("year"),
      get("month") - 1,
      get("day"),
      get("hour"),
      get("minute"),
      get("second")
    ) -
    Math.floor(epoch / 1000) * 1000
  )
}

/** Resolves a target to epoch ms without reading the device time zone. */
export function toEpoch(
  target: Date | number | string,
  timeZone?: string
): number {
  if (typeof target === "number") return target
  if (target instanceof Date) return target.getTime()
  const wall =
    /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?)?$/.exec(
      target.trim()
    )
  if (!wall) return Date.parse(target)
  const utc = Date.UTC(
    Number(wall[1]),
    Number(wall[2]) - 1,
    Number(wall[3]),
    Number(wall[4] ?? 0),
    Number(wall[5] ?? 0),
    Number(wall[6] ?? 0)
  )
  if (!timeZone) return utc
  const guess = utc - zoneOffset(utc, timeZone)
  return utc - zoneOffset(guess, timeZone)
}

export interface CountdownPart {
  unit: CountdownUnit
  value: number
}

/** Whole seconds left, split across the visible units. */
export function countdownParts(
  seconds: number,
  units: CountdownUnit[] = DEFAULT_UNITS
): CountdownPart[] {
  const shown = units.length
    ? [...units].sort((a, b) => SECONDS[b] - SECONDS[a])
    : DEFAULT_UNITS
  return shown.map((unit, index) => ({
    unit,
    value:
      index === 0
        ? Math.floor(seconds / SECONDS[unit])
        : Math.floor(seconds / SECONDS[unit]) % LIMIT[unit],
  }))
}

/** Spoken remainder, dropping seconds above a minute so it does not chatter. */
export function describeRemaining(parts: CountdownPart[]) {
  const total = parts.reduce(
    (sum, part) => sum + part.value * SECONDS[part.unit],
    0
  )
  return parts
    .filter((part) => part.value > 0)
    .filter((part) => !(part.unit === "seconds" && total >= 60))
    .map(
      (part) =>
        `${part.value} ${
          part.value === 1 ? NAMES[part.unit].one : `${NAMES[part.unit].one}s`
        }`
    )
    .join(", ")
}

function RollingDigit({
  value,
  reduced,
  delay = 0,
}: {
  value: string
  reduced: boolean
  delay?: number
}) {
  return (
    <span className="relative block h-[1.12em] w-[0.64em] overflow-hidden text-center">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: reduced ? 0 : "100%", opacity: reduced ? 1 : 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduced ? 0 : "-100%", opacity: reduced ? 1 : 0 }}
          transition={{
            duration: reduced ? 0 : 0.26,
            ease: [0.2, 0.8, 0.2, 1],
            delay: reduced ? 0 : delay,
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Countdown({
  target,
  timeZone,
  units = DEFAULT_UNITS,
  variant = "large",
  completeLabel = "Live now",
  onComplete,
  label = "Time remaining",
  clock = Date.now,
  className,
  ref,
  ...props
}: CountdownProps) {
  const reduced = useReducedMotion() ?? false
  const end = React.useMemo(() => toEpoch(target, timeZone), [target, timeZone])
  const valid = Number.isFinite(end)
  const [now, setNow] = React.useState<number | null>(null)
  const clockRef = React.useRef(clock)

  React.useLayoutEffect(() => {
    clockRef.current = clock
  })

  React.useEffect(() => {
    if (!valid) return
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const time = clockRef.current()
      setNow(time)
      const left = end - time
      if (left > 0) {
        // Wake just after the next whole second, aligned to the target.
        timer = setTimeout(tick, (left % 1000 || 1000) + 8)
      }
    }
    timer = setTimeout(tick, 0)
    return () => clearTimeout(timer)
  }, [end, valid])

  const previousLeft = React.useRef<number | null>(null)
  React.useEffect(() => {
    if (now === null || !valid) return
    const left = end - now
    if (previousLeft.current !== null && previousLeft.current > 0 && left <= 0) {
      onComplete?.()
    }
    previousLeft.current = left
  }, [end, now, onComplete, valid])

  const left = now === null || !valid ? null : Math.max(0, end - now)
  const complete = left === 0
  const pending = left === null
  const seconds = left === null ? 0 : Math.ceil(left / 1000)
  const parts = countdownParts(seconds, units)
  const compact = variant === "compact"
  const spoken = !valid
    ? "Countdown unavailable"
    : pending
      ? ""
      : complete
        ? typeof completeLabel === "string"
          ? completeLabel
          : "Complete"
        : describeRemaining(parts)

  return (
    <div
      ref={ref}
      data-slot="countdown"
      data-variant={variant}
      data-complete={complete || undefined}
      data-pending={pending || undefined}
      role="timer"
      aria-label={label}
      className={cn(
        "min-w-0 text-fg-1 tabular-nums",
        !compact && "[container-type:inline-size]",
        compact &&
          "inline-flex h-control items-center rounded-lg border-[0.5px] border-line-chip bg-raised px-2.5 text-xs",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="contents">
        <AnimatePresence initial={false} mode="wait">
          {complete ? (
            <motion.span
              key="complete"
              initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
              className={cn(
                "inline-flex items-center gap-2 font-medium text-fg-1",
                compact ? "text-xs" : "text-sm"
              )}
            >
              <span className="relative flex size-2 shrink-0 items-center justify-center">
                <span className="absolute inline-flex size-2 animate-ping rounded-dot bg-success opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-dot bg-success" />
              </span>
              {completeLabel}
            </motion.span>
          ) : (
            <motion.span
              key="running"
              initial={false}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.14 }}
              className={cn(
                "flex min-w-0 items-end",
                compact ? "gap-1.5" : "flex-wrap gap-x-3 gap-y-2"
              )}
            >
              {!valid ? (
                <span className={compact ? "text-xs" : "text-sm"}>—</span>
              ) : (
                parts.map((part, group) => {
                  const text = String(part.value).padStart(2, "0")
                  return (
                    <React.Fragment key={part.unit}>
                      {!compact && group > 0 ? (
                        <span className="pb-[0.9em] text-fg-4 select-none">:</span>
                      ) : null}
                      <span
                        className={cn(
                          "flex items-center",
                          compact ? "gap-0.5" : "flex-col gap-1"
                        )}
                      >
                        <span
                          className={cn(
                            "flex items-end font-semibold tracking-tight text-fg-1",
                            compact
                              ? "text-xs"
                              : "text-[clamp(1.75rem,12.5cqi,3rem)] leading-none"
                          )}
                        >
                          {[...text].map((digit, index) => (
                            <RollingDigit
                              key={`${part.unit}-${text.length - index}`}
                              value={digit}
                              reduced={reduced}
                              delay={Math.min((group * 2 + index) * 0.025, 0.2)}
                            />
                          ))}
                        </span>
                        <span
                          className={cn(
                            "text-fg-3",
                            compact
                              ? "text-2xs"
                              : "text-2xs font-medium tracking-wide uppercase"
                          )}
                        >
                          {compact ? NAMES[part.unit].short : NAMES[part.unit].long}
                        </span>
                      </span>
                    </React.Fragment>
                  )
                })
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {spoken}
      </span>
    </div>
  )
}

export { Countdown }
