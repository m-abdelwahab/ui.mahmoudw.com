/**
 * Playback speed menu.
 *
 * Behaviour adapted from Limeplay's Playback Rate control
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors); rebuilt as our dropdown menu with a radio group.
 */
import * as React from "react"
import { cn } from "cn"

import { Button } from "#/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"

import { mediaChromeClass, useMediaPlayer } from "./media-player"

export interface PlaybackRateProps {
  className?: string
}

function formatRate(rate: number): string {
  return `${Number.isInteger(rate) ? rate : rate.toString().replace(/0$/, "")}×`
}

/**
 * A compact `1×` trigger that opens a radio menu of the provider's `rates`.
 * The label stays visible (unlike an icon) because rate is a persistent mode.
 */
const PlaybackRate = React.forwardRef<HTMLButtonElement, PlaybackRateProps>(
  function PlaybackRate({ className }, ref) {
    const { rate, rates, setRate, tone } = useMediaPlayer()

    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              ref={ref}
              aria-label={`Playback speed, ${formatRate(rate)}`}
              data-slot="playback-rate-trigger"
              size="xs"
              variant="ghost"
              className={cn(
                mediaChromeClass(tone),
                "h-6 min-w-7 px-1.5 text-xs font-medium tabular-nums",
                className
              )}
            />
          }
        >
          {formatRate(rate)}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40" side="top" sideOffset={8}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Playback speed</DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup
            value={String(rate)}
            onValueChange={(value) => setRate(Number(value))}
          >
            {rates.map((option) => (
              <DropdownMenuRadioItem key={option} value={String(option)}>
                {formatRate(option)}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
)

PlaybackRate.displayName = "PlaybackRate"

export { PlaybackRate }
