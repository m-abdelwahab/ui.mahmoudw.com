/**
 * Audio player block.
 *
 * Behaviour adapted from Limeplay's Audio Player block
 * (https://limeplay.winoffrg.dev/blocks/audio-player, MIT, Copyright (c)
 * winoffrg / Limeplay contributors). Rebuilt on the native `<audio>` element
 * with this system's tokens; same provider and controls as the video block,
 * laid out as a 72–96px track bar. Shaka/streaming can be added later.
 */
import { cn } from "cn"

import { Spinner } from "#/components/ui/spinner"

import { ErrorScreen } from "./error-screen"
import { MediaPlayer, useMediaPlayer, type MediaCaptionTrack } from "./media-player"
import { MediaSurface } from "./media-surface"
import { PlayButton } from "./play-button"
import { PlaybackRate } from "./playback-rate"
import { Poster } from "./poster"
import { TimeDisplay } from "./time-display"
import { Timeline } from "./timeline"
import { VolumeControl } from "./volume-control"

export interface AudioPlayerProps {
  src: string
  title?: string
  artist?: string
  album?: string
  artwork?: string
  captions?: MediaCaptionTrack[]
  className?: string
  defaultVolume?: number
  defaultMuted?: boolean
  rates?: number[]
}

function AudioBuffering() {
  const { status } = useMediaPlayer()
  if (status !== "buffering" && status !== "loading") return null
  return (
    <span className="absolute right-1 bottom-1 z-10 rounded-sm bg-floating p-0.5 shadow-menu">
      <Spinner aria-label="Buffering" className="size-3" />
    </span>
  )
}

/**
 * One row of media UI: artwork, track metadata, transport, volume and speed,
 * with the timeline underneath. The bar keeps its 72px rhythm at narrow
 * container widths and drops the inline volume slider below `@md`.
 */
function AudioPlayer({
  album = "Media lab",
  artist = "Mahmoud Learns",
  artwork = "/media/sample-cover.svg",
  captions,
  className,
  defaultMuted,
  defaultVolume,
  rates,
  src,
  title = "Sample tone",
}: AudioPlayerProps) {
  return (
    <MediaPlayer
      captions={captions}
      className={cn(
        "w-full rounded-xl border-[0.5px] border-line-panel bg-raised p-3 shadow-panel @container/audio",
        className
      )}
      controlsHideDelay={0}
      defaultMuted={defaultMuted}
      defaultVolume={defaultVolume}
      kind="audio"
      rates={rates}
      src={src}
      tone="plain"
    >
      <MediaSurface />

      <div className="flex min-w-0 flex-col gap-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative shrink-0">
            <Poster alt={`${title} artwork`} src={artwork} variant="tile" />
            <AudioBuffering />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-fg-1">{title}</p>
            <p className="truncate text-xs text-fg-3">
              {artist} · {album}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <PlayButton size="lg" />
            <VolumeControl
              className="hidden @md/audio:flex"
              reveal="always"
            />
            <PlaybackRate />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <TimeDisplay className="min-w-10 shrink-0 text-right" mode="elapsed" />
          <Timeline className="flex-1" showPreview />
          <TimeDisplay className="min-w-10 shrink-0" mode="toggle" />
        </div>

        <div className="flex items-center justify-between gap-2 text-2xs text-fg-4">
          <span className="truncate">Sample audio · generated locally, no network</span>
          <span className="hidden shrink-0 @sm/audio:inline">Space / K · J / L · M</span>
        </div>
      </div>

      <ErrorScreen />
    </MediaPlayer>
  )
}

export { AudioPlayer }
