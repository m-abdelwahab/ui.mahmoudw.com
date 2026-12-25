/**
 * Picture-in-picture toggle.
 *
 * Behaviour adapted from Limeplay's PiP control
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors); uses the native Picture-in-Picture API.
 */
import * as React from "react"
import {
  PictureInPictureIcon as PipGlyph,
  PictureInPictureExitIcon as PipExitGlyph,
} from "@hugeicons/core-free-icons"

import { Icon } from "#/components/icons/icon"
import { IconButton, type IconButtonProps } from "#/components/ui/icon-button"

import { mediaChromeClass, useMediaPlayer } from "./media-player"

export type PipButtonProps = Omit<IconButtonProps, "aria-label" | "children">

const PipButton = React.forwardRef<HTMLButtonElement, PipButtonProps>(
  function PipButton({ className, ...props }, ref) {
    const { kind, pipActive, pipSupported, status, tone, togglePip } = useMediaPlayer()
    const disabled = kind !== "video" || !pipSupported || status === "error"

    return (
      <IconButton
        ref={ref}
        aria-label={pipActive ? "Exit picture-in-picture (P)" : "Picture-in-picture (P)"}
        aria-keyshortcuts="P"
        data-slot="pip-button"
        disabled={disabled}
        onClick={() => void togglePip()}
        selected={pipActive}
        tooltip={
          disabled
            ? "Picture-in-picture is not available"
            : pipActive
              ? "Exit picture-in-picture (P)"
              : "Picture-in-picture (P)"
        }
        variant="ghost"
        className={mediaChromeClass(
          tone,
          "aria-pressed:bg-on-solid/20 aria-pressed:text-on-solid aria-pressed:hover:bg-on-solid/20"
        )}
        {...props}
      >
        <Icon icon={pipActive ? PipExitGlyph : PipGlyph} />
      </IconButton>
    )
  }
)

PipButton.displayName = "PipButton"

export { PipButton }
