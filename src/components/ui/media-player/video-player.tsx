/**
 * Video player block.
 *
 * Behaviour adapted from Limeplay's Video Player block
 * (https://limeplay.winoffrg.dev/blocks/video-player, MIT, Copyright (c)
 * winoffrg / Limeplay contributors). Rebuilt on the native `<video>` element
 * with this system's tokens, icon buttons, menus and tooltips. Shaka Player
 * (HLS/DASH) can be attached later through the ref exposed by
 * `useMediaPlayer()`; this block intentionally plays local MP4 only.
 *
 * The rendition menu is a labelled sample: it demonstrates the stream selector
 * UI without fetching anything. Nothing here makes a network call.
 */
import * as React from "react"
import {
  ChevronDownIcon as ChevronDownGlyph,
  GoBackward10SecIcon as Back10Glyph,
  GoForward10SecIcon as Forward10Glyph,
} from "@hugeicons/core-free-icons"
import { cn } from "cn"

import { Icon } from "#/components/icons/icon"
import { Badge } from "#/components/ui/badge"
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
import { IconButton } from "#/components/ui/icon-button"
import { Spinner } from "#/components/ui/spinner"

import { CaptionsButton } from "./captions-button"
import { ErrorScreen } from "./error-screen"
import { FullscreenButton } from "./fullscreen-button"
import {
  MediaPlayer,
  useMediaPlayer,
  type MediaCaptionTrack,
  type MediaPlayerProps,
} from "./media-player"
import { MediaSurface } from "./media-surface"
import { PipButton } from "./pip-button"
import { PlayButton } from "./play-button"
import { PlaybackRate } from "./playback-rate"
import { Poster } from "./poster"
import { TimeDisplay } from "./time-display"
import { Timeline } from "./timeline"
import { VolumeControl } from "./volume-control"

export interface VideoPlayerProps {
  src: string
  poster?: string
  title?: string
  subtitle?: string
  captions?: MediaCaptionTrack[]
  className?: string
  mediaProps?: MediaPlayerProps["mediaProps"]
  defaultMuted?: boolean
  muted?: boolean
  onMutedChange?: (muted: boolean) => void
  defaultVolume?: number
  rates?: number[]
  /** Sample renditions shown in the stream selector; no source switching. */
  qualities?: string[]
  /** Milliseconds before the chrome auto-hides while playing (0 keeps it). */
  controlsHideDelay?: number
  aspect?: "video" | "square" | "fill"
}

const DEFAULT_QUALITIES = ["Auto", "1080p", "720p", "480p"]

function BackSeekButton() {
  const { seekBy, status } = useMediaPlayer()
  return (
    <IconButton
      aria-label="Back 10 seconds (J)"
      aria-keyshortcuts="J"
      className="hidden text-on-solid hover:bg-on-solid/15 hover:text-on-solid @md/player:inline-flex"
      disabled={status === "idle" || status === "loading" || status === "error"}
      onClick={() => seekBy(-10)}
      tooltip="Back 10 seconds (J)"
      variant="ghost"
    >
      <Icon icon={Back10Glyph} />
    </IconButton>
  )
}

function ForwardSeekButton() {
  const { seekBy, status } = useMediaPlayer()
  return (
    <IconButton
      aria-label="Forward 10 seconds (L)"
      aria-keyshortcuts="L"
      className="hidden text-on-solid hover:bg-on-solid/15 hover:text-on-solid @md/player:inline-flex"
      disabled={status === "idle" || status === "loading" || status === "error"}
      onClick={() => seekBy(10)}
      tooltip="Forward 10 seconds (L)"
      variant="ghost"
    >
      <Icon icon={Forward10Glyph} />
    </IconButton>
  )
}

function RenditionMenu({ options }: { options: string[] }) {
  const [value, setValue] = React.useState(options[0] ?? "Auto")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={`Stream quality, ${value} (sample)`}
            data-slot="rendition-menu-trigger"
            size="xs"
            variant="ghost"
            className="text-on-solid hover:bg-on-solid/15 hover:text-on-solid aria-expanded:bg-on-solid/15"
          />
        }
      >
        {value}
        <Icon icon={ChevronDownGlyph} className="size-3!" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40" sideOffset={6}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Stream quality · sample</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option} value={option}>
              {option}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Draws the active native cue above the scrims and control bar. The provider
 * keeps tracks in `hidden` mode so cues keep firing but the browser does not
 * paint them under our gradient (which dimmed the text badly over bright video).
 */
function CaptionOverlay() {
  const { captions, captionsEnabled, mediaRef } = useMediaPlayer()
  const [text, setText] = React.useState("")

  React.useEffect(() => {
    const media = mediaRef.current
    if (!media) return
    const tracks = Array.from(media.textTracks).filter(
      (track) => track.kind === "captions" || track.kind === "subtitles"
    )

    const read = () => {
      let next = ""
      for (const track of tracks) {
        if (track.mode === "disabled") continue
        const cues = Array.from(track.activeCues ?? [])
        const cue = cues.find((item) => "text" in item) as VTTCue | undefined
        if (cue?.text) {
          next = cue.text
          break
        }
      }
      setText(next)
    }

    read()
    media.addEventListener("timeupdate", read)
    for (const track of tracks) track.addEventListener("cuechange", read)
    return () => {
      media.removeEventListener("timeupdate", read)
      for (const track of tracks) track.removeEventListener("cuechange", read)
    }
  }, [captions, captionsEnabled, mediaRef])

  if (!captionsEnabled || !text) return null

  return (
    <div
      aria-live="off"
      data-slot="media-captions"
      className="pointer-events-none absolute inset-x-0 bottom-20 z-10 flex justify-center px-4"
    >
      <span className="max-w-[85%] rounded-sm bg-(--media-scrim) px-2 py-1 text-center text-sm leading-snug whitespace-pre-line text-on-solid">
        {text}
      </span>
    </div>
  )
}

