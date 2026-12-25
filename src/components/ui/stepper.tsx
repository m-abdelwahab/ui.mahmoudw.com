import * as React from "react"
import { cn } from "cn"
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react"

import { MinusIcon, PlusIcon } from "#/components/icons/icon"

/* ---------------------------------------------------------------- number logic */

export interface StepperBounds {
  min: number
  max: number
  step: number
}

const decimals = (n: number) => (String(n).split(".")[1] ?? "").length

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** Snaps to the step grid that starts at `min`, then clamps to the last stop. */
export function snapStepper(value: number, { min, max, step }: StepperBounds) {
  if (step <= 0) return clamp(value, min, max)
  const onGrid = min + Math.round((value - min) / step) * step
  const highest = min + Math.floor((max - min) / step) * step
  return Number(
    clamp(onGrid, min, highest).toFixed(
      Math.max(decimals(step), decimals(min))
    )
  )
}

/** Steps from a value. An off-grid value moves to the next stop in that direction. */
export function stepStepper(
  value: number,
  direction: -1 | 1,
  bounds: StepperBounds,
  multiplier = 1
) {
  const { min, step } = bounds
  if (step <= 0) return clamp(value, bounds.min, bounds.max)
  const at = (value - min) / step
  const near = Math.round(at)
  const onGrid = Math.abs(at - near) < 1e-6
  const from = onGrid ? near : direction > 0 ? Math.floor(at) : Math.ceil(at)
  return snapStepper(min + (from + direction * multiplier) * step, bounds)
}

export function canStep(value: number, { min, max, step }: StepperBounds) {
  const highest =
    step > 0 ? min + Math.floor((max - min) / step) * step : Math.max(max, min)
  return { down: value > min, up: value < highest }
}

export type StepperRead =
  | { ok: true; value: number }
  | {
      ok: false
      reason: "empty" | "not-a-number" | "low" | "high" | "off-step"
    }

/** Reads typed text without changing it, so a mistake can be explained. */
export function readStepperNumber(
  text: string,
  { min, max, step }: StepperBounds
): StepperRead {
  const trimmed = text.trim()
  if (!trimmed) return { ok: false, reason: "empty" }
  if (!/^-?\d+([.,]\d+)?$/.test(trimmed)) {
    return { ok: false, reason: "not-a-number" }
  }
  const value = Number(trimmed.replace(",", "."))
  if (!Number.isFinite(value)) return { ok: false, reason: "not-a-number" }
  if (value < min) return { ok: false, reason: "low" }
  if (value > max) return { ok: false, reason: "high" }
  if (step > 0) {
    const at = (value - min) / step
    if (Math.abs(at - Math.round(at)) > 1e-6) {
      return { ok: false, reason: "off-step" }
    }
  }
  return { ok: true, value }
}

/** Keyboard mapping for the spinbutton. PageUp/PageDown move ten steps. */
export function stepperKey(
  value: number,
  key: string,
  bounds: StepperBounds,
  page = 10
): number | null {
  if (key === "ArrowUp") return stepStepper(value, 1, bounds)
  if (key === "ArrowDown") return stepStepper(value, -1, bounds)
  if (key === "PageUp") return stepStepper(value, 1, bounds, page)
  if (key === "PageDown") return stepStepper(value, -1, bounds, page)
  if (key === "Home") return snapStepper(bounds.min, bounds)
  if (key === "End") return snapStepper(bounds.max, bounds)
  return null
}

function reasonText(read: StepperRead & { ok: false }, bounds: StepperBounds) {
  switch (read.reason) {
    case "empty":
      return "Enter a number."
    case "not-a-number":
      return "Use digits only."
    case "low":
      return `The lowest is ${bounds.min}.`
    case "high":
      return `The highest is ${bounds.max}.`
    case "off-step":
      return `Use steps of ${bounds.step}.`
  }
}

/* ---------------------------------------------------------------- value roll */

/**
 * Number-field motion studied at https://uiarc.dev/components/number-field
 * (licence unstated there, so this is an independent build from the documented
 * behaviour: per-digit wheels, direction-aware, short way round, plain text
 * while editing). The timing uses our motion tokens by eye.
 */

export type StepperToken =
  | { key: string; kind: "digit"; digit: number }
  | { key: string; kind: "symbol"; text: string }

/**
 * Splits a value into place-keyed tokens. Integer digits are keyed from the
 * right, fractions from the left, so 9 → 10 keeps the ones wheel in place and
 * opens a tens wheel beside it.
 */
export function stepperTokens(value: number): StepperToken[] {
  const text = String(value)
  // Very small or huge values print in exponent form; keep them as one static
  // token instead of feeding NaN digits to the wheels.
  if (!/^-?\d+(\.\d+)?$/.test(text)) {
    return [{ key: "value", kind: "symbol", text }]
  }
  const negative = text.startsWith("-")
  const [whole, fraction] = (negative ? text.slice(1) : text).split(".")
  const tokens: StepperToken[] = []
  if (negative) tokens.push({ key: "sign", kind: "symbol", text: "-" })
  const digits = [...whole]
  digits.forEach((char, index) => {
    tokens.push({
      key: `i${digits.length - 1 - index}`,
      kind: "digit",
      digit: Number(char),
    })
  })
  if (fraction !== undefined) {
    tokens.push({ key: "point", kind: "symbol", text: "." })
    ;[...fraction].forEach((char, index) => {
      tokens.push({ key: `f${index}`, kind: "digit", digit: Number(char) })
    })
  }
  return tokens
}

