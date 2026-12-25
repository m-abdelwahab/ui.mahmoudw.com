/**
 * Play / pause / replay control.
 *
 * Behaviour adapted from Limeplay's PlaybackControl
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors); restyled to this system's icon button.
 */
import * as React from "react"
import { PauseIcon as PauseGlyph, PlayIcon as PlayGlyph } from "@hugeicons/core-free-icons"

import { Icon } from "#/components/icons/icon"
import { IconButton, type IconButtonProps } from "#/components/ui/icon-button"

import { mediaChromeClass, useMediaPlayer } from "./media-player"

export interface PlayButtonProps extends Omit<IconButtonProps, "aria-label" | "children"> {
  /** Overrides the accessible name derived from status. */
  label?: string
}

const sizeMap = {
  sm: "sm",
  default: "default",
  lg: "lg",
} as const

/**
 * One button for play, pause and replay. `aria-label`, `aria-keyshortcuts` and
 * the tooltip all follow the media status.
 */
const PlayButton = React.forwardRef<HTMLButtonElement, PlayButtonProps>(
  function PlayButton({ className, label, size = "default", ...props }, ref) {
    const { status, toggle, tone } = useMediaPlayer()
    const playing = status === "playing" || status === "buffering"
    const ended = status === "ended"
    const disabled = status === "idle" || status === "loading" || status === "error"
    const name = label ?? (ended ? "Replay" : playing ? "Pause" : "Play")

    return (
      <IconButton
        {...props}
        ref={ref}
        aria-label={name}
        aria-keyshortcuts="Space"
        data-slot="play-button"
        disabled={disabled}
        onClick={toggle}
        size={sizeMap[size]}
        tooltip={`${name} (Space)`}
        variant="ghost"
        className={mediaChromeClass(tone, typeof className === "string" ? className : undefined)}
      >
        <Icon icon={playing ? PauseGlyph : PlayGlyph} />
      </IconButton>
    )
  }
)

PlayButton.displayName = "PlayButton"

export { PlayButton }
