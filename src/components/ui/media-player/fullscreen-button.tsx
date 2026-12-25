/**
 * Fullscreen toggle.
 *
 * Behaviour adapted from Limeplay (https://limeplay.winoffrg.dev, MIT,
 * Copyright (c) winoffrg / Limeplay contributors): fullscreen targets the
 * player root so the chrome stays visible, not the bare video element.
 */
import * as React from "react"
import { CollapseIcon, ExpandIcon } from "#/components/icons/icon"
import { IconButton, type IconButtonProps } from "#/components/ui/icon-button"

import { mediaChromeClass, useMediaPlayer } from "./media-player"

export type FullscreenButtonProps = Omit<IconButtonProps, "aria-label" | "children">

const FullscreenButton = React.forwardRef<HTMLButtonElement, FullscreenButtonProps>(
  function FullscreenButton({ className, ...props }, ref) {
    const { fullscreen, tone, toggleFullscreen } = useMediaPlayer()

    return (
      <IconButton
        ref={ref}
        aria-label={fullscreen ? "Exit fullscreen (F)" : "Fullscreen (F)"}
        aria-keyshortcuts="F"
        data-slot="fullscreen-button"
        onClick={() => void toggleFullscreen()}
        // No selected/pressed fill: the icon and label already flip between
        // Expand and Collapse, so only the normal hover applies.
        tooltip={fullscreen ? "Exit fullscreen (F)" : "Fullscreen (F)"}
        variant="ghost"
        className={mediaChromeClass(tone)}
        {...props}
      >
        {fullscreen ? <CollapseIcon /> : <ExpandIcon />}
      </IconButton>
    )
  }
)

FullscreenButton.displayName = "FullscreenButton"

export { FullscreenButton }
