/**
 * Fallback poster.
 *
 * Behaviour adapted from Limeplay's Fallback Poster
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors): covers the frame until the first frame is painted, and backs
 * audio artwork with a tile variant.
 */
import * as React from "react"
import { PlayIcon as PlayGlyph } from "@hugeicons/core-free-icons"
import { cn } from "cn"

import { Icon } from "#/components/icons/icon"

import { useMediaPlayer } from "./media-player"

export interface PosterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image URL. Falls back to a branded placeholder when absent. */
  src?: string
  /** Accessible description; decorative by default. */
  alt?: string
  /**
   * `cover` is the full-frame video poster; `tile` is a square artwork tile for
   * audio rows (never hidden after playback starts).
   */
  variant?: "cover" | "tile"
}

const Poster = React.forwardRef<HTMLDivElement, PosterProps>(function Poster(
  { alt = "", className, src, variant = "cover", children, ...props },
  ref
) {
  const { currentTime, hasStarted, status, tone } = useMediaPlayer()
  const hidden = variant === "cover" && (hasStarted || status === "error" || currentTime > 0)

  if (hidden) return null

  const mediaTone = tone === "media"

  return (
    <div
      ref={ref}
      aria-hidden={alt ? undefined : true}
      data-slot="poster"
      data-variant={variant}
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        variant === "cover"
          ? "pointer-events-none absolute inset-0 z-[2]"
          : "relative size-11 rounded-md border-[0.5px] border-line-chip",
        variant === "cover" && (mediaTone ? "bg-(--media-scrim-strong)" : "bg-control"),
        className
      )}
      {...props}
    >
      {src ? (
        <img
          alt={alt}
          className={cn("size-full", variant === "cover" ? "object-cover" : "object-cover")}
          draggable={false}
          height={variant === "cover" ? undefined : 44}
          src={src}
          width={variant === "cover" ? undefined : 44}
        />
      ) : (
        <span
          className={cn(
            "flex size-full items-center justify-center",
            mediaTone ? "text-on-solid/30" : "text-fg-4"
          )}
        >
          <Icon icon={PlayGlyph} size={variant === "cover" ? 28 : 16} />
        </span>
      )}
      {children}
    </div>
  )
})

Poster.displayName = "Poster"

export { Poster }
