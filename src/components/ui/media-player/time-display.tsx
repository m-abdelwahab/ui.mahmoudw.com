/**
 * Elapsed / remaining time labels.
 *
 * Behaviour adapted from Limeplay's Timeline Labels
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors): elapsed on the left, a clickable duration that flips to
 * remaining on the right.
 */
import * as React from "react"
import { cn } from "cn"

import { useMediaPlayer } from "./media-player"
import { formatRemaining, formatTimestamp } from "./time"

export interface TimeDisplayProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * `elapsed` shows the playhead, `duration` the total, `remaining` the time
   * left, and `toggle` is a button that flips between duration and remaining.
   */
  mode?: "elapsed" | "duration" | "remaining" | "toggle"
  className?: string
}

const TimeDisplay = React.forwardRef<HTMLSpanElement, TimeDisplayProps>(
  function TimeDisplay({ className, mode = "elapsed", ...props }, ref) {
    const { currentTime, duration, tone } = useMediaPlayer()
    const [showRemaining, setShowRemaining] = React.useState(false)

    const base = cn(
      "text-xs font-medium whitespace-nowrap tabular-nums",
      tone === "media" ? "text-on-solid/80" : "text-fg-3",
      className
    )

    if (mode === "toggle") {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          data-slot="time-display"
          data-mode="toggle"
          aria-label={showRemaining ? "Show total duration" : "Show remaining time"}
          aria-pressed={showRemaining}
          className={cn(
            base,
            "inline-flex h-6 min-w-[4ch] items-center justify-center rounded-action-24 px-1 outline-none transition-colors duration-hover-out hover:duration-instant",
            "focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
            tone === "media"
              ? "hover:bg-on-solid/15 hover:text-on-solid"
              : "hover:bg-control-hover hover:text-fg-1"
          )}
          onClick={() => setShowRemaining((value) => !value)}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {showRemaining
            ? formatRemaining(currentTime, duration)
            : formatTimestamp(duration, duration)}
        </button>
      )
    }

    const text =
      mode === "duration"
        ? formatTimestamp(duration, duration)
        : mode === "remaining"
          ? formatRemaining(currentTime, duration)
          : formatTimestamp(currentTime, duration)

    return (
      <span
        ref={ref}
        data-slot="time-display"
        data-mode={mode}
        className={cn("inline-flex tabular-nums", base)}
        {...props}
      >
        {text}
      </span>
    )
  }
)

TimeDisplay.displayName = "TimeDisplay"

export { TimeDisplay }
