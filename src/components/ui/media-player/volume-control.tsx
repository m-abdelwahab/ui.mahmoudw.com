/**
 * Combined volume + mute control: one button, one slider, one hover/focus zone.
 *
 * Behaviour adapted from Limeplay's Volume / Mute controls
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors). The button reflects the level (muted / low / high) and toggles
 * mute; the slider sits beside it — revealed on hover/focus in the video block,
 * always visible in the audio block. Radius comes from the slider role tokens.
 */
import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import {
  VolumeHighIcon,
  VolumeLowIcon,
  VolumeMuteIcon,
} from "#/components/icons/icon"
import { IconButton } from "#/components/ui/icon-button"

import { mediaChromeClass, useMediaPlayer } from "./media-player"

export interface VolumeControlProps {
  className?: string
  /**
   * `hover` grows the slider out of the button on hover/focus (video chrome);
   * `always` keeps it visible (audio rows).
   */
  reveal?: "hover" | "always"
  /** Show the numeric percentage (or "Muted") next to the track. */
  showValue?: boolean
}

function VolumeSlider({ muted, showValue = false }: { muted: boolean; showValue?: boolean }) {
  const { setVolume, tone, volume } = useMediaPlayer()
  const mediaTone = tone === "media"
  // While muted the track reads 0 but stays fully interactive: dragging it
  // unmutes at the dragged level (provider handles that in setVolume).
  const display = muted ? 0 : volume

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <SliderPrimitive.Root
        aria-label="Volume"
        className="relative flex h-4 min-w-0 flex-1 touch-none items-center select-none"
        max={1}
        min={0}
        step={0.01}
        thumbAlignment="edge"
        value={[display]}
        onValueChange={(next) => setVolume(Array.isArray(next) ? next[0] : next)}
      >
        <SliderPrimitive.Control className="relative flex h-4 w-full touch-none items-center select-none">
          <SliderPrimitive.Track
            data-slot="volume-track"
            data-muted={muted || undefined}
            className={cn(
              "relative h-1 w-full grow overflow-hidden rounded-slider-track transition-opacity duration-quick",
              mediaTone ? "bg-on-solid/25" : "bg-control",
              muted && "opacity-60"
            )}
          >
            <SliderPrimitive.Indicator
              data-slot="volume-progress"
              className={cn(
                "h-full rounded-slider-track",
                mediaTone ? "bg-on-solid" : "bg-fg-2"
              )}
            />
          </SliderPrimitive.Track>
          <SliderPrimitive.Thumb
            aria-label="Volume"
            aria-valuetext={`${Math.round(display * 100)}% volume${muted ? ", muted" : ""}`}
            data-slot="volume-thumb"
            className={cn(
              "relative block size-3 shrink-0 rounded-slider-thumb border-[0.5px] shadow-button outline-none",
              "focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
              mediaTone
                ? "border-on-solid/30 bg-on-solid"
                : "border-(--thumb-ring) bg-(--slider-thumb)"
            )}
          />
        </SliderPrimitive.Control>
      </SliderPrimitive.Root>
      {showValue ? (
        <span
          aria-hidden="true"
          className={cn(
            "w-[5ch] shrink-0 text-right text-2xs font-medium tabular-nums",
            mediaTone ? "text-on-solid/70" : "text-fg-3"
          )}
        >
          {muted ? "Muted" : `${Math.round(display * 100)}%`}
        </span>
      ) : null}
    </div>
  )
}

const VolumeControl = React.forwardRef<HTMLDivElement, VolumeControlProps>(
  function VolumeControl({ className, reveal = "hover", showValue = false }, ref) {
    const { muted, setVolume, tone, toggleMute, volume } = useMediaPlayer()
    const silent = muted || volume === 0
    const display = silent ? 0 : volume

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
      event.preventDefault()
      event.stopPropagation()
      const delta = event.key === "ArrowUp" ? 0.05 : -0.05
      setVolume(display + delta)
    }

    return (
      <div
        ref={ref}
        data-slot="volume-control"
        data-reveal={reveal}
        data-muted={silent || undefined}
        className={cn("group/volume flex items-center", className)}
        onKeyDown={onKeyDown}
      >
        <IconButton
          aria-label={silent ? "Unmute" : "Mute"}
          aria-keyshortcuts="M"
          // No aria-pressed: the label already flips Mute/Unmute, and the
          // pressed fill would recolour the button over video.
          data-slot="mute-button"
          onClick={toggleMute}
          tooltip={silent ? "Unmute (M)" : "Mute (M)"}
          variant="ghost"
          className={mediaChromeClass(tone)}
        >
          {silent ? (
            <VolumeMuteIcon />
          ) : volume < 0.5 ? (
            <VolumeLowIcon />
          ) : (
            <VolumeHighIcon />
          )}
        </IconButton>

        <div
          data-slot="volume-slider"
          className={cn(
            "flex min-w-0 items-center overflow-hidden transition-[width,opacity,margin] duration-quick",
            reveal === "always"
              ? "ml-1 w-20 opacity-100"
              : "ml-0 w-0 opacity-0 group-hover/volume:ml-1 group-hover/volume:w-20 group-hover/volume:opacity-100 group-focus-within/volume:ml-1 group-focus-within/volume:w-20 group-focus-within/volume:opacity-100"
          )}
        >
          <VolumeSlider muted={silent} showValue={showValue} />
        </div>
      </div>
    )
  }
)

VolumeControl.displayName = "VolumeControl"

export { VolumeControl }