function BufferingOverlay() {
  const { status } = useMediaPlayer()
  const [visible, setVisible] = React.useState(false)
  const active = status === "buffering" || status === "loading"

  React.useEffect(() => {
    if (!active) {
      setVisible(false)
      return
    }
    const timer = window.setTimeout(() => setVisible(true), 350)
    return () => window.clearTimeout(timer)
  }, [active])

  if (!visible) return null
  return (
    <div
      aria-live="polite"
      data-slot="media-buffering"
      className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2"
    >
      <Spinner aria-label="Buffering" className="size-6 text-on-solid" />
      <span className="text-2xs font-medium text-on-solid/70">Buffering</span>
    </div>
  )
}

const aspectClass = {
  video: "aspect-video",
  square: "aspect-square",
  fill: "h-full min-h-56",
} as const

/**
 * Composed block: the provider root, native video surface, poster, scrims,
 * top metadata, buffering/error states and a two-row control bar. Everything
 * inside the root reads the same provider, so swapping `src` keeps the chrome.
 */
function VideoPlayer({
  aspect = "video",
  captions,
  className,
  controlsHideDelay,
  defaultMuted,
  muted,
  onMutedChange,
  defaultVolume,
  mediaProps,
  poster,
  qualities = DEFAULT_QUALITIES,
  rates,
  src,
  subtitle,
  title,
}: VideoPlayerProps) {
  return (
    <MediaPlayer
      captions={captions}
      className={cn(
        "w-full rounded-lg border-[0.5px] border-line-panel bg-(--media-scrim-strong) text-on-solid shadow-panel",
        aspectClass[aspect],
        "[&:fullscreen]:aspect-auto [&:fullscreen]:h-screen [&:fullscreen]:rounded-none",
        className
      )}
      controlsHideDelay={controlsHideDelay}
      defaultMuted={defaultMuted}
      muted={muted}
      onMutedChange={onMutedChange}
      defaultVolume={defaultVolume}
      kind="video"
      mediaProps={{ playsInline: true, ...mediaProps }}
      poster={poster}
      rates={rates}
      src={src}
      tone="media"
    >
      <div className="relative size-full overflow-hidden">
        <MediaSurface />

        <Poster alt={title ? `${title} poster` : ""} src={poster} />

        {/* Shade only the edges behind visible controls, never the playing frame at rest. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-16 bg-gradient-to-b from-black/60 to-transparent transition-opacity duration-regular group-data-[idle]/media:opacity-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-24 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-opacity duration-regular group-data-[idle]/media:opacity-0" />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-3 transition-[opacity,transform] duration-regular group-data-[idle]/media:-translate-y-2 group-data-[idle]/media:opacity-0 @max-sm/player:group-has-[[data-slot=timeline-preview]]/media:opacity-0 @md/player:p-4">
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-2">
              <h2 className="truncate text-sm font-medium text-on-solid">
                {title ?? "Untitled clip"}
              </h2>
              {qualities.length > 0 && (
                <Badge className="border-on-solid/20 bg-on-solid/10 text-on-solid" size="sm" variant="outline">
                  Sample
                </Badge>
              )}
            </div>
            {(subtitle || qualities.length > 0) && (
              <p className="mt-0.5 truncate text-xs text-on-solid/70">
                {subtitle ?? "Local sample media · no network"}
              </p>
            )}
          </div>
          {qualities.length > 0 && (
            <div className="pointer-events-auto flex shrink-0 items-center gap-1">
              <RenditionMenu options={qualities} />
            </div>
          )}
        </div>

        <BufferingOverlay />
        <CaptionOverlay />
        <ErrorScreen />

        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-1 pb-2 transition-[opacity,transform] duration-regular group-data-[idle]/media:translate-y-2 group-data-[idle]/media:opacity-0">
          <div className="flex items-center gap-2 px-3 @md/player:px-4">
            <TimeDisplay className="min-w-9 shrink-0 text-right" mode="elapsed" />
            <Timeline className="flex-1" />
            <TimeDisplay className="min-w-9 shrink-0" mode="toggle" />
          </div>

          <div className="flex items-center gap-1 px-2 @md/player:gap-1.5 @md/player:px-3">
            <PlayButton size="lg" />
            <BackSeekButton />
            <ForwardSeekButton />

            <div className="ml-auto flex items-center gap-1 @md/player:gap-1.5">
              <VolumeControl reveal="hover" />
              <PlaybackRate className="hidden @sm/player:inline-flex" />
              <CaptionsButton />
              <PipButton className="hidden @sm/player:inline-flex" />
              <FullscreenButton />
            </div>
          </div>
        </div>
      </div>
    </MediaPlayer>
  )
}

export { VideoPlayer }