/**
 * How many glyphs a wheel turns from `from` to `to`. The sign follows the
 * number's direction; big jumps take the short way so a clamp never spins.
 */
export function wheelDelta(from: number, to: number, direction: 1 | -1) {
  let delta =
    direction > 0
      ? (to - from + 10) % 10
      : -((from - to + 10) % 10)
  if (Math.abs(delta) > 5) delta -= Math.sign(delta) * 10
  return delta
}

const WHEEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
/** ≈ --dur-regular (250ms), expressed as seconds for motion. */
const ROLL_SECONDS = 0.25
/** ≈ --ease-pop. */
const ROLL_EASE: [number, number, number, number] = [0.2, 0.8, 0.2, 1]

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

/**
 * Reactive reduced-motion preference. motion's `useReducedMotion` reads the
 * value once at mount; this listens, so flipping the OS setting mid-session
 * also cuts the next roll.
 */
function useReducedMotionPreference() {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  )
}

function Glyph({
  position,
  digit,
}: {
  position: MotionValue<number>
  digit: number
}) {
  // Distance on the wheel, wrapped to -5…4 so the nearest copy of the glyph sits
  // under the window. Everything reads the wheel directly, so a jump never
  // leaves a blank frame.
  const offset = (current: number) =>
    (((digit - current) % 10) + 15) % 10 - 5
  const y = useTransform(position, (current) => `${offset(current) * 1.15}em`)
  const opacity = useTransform(position, (current) =>
    Math.max(0, 1 - Math.abs(offset(current)) ** 1.5 * 1.1)
  )
  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 top-0 text-center"
      style={{ y, opacity }}
    >
      {digit}
    </motion.span>
  )
}

/** One digit on a vertical 0–9 wheel. */
function Wheel({
  digit,
  direction,
  instant,
}: {
  digit: number
  direction: 1 | -1
  instant: boolean
}) {
  const reduced = useReducedMotionPreference()
  const position = useMotionValue(digit)
  const wheel = React.useRef({ digit, target: digit })

  useIsomorphicLayoutEffect(() => {
    const state = wheel.current
    if (state.digit === digit) return
    state.target += wheelDelta(state.digit, digit, direction)
    state.digit = digit
    if (instant || reduced) position.jump(state.target)
    else
      animate(position, state.target, {
        duration: ROLL_SECONDS,
        ease: ROLL_EASE,
      })
  }, [digit, direction, instant, position, reduced])

  return (
    <span className="relative inline-block overflow-hidden align-baseline">
      <span className="invisible">0</span>
      {WHEEL.map((item) => (
        <Glyph key={item} position={position} digit={item} />
      ))}
    </span>
  )
}

