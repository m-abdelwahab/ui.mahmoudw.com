/**
 * Captions toggle.
 *
 * Behaviour adapted from Limeplay's Captions control
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors); toggles the native text tracks through the provider.
 */
import * as React from "react"
import {
  CaptionsIcon as CaptionsGlyph,
  CaptionsOffIcon as CaptionsOffGlyph,
} from "@hugeicons/core-free-icons"

import { Icon } from "#/components/icons/icon"
import { IconButton, type IconButtonProps } from "#/components/ui/icon-button"

import { mediaChromeClass, useMediaPlayer } from "./media-player"

export type CaptionsButtonProps = Omit<IconButtonProps, "aria-label" | "children">

const CaptionsButton = React.forwardRef<HTMLButtonElement, CaptionsButtonProps>(
  function CaptionsButton({ className, ...props }, ref) {
    const { captionsAvailable, captionsEnabled, tone, toggleCaptions } = useMediaPlayer()

    return (
      <IconButton
        ref={ref}
        aria-label={captionsEnabled ? "Turn off captions (C)" : "Turn on captions (C)"}
        aria-keyshortcuts="C"
        data-slot="captions-button"
        disabled={!captionsAvailable}
        onClick={toggleCaptions}
        selected={captionsEnabled}
        tooltip={
          captionsAvailable
            ? captionsEnabled
              ? "Turn off captions (C)"
              : "Turn on captions (C)"
            : "No captions available"
        }
        variant="ghost"
        className={mediaChromeClass(
          tone,
          "aria-pressed:bg-on-solid/20 aria-pressed:text-on-solid aria-pressed:hover:bg-on-solid/20"
        )}
        {...props}
      >
        <Icon icon={captionsEnabled ? CaptionsGlyph : CaptionsOffGlyph} />
      </IconButton>
    )
  }
)

CaptionsButton.displayName = "CaptionsButton"

export { CaptionsButton }
