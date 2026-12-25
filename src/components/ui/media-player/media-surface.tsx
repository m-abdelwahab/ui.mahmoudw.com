/**
 * The native media element wired to the player provider.
 *
 * Behaviour adapted from Limeplay (https://limeplay.winoffrg.dev, MIT,
 * Copyright (c) winoffrg / Limeplay contributors). We intentionally render the
 * browser's own `<video>`/`<audio>`; attaching Shaka Player later would not
 * change this surface or any control.
 */
import * as React from "react"
import { cn } from "cn"

import { useMediaPlayer } from "./media-player"
import { clamp } from "./time"

export type MediaSurfaceProps = Omit<
  React.VideoHTMLAttributes<HTMLVideoElement>,
  "src"
>

/**
 * Renders `<video>` or `<audio>` from the surrounding `MediaPlayer`. Always
 * inside the player root, so the provider's event bridge can bind to the
 * element ref. Audio surfaces are visually hidden (the block draws its own
 * track UI).
 */
const MediaSurface = React.forwardRef<HTMLMediaElement, MediaSurfaceProps>(
  function MediaSurface({ className, ...props }, forwardedRef) {
    const {
      captions,
      kind,
      mediaProps,
      mediaRef,
      muted,
      poster,
      rate,
      src,
      toggle,
      toggleFullscreen,
      volume,
    } = useMediaPlayer()
    const clickTimer = React.useRef<number | undefined>(undefined)
    React.useEffect(() => () => window.clearTimeout(clickTimer.current), [])

    React.useEffect(() => {
      const media = mediaRef.current
      if (!media) return
      const nextVolume = clamp(volume, 0, 1)
      if (media.volume !== nextVolume) media.volume = nextVolume
      if (media.muted !== muted) media.muted = muted
    }, [mediaRef, muted, volume])

    React.useEffect(() => {
      const media = mediaRef.current
      if (media && media.playbackRate !== rate) media.playbackRate = rate
    }, [mediaRef, rate])

    const setRef = (node: HTMLMediaElement | null) => {
      mediaRef.current = node
      if (typeof forwardedRef === "function") forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    }

    const sharedProps = {
      ...mediaProps,
      ...props,
      ref: setRef,
      src,
      "data-slot": "media-surface",
      "data-kind": kind,
      preload: props.preload ?? mediaProps?.preload ?? "metadata",
    } as React.VideoHTMLAttributes<HTMLVideoElement>

    return kind === "audio" ? (
      <audio {...(sharedProps as React.AudioHTMLAttributes<HTMLAudioElement>)} className={cn("hidden", className)}>
        {captions.map((track) => (
          <track
            key={track.src}
            kind="captions"
            src={track.src}
            srcLang={track.srcLang}
            label={track.label}
            default={track.default}
          />
        ))}
      </audio>
    ) : (
      <video
        {...sharedProps}
        playsInline
        poster={poster}
        className={cn("size-full object-contain", className)}
        onClick={(event) => {
          props.onClick?.(event)
          if (event.defaultPrevented) return
          window.clearTimeout(clickTimer.current)
          if (event.detail === 1) clickTimer.current = window.setTimeout(toggle, 240)
          else if (event.detail === 0) toggle()
        }}
        onDoubleClick={(event) => {
          window.clearTimeout(clickTimer.current)
          props.onDoubleClick?.(event)
          if (!event.defaultPrevented) void toggleFullscreen()
        }}
      >
        {captions.map((track) => (
          <track
            key={track.src}
            kind="captions"
            src={track.src}
            srcLang={track.srcLang}
            label={track.label}
            default={track.default}
          />
        ))}
      </video>
    )
  }
)

MediaSurface.displayName = "MediaSurface"

export { MediaSurface }