/** The formatted value: rolling digits, static signs and separators. */
function RollValue({ value }: { value: number }) {
  const reduced = useReducedMotionPreference()
  const previous = React.useRef(value)
  const direction: 1 | -1 = value >= previous.current ? 1 : -1
  React.useEffect(() => {
    previous.current = value
  }, [value])

  return (
    <span className="inline-flex items-center justify-center tabular-nums">
      <AnimatePresence initial={false}>
        {stepperTokens(value).map((token) => (
          <motion.span
            key={token.key}
            className="inline-flex items-center"
            initial={reduced ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.7,
              transition: { duration: reduced ? 0 : 0.1 },
            }}
            transition={{ duration: reduced ? 0 : 0.12 }}
          >
            {token.kind === "digit" ? (
              <Wheel
                digit={token.digit}
                direction={direction}
                instant={Boolean(reduced)}
              />
            ) : (
              <span>{token.text}</span>
            )}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  )
}

/* ---------------------------------------------------------------- component */

export type StepperProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type"
> & {
  /** Controlled value. */
  value?: number
  /** Uncontrolled initial value (defaults to `min`). */
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  label?: React.ReactNode
  description?: React.ReactNode
  /** 24 / 28 / 32. */
  size?: "sm" | "default" | "lg"
  /** Renders the invalid treatment even before the user types. */
  invalid?: boolean
  wrapperClassName?: string
  ref?: React.Ref<HTMLInputElement>
}

/**
 * Number stepper: − value +, one joined
 * control, min/max/step, arrow/Home/End/Page keys, free typing with a reason
 * before a bad value is rejected, and native-disabled ends. The resting value
 * is an odometer that rolls in the direction of change; typing shows the plain
 * draft in the input, and reduced motion cuts straight to the new digits.
 */
function Stepper({
  className,
  wrapperClassName,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  size = "default",
  label,
  description,
  invalid = false,
  id,
  disabled = false,
  ref,
  ...props
}: StepperProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const bounds = React.useMemo<StepperBounds>(
    () => ({ min, max, step }),
    [min, max, step]
  )
  const [uncontrolled, setUncontrolled] = React.useState(() =>
    snapStepper(defaultValue ?? min, bounds)
  )
  const current = value ?? uncontrolled
  const [text, setText] = React.useState(String(current))
  /** The input owns the value while a draft is being typed; the wheel rests otherwise. */
  const [editing, setEditing] = React.useState(false)

  React.useEffect(() => {
    setText(String(current))
  }, [current])

  const typed = readStepperNumber(text, bounds)
  const can = canStep(current, bounds)
  const message =
    !typed.ok && text !== String(current) ? reasonText(typed, bounds) : null
  const isInvalid = invalid || Boolean(message)
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`

  const commit = (next: number) => {
    setText(String(next))
    setEditing(false)
    if (next !== current) {
      if (value === undefined) setUncontrolled(next)
      onValueChange?.(next)
    }
  }

  const revert = () => setText(String(current))

  return (
    <div
      data-slot="stepper-field"
      data-size={size}
      className={cn("flex w-fit flex-col gap-1.5", wrapperClassName)}
    >
      {label ? (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-fg-2 select-none"
        >
          {label}
        </label>
      ) : null}
      <div
        data-slot="stepper"
        data-size={size}
        data-invalid={isInvalid || undefined}
        data-disabled={disabled || undefined}
        data-editing={editing || undefined}
        className={cn(
          "group/stepper inline-flex h-control items-stretch overflow-hidden rounded-md border-[0.5px] border-line-block bg-transparent transition-colors focus-within:border-ring data-[invalid]:border-destructive data-[invalid]:focus-within:border-destructive data-[disabled]:pointer-events-none data-[disabled]:opacity-60 data-[size=lg]:h-control-lg data-[size=sm]:h-chip",
          className
        )}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Decrease ${typeof label === "string" ? label.toLowerCase() : "value"}`}
          aria-controls={inputId}
          disabled={disabled || !can.down}
          data-part="decrease"
          data-slot="stepper-decrease"
          onClick={() => commit(stepStepper(current, -1, bounds))}
          className="inline-flex w-control shrink-0 cursor-default items-center justify-center text-fg-3 outline-none transition-colors duration-hover-out select-none hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring group-data-[size=lg]/stepper:w-control-lg group-data-[size=sm]/stepper:w-chip disabled:pointer-events-none disabled:opacity-35"
        >
          <MinusIcon className="size-3.5" />
        </button>
        <div className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden">
          <span
            data-slot="stepper-value"
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0 flex items-center justify-center text-sm text-fg-1",
              editing && "opacity-0"
            )}
          >
            <RollValue value={current} />
          </span>
          <input
            ref={ref}
            id={inputId}
            type="text"
            role="spinbutton"
            inputMode="decimal"
            autoComplete="off"
            value={text}
            disabled={disabled}
            aria-valuenow={current}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-invalid={isInvalid || undefined}
            aria-describedby={
              [description ? descriptionId : null, message ? errorId : null]
                .filter(Boolean)
                .join(" ") || undefined
            }
            onFocus={() => setEditing(false)}
            onChange={(event) => {
              const nextText = event.target.value
              setEditing(true)
              setText(nextText)
              const read = readStepperNumber(nextText, bounds)
              if (read.ok && read.value !== current) {
                if (value === undefined) setUncontrolled(read.value)
                onValueChange?.(read.value)
              }
            }}
            onBlur={() => {
              setEditing(false)
              revert()
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                const read = readStepperNumber(text, bounds)
                if (read.ok) commit(read.value)
                else {
                  setEditing(false)
                  revert()
                }
                return
              }
              if (event.key === "Escape") {
                setEditing(false)
                revert()
                return
              }
              const next = stepperKey(current, event.key, bounds)
              if (next === null) return
              event.preventDefault()
              commit(next)
            }}
            className={cn(
              "relative z-10 w-13 min-w-0 flex-1 bg-transparent px-1 text-center text-sm tabular-nums outline-none disabled:pointer-events-none disabled:opacity-60",
              editing ? "text-fg-1" : "text-transparent caret-transparent"
            )}
            {...props}
          />
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Increase ${typeof label === "string" ? label.toLowerCase() : "value"}`}
          aria-controls={inputId}
          disabled={disabled || !can.up}
          data-part="increase"
          data-slot="stepper-increase"
          onClick={() => commit(stepStepper(current, 1, bounds))}
          className="inline-flex w-control shrink-0 cursor-default items-center justify-center text-fg-3 outline-none transition-colors duration-hover-out select-none hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring group-data-[size=lg]/stepper:w-control-lg group-data-[size=sm]/stepper:w-chip disabled:pointer-events-none disabled:opacity-35"
        >
          <PlusIcon className="size-3.5" />
        </button>
      </div>
      {description ? (
        <p id={descriptionId} className="text-xs text-fg-3">
          {description}
        </p>
      ) : null}
      <p
        id={errorId}
        role="status"
        aria-live="polite"
        hidden={!message}
        className="text-xs text-destructive"
      >
        {message}
      </p>
    </div>
  )
}

export { Stepper }
