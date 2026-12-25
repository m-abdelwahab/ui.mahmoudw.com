/**
 * Media player provider and root.
 *
 * Behaviour adapted from Limeplay (https://limeplay.winoffrg.dev, MIT,
 * Copyright (c) winoffrg / Limeplay contributors). Rebuilt here on the native
 * `<video>` / `<audio>` element with this system's tokens and grammar; no
 * Limeplay code is copied verbatim. HLS/DASH can later be added by attaching
 * Shaka Player (or hls.js) to the media element exposed by `useMediaPlayer()`.
 */
import * as React from "react"
import { cn } from "cn"
import { OverlayContainer } from "../overlay-container"
import { documentPip, openPlayerWindow } from "./document-pip"

import { clamp, readTimeRanges } from "./time"
import { createIdleTimer } from "./idle"
import { mediaShortcutForKey, seekStepFor, type MediaShortcutAction } from "./keyboard"

export type MediaKind = "video" | "audio"
export type MediaStatus =
  | "idle"
  | "loading"
  | "ready"
  | "playing"
  | "paused"
  | "buffering"
  | "ended"
  | "error"

/** `media` = chrome over a video frame; `plain` = chrome on a normal surface. */
export type MediaTone = "media" | "plain"

export interface MediaCaptionTrack {
  src: string
  srcLang: string
  label: string
  default?: boolean
}

export interface MediaPlayerState {
  buffered: Array<[number, number]>
  captionsAvailable: boolean
  captionsEnabled: boolean
  currentTime: number
  duration: number
  error: MediaError | null
  fullscreen: boolean
  hasStarted: boolean
  idle: boolean
  kind: MediaKind
  muted: boolean
  pipActive: boolean
  pipSupported: boolean
  rate: number
  rates: number[]
  status: MediaStatus
  tone: MediaTone
  volume: number
}

export interface MediaPlayerActions {
  pause: () => void
  play: () => void
  reload: () => void
  seek: (seconds: number) => void
  seekBy: (delta: number) => void
  setRate: (rate: number) => void
  setVolume: (volume: number) => void
  toggle: () => void
  toggleCaptions: () => void
  toggleFullscreen: () => void
  toggleMute: () => void
  togglePip: () => void
}

interface MediaPlayerContextValue extends MediaPlayerState, MediaPlayerActions {
  captions: MediaCaptionTrack[]
  containerRef: React.RefObject<HTMLDivElement | null>
  controlsHidden: boolean
  mediaProps?: Omit<React.MediaHTMLAttributes<HTMLMediaElement>, "src" | "onError">
  mediaRef: React.RefObject<HTMLMediaElement | null>
  poster?: string
  poke: () => void
  src: string
}

const MediaPlayerContext = React.createContext<MediaPlayerContextValue | null>(null)

export function useMediaPlayer(): MediaPlayerContextValue {
  const context = React.useContext(MediaPlayerContext)
  if (!context) {
    throw new Error("useMediaPlayer must be used inside <MediaPlayer>")
  }
  return context
}

export function useMediaPlayerState(): MediaPlayerState {
  const { buffered, captionsAvailable, captionsEnabled, currentTime, duration, error, fullscreen, hasStarted, idle, kind, muted, pipActive, pipSupported, rate, rates, status, tone, volume } =
    useMediaPlayer()
  return {
    buffered,
    captionsAvailable,
    captionsEnabled,
    currentTime,
    duration,
    error,
    fullscreen,
    hasStarted,
    idle,
    kind,
    muted,
    pipActive,
    pipSupported,
    rate,
    rates,
    status,
    tone,
    volume,
  }
}

export function useMediaPlayerActions(): MediaPlayerActions {
  const { pause, play, reload, seek, seekBy, setRate, setVolume, toggle, toggleCaptions, toggleFullscreen, toggleMute, togglePip } = useMediaPlayer()
  return {
    pause,
    play,
    reload,
    seek,
    seekBy,
    setRate,
    setVolume,
    toggle,
    toggleCaptions,
    toggleFullscreen,
    toggleMute,
    togglePip,
  }
}

function useControllableState<T>(options: {
  value: T | undefined
  defaultValue: T
  onChange?: (value: T) => void
}) {
  const { value, defaultValue, onChange } = options
  const [internal, setInternal] = React.useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : internal
  const set = React.useCallback(
    (next: T) => {
      if (!controlled) setInternal(next)
      onChange?.(next)
    },
    [controlled, onChange]
  )
  return [current, set] as const
}

export interface MediaPlayerProps
  extends Omit<
    React.ComponentPropsWithoutRef<"div">,
    "onError" | "defaultValue" | "onRateChange" | "onVolumeChange"
  > {
  /** Native media element kind. Defaults to `video`. */
  kind?: MediaKind
  /** Media URL. Local sample files only in this repo; no network calls. */
  src: string
  /** Poster image; also used by the `Poster` primitive. */
  poster?: string
  /** Subtitle tracks, rendered as native `<track>` children. */
  captions?: MediaCaptionTrack[]
  /** Chrome palette: `media` over a video frame, `plain` on a surface. */
  tone?: MediaTone
  /** Playback speeds offered by `PlaybackRate`. */
  rates?: number[]
  /** Controlled/uncontrolled volume (0–1). */
  volume?: number
  defaultVolume?: number
  onVolumeChange?: (volume: number) => void
  /** Controlled/uncontrolled mute. */
  muted?: boolean
  defaultMuted?: boolean
  onMutedChange?: (muted: boolean) => void
  /** Controlled/uncontrolled playback rate. */
  rate?: number
  defaultRate?: number
  onRateChange?: (rate: number) => void
  /** Controlled/uncontrolled caption visibility. */
  captionsEnabled?: boolean
  defaultCaptionsEnabled?: boolean
  onCaptionsChange?: (enabled: boolean) => void
  /** Milliseconds before the chrome hides while playing; 0 keeps it visible. */
  controlsHideDelay?: number
  /** Attributes forwarded to the native media element. */
  mediaProps?: Omit<React.MediaHTMLAttributes<HTMLMediaElement>, "src" | "onError">
  /** Called with the native MediaError (plus our copy is rendered by ErrorScreen). */
  onMediaError?: (error: MediaError | null) => void
}

/**
 * Owns the media element, its state and every action. Renders the focusable
 * player root (Tab lands here; the keyboard map is handled here too).
 */
const MediaPlayer = React.forwardRef<HTMLDivElement, MediaPlayerProps>(
  function MediaPlayer(
    {
      kind = "video",
      src,
      poster,
      captions = [],
      tone = "plain",
      rates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
      volume: volumeProp,
      defaultVolume = 1,
      onVolumeChange,
      muted: mutedProp,
      defaultMuted = false,
      onMutedChange,
      rate: rateProp,
      defaultRate = 1,
      onRateChange,
      captionsEnabled: captionsEnabledProp,
      defaultCaptionsEnabled = false,
      onCaptionsChange,
      controlsHideDelay = 2600,
      mediaProps,
      onMediaError,
      className,
      children,
      onKeyDown,
      onPointerDown,
      onPointerMove,
      ...props
    },
    forwardedRef
  ) {
    const containerRef = React.useRef<HTMLDivElement | null>(null)
    const mediaRef = React.useRef<HTMLMediaElement | null>(null)

    const [status, setStatus] = React.useState<MediaStatus>("idle")
    const [currentTime, setCurrentTime] = React.useState(0)
    const [duration, setDuration] = React.useState(0)
    const [buffered, setBuffered] = React.useState<Array<[number, number]>>([])
    const [error, setError] = React.useState<MediaError | null>(null)
    const [pipActive, setPipActive] = React.useState(false)
    const [pipSupported, setPipSupported] = React.useState(false)
    const [nativeFullscreen, setFullscreen] = React.useState(false)
    const [expanded, setExpanded] = React.useState(false)
    const fullscreen = nativeFullscreen || expanded
    const pipWindow = React.useRef<Window | null>(null)
    const [hasStarted, setHasStarted] = React.useState(false)
    const [idle, setIdle] = React.useState(false)

    const [volume, setVolumeState] = useControllableState({
      value: volumeProp,
      defaultValue: defaultVolume,
      onChange: onVolumeChange,
    })
    const [muted, setMutedState] = useControllableState({
      value: mutedProp,
      defaultValue: defaultMuted,
      onChange: onMutedChange,
    })
    const [rate, setRateState] = useControllableState({
      value: rateProp,
      defaultValue: defaultRate,
      onChange: onRateChange,
    })
    const [captionsEnabled, setCaptionsEnabled] = useControllableState({
      value: captionsEnabledProp,
      defaultValue: defaultCaptionsEnabled,
      onChange: onCaptionsChange,
    })

    const captionsAvailable = captions.length > 0
    // Used to bring sound back when the user mutes at 0 or drags to 0.
    const lastAudibleVolumeRef = React.useRef(defaultVolume > 0 ? defaultVolume : 0.5)

    /* ------------------------------------------------------------ actions */

    const play = React.useCallback(() => {
      const media = mediaRef.current
      if (!media) return
      const promise = media.play()
      if (promise && typeof promise.catch === "function") promise.catch(() => undefined)
    }, [])

    const pause = React.useCallback(() => {
      mediaRef.current?.pause()
    }, [])

    const toggle = React.useCallback(() => {
      const media = mediaRef.current
      if (!media) return
      if (media.paused) {
        play()
      } else {
        pause()
      }
    }, [pause, play])

    const seek = React.useCallback(
      (seconds: number) => {
        const media = mediaRef.current
        if (!media) return
        const limit = Number.isFinite(media.duration) ? media.duration : duration
        const next = clamp(seconds, 0, limit || 0)
        media.currentTime = next
        setCurrentTime(next)
      },
      [duration]
    )

    const seekBy = React.useCallback(
      (delta: number) => {
        const media = mediaRef.current
        if (!media) return
        seek((Number.isFinite(media.currentTime) ? media.currentTime : currentTime) + delta)
      },
      [currentTime, seek]
    )

    const setVolume = React.useCallback(
      (next: number) => {
        const value = clamp(next, 0, 1)
        if (value > 0) lastAudibleVolumeRef.current = value
        setVolumeState(value)
        const media = mediaRef.current
        if (media) {
          media.volume = value
          // Dragging while muted (or from 0) always brings sound back.
          if (value > 0 && media.muted) {
            media.muted = false
            setMutedState(false)
          }
        }
      },
      [setMutedState, setVolumeState]
    )

    const toggleMute = React.useCallback(() => {
      const media = mediaRef.current
      const isMuted = media ? media.muted : muted
      const level = media ? media.volume : volume
      if (isMuted || level === 0) {
        // Unmute at the previous audible level (or a sane default).
        const restore =
          level > 0 ? level : lastAudibleVolumeRef.current > 0 ? lastAudibleVolumeRef.current : 0.5
        setVolumeState(restore)
        setMutedState(false)
        if (media) {
          media.volume = restore
          media.muted = false
        }
        return
      }
      setMutedState(true)
      if (media) media.muted = true
    }, [muted, setMutedState, setVolumeState, volume])

    const setRate = React.useCallback(
      (next: number) => {
        setRateState(next)
        if (mediaRef.current) mediaRef.current.playbackRate = next
      },
      [setRateState]
    )

    const toggleCaptions = React.useCallback(() => {
      if (!captionsAvailable) return
      setCaptionsEnabled(!captionsEnabled)
    }, [captionsAvailable, captionsEnabled, setCaptionsEnabled])

    const togglePip = React.useCallback(async () => {
      if (kind !== "video") return
      if (pipWindow.current) {
        pipWindow.current.close()
        return
      }
      const media = mediaRef.current as HTMLVideoElement | null
      const host = containerRef.current?.closest<HTMLElement>("[data-player-host]")
      if (host && documentPip() && !document.pictureInPictureElement) {
        try {
          const pip = await openPlayerWindow(host, () => {
            pipWindow.current = null
            setPipActive(false)
          })
          if (pip) {
            pipWindow.current = pip
            setPipActive(true)
            setExpanded(false)
          }
          return
        } catch {
          // Some embedded contexts expose Document PiP but allow only native video PiP.
        }
      }
      if (!media || typeof media.requestPictureInPicture !== "function") return
      try {
        if (typeof document !== "undefined" && document.pictureInPictureElement) {
          await document.exitPictureInPicture()
        } else {
          await media.requestPictureInPicture()
        }
      } catch {
        setPipActive(false)
      }
    }, [kind])

    const toggleFullscreen = React.useCallback(async () => {
      const element = containerRef.current
      if (!element || pipWindow.current) return
      if (expanded) {
        setExpanded(false)
        return
      }
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen()
        } else if (document.fullscreenEnabled && element.requestFullscreen) {
          await element.requestFullscreen()
        } else {
          setExpanded(true)
        }
      } catch {
        if (!document.fullscreenElement) setExpanded(true)
      }
    }, [expanded])

    React.useEffect(() => {
      if (!expanded) return
      const previous = document.body.style.overflow
      document.body.style.overflow = "hidden"
      const escape = (e: KeyboardEvent) => {
        if (e.key === "Escape") setExpanded(false)
      }
      document.addEventListener("keydown", escape)
      return () => {
        document.body.style.overflow = previous
        document.removeEventListener("keydown", escape)
      }
    }, [expanded])

    const reload = React.useCallback(() => {
      const media = mediaRef.current
      setError(null)
      setStatus("loading")
      setCurrentTime(0)
      setBuffered([])
      setHasStarted(false)
      onMediaError?.(null)
      if (media) media.load()
    }, [onMediaError])

    const previousSrc = React.useRef(src)
    React.useEffect(() => {
      if (previousSrc.current === src) return
      previousSrc.current = src
      setCurrentTime(0)
      setDuration(0)
      setBuffered([])
      setError(null)
      setHasStarted(false)
      setPipActive(false)
    }, [src])

    /* --------------------------------------------------------------- idle */

    const idleTimer = React.useRef<ReturnType<typeof createIdleTimer> | null>(null)
    const poke = React.useCallback(() => {
      idleTimer.current?.poke()
      setIdle(false)
    }, [])

    React.useEffect(() => {
      if (idle || status !== "playing" || controlsHideDelay <= 0) return
      const timer = createIdleTimer({
        timeout: controlsHideDelay,
        onIdle: () => {
          setIdle(true)
        },
      })
      idleTimer.current = timer
      timer.poke()
      return () => {
        timer.stop()
        idleTimer.current = null
      }
    }, [controlsHideDelay, idle, status])

    React.useEffect(() => {
      if (status !== "playing") setIdle(false)
    }, [status])

    /* -------------------------------------------------- element listeners */

    React.useEffect(() => {
      setPipSupported(
        kind === "video" &&
          typeof document !== "undefined" &&
          Boolean(document.pictureInPictureEnabled || (documentPip() && containerRef.current?.closest("[data-player-host]")))
      )
    }, [kind])

    React.useEffect(() => {
      if (typeof document === "undefined") return
      const sync = () => setFullscreen(document.fullscreenElement === containerRef.current)
      document.addEventListener("fullscreenchange", sync)
      return () => document.removeEventListener("fullscreenchange", sync)
    }, [])

    React.useEffect(() => {
      const media = mediaRef.current
      if (!media) return
      const onEnterPip = () => setPipActive(true)
      const onLeavePip = () => setPipActive(false)
      media.addEventListener("enterpictureinpicture", onEnterPip)
      media.addEventListener("leavepictureinpicture", onLeavePip)
      return () => {
        media.removeEventListener("enterpictureinpicture", onEnterPip)
        media.removeEventListener("leavepictureinpicture", onLeavePip)
      }
    }, [kind])

    // Keep native caption modes in sync with the controlled state.
    React.useEffect(() => {
      const media = mediaRef.current
      if (!media) return
      const tracks = Array.from(media.textTracks).filter(
        (track) => track.kind === "captions" || track.kind === "subtitles"
      )
      // "hidden" keeps cues parsed (and cuechange firing) without letting the
      // browser paint them under our scrim; the block renders its own overlay.
      for (const track of tracks) {
        track.mode = captionsEnabled ? "hidden" : "disabled"
      }
    }, [captionsEnabled, src])

    /* ------------------------------------------------------- media events */

    const onLoadedMetadata = () => {
      const media = mediaRef.current
      if (!media) return
      setDuration(Number.isFinite(media.duration) ? media.duration : 0)
      setBuffered(readBuffered(media))
      setStatus((current) => (current === "idle" || current === "loading" ? "ready" : current))
    }

    const onTimeUpdate = () => {
      const media = mediaRef.current
      if (!media) return
      setCurrentTime(media.currentTime)
    }

    const onProgress = () => {
      const media = mediaRef.current
      if (!media) return
      setBuffered(readBuffered(media))
    }

    const onPlay = () => {
      setHasStarted(true)
      setStatus("playing")
    }

    const onPlaying = () => setStatus("playing")
    const onPause = () => {
      const media = mediaRef.current
      setStatus(media?.ended ? "ended" : "paused")
    }
    const onWaiting = () => {
      const media = mediaRef.current
      if (!media || media.paused) return
      setStatus("buffering")
    }
    const onCanPlay = () => {
      const media = mediaRef.current
      if (!media) return
      setStatus(media.ended ? "ended" : media.paused ? "paused" : "playing")
    }
    const onEnded = () => {
      setStatus("ended")
      setCurrentTime(duration)
    }
    const onNativeError = () => {
      const next = mediaRef.current?.error ?? null
      setError(next)
      setStatus("error")
      onMediaError?.(next)
    }
    const onVolumeChanged = () => {
      const media = mediaRef.current
      if (!media) return
      if (media.volume > 0) lastAudibleVolumeRef.current = media.volume
      setVolumeState(media.volume)
      setMutedState(media.muted)
    }
    const onRateChanged = () => {
      const media = mediaRef.current
      if (media) setRateState(media.playbackRate)
    }

    /* --------------------------------------------------------- keyboard */

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return

      const target = event.target as HTMLElement | null
      const inFormControl = target?.closest(
        'input, textarea, select, [contenteditable="true"], [role="slider"]'
      )
      if (inFormControl) return

      const action = mediaShortcutForKey(event.key, {
        altKey: event.altKey,
        ctrlKey: event.ctrlKey,
        metaKey: event.metaKey,
      })
      if (!action) return

      // Never hijack Space/Enter on a focused button or link.
      if ((event.key === " " || event.key === "Enter") && target?.closest("button, a")) {
        return
      }

      event.preventDefault()
      runShortcut(action, {
        toggle,
        seekBy,
        setVolume,
        volume,
        toggleMute,
        toggleFullscreen,
        togglePip,
        toggleCaptions,
        shiftKey: event.shiftKey,
      })
    }

    const controlsHidden = idle && status === "playing"

    const value: MediaPlayerContextValue = {
      buffered,
      captions,
      captionsAvailable,
      captionsEnabled,
      containerRef,
      controlsHidden,
      currentTime,
      duration,
      error,
      fullscreen,
      hasStarted,
      idle,
      kind,
      mediaProps,
      mediaRef,
      muted,
      pause,
      pipActive,
      pipSupported,
      play,
      poke,
      poster,
      rate,
      rates,
      reload,
      seek,
      seekBy,
      setRate,
      setVolume,
      src,
      status,
      toggle,
      toggleCaptions,
      toggleFullscreen,
      toggleMute,
      togglePip,
      tone,
      volume,
    }

    return (
      <MediaPlayerContext.Provider value={value}>
        <div
          ref={(node) => {
            containerRef.current = node
            if (typeof forwardedRef === "function") forwardedRef(node)
            else if (forwardedRef) forwardedRef.current = node
          }}
          role="region"
          aria-label={kind === "video" ? "Video player" : "Audio player"}
          aria-keyshortcuts="Space K J L ArrowLeft ArrowRight ArrowUp ArrowDown M F P C"
          tabIndex={0}
          data-slot="media-player"
          data-kind={kind}
          data-status={status}
          data-tone={tone}
          data-idle={controlsHidden || undefined}
          data-fullscreen={fullscreen || undefined}
          data-expanded={expanded || undefined}
          className={cn(
            "group/media relative isolate overflow-hidden outline-none select-none",
            "@container/player",
            "focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
            controlsHidden && "cursor-none",
            expanded && "fixed! inset-0! z-[100] h-dvh! w-screen! aspect-auto! rounded-none! bg-black!",
            className
          )}
          onKeyDown={handleKeyDown}
          onPointerDown={(event) => {
            onPointerDown?.(event)
            poke()
          }}
          onPointerMove={(event) => {
            onPointerMove?.(event)
            poke()
          }}
          {...props}
        >
          <MediaElementEvents
            onCanPlay={onCanPlay}
            onEnded={onEnded}
            onLoadedMetadata={onLoadedMetadata}
            onNativeError={onNativeError}
            onPause={onPause}
            onPlay={onPlay}
            onPlaying={onPlaying}
            onProgress={onProgress}
            onRateChanged={onRateChanged}
            onTimeUpdate={onTimeUpdate}
            onVolumeChanged={onVolumeChanged}
            onWaiting={onWaiting}
            mediaRef={mediaRef}
          >
            <OverlayContainer.Provider value={fullscreen ? containerRef.current ?? undefined : pipWindow.current?.document.body}>
              {children}
            </OverlayContainer.Provider>
          </MediaElementEvents>
        </div>
      </MediaPlayerContext.Provider>
    )
  }
)

MediaPlayer.displayName = "MediaPlayer"

/* -------------------------------------------------------------------------- */
/*  Event bridge                                                              */
/* -------------------------------------------------------------------------- */

interface MediaElementEventsProps {
  children: React.ReactNode
  mediaRef: React.RefObject<HTMLMediaElement | null>
  onLoadedMetadata: () => void
  onTimeUpdate: () => void
  onProgress: () => void
  onPlay: () => void
  onPlaying: () => void
  onPause: () => void
  onWaiting: () => void
  onCanPlay: () => void
  onEnded: () => void
  onNativeError: () => void
  onVolumeChanged: () => void
  onRateChanged: () => void
}

/**
 * Binds the provider's handlers to the element rendered by `MediaSurface`.
 * Listeners are attached once per media element and dispatch through a latest
 * ref, so frequent state renders never detach them. On attach we also read the
 * element's current readyState: a cached local file can finish loading before
 * the effect runs, which would otherwise leave the player stuck on "loading".
 */
function MediaElementEvents({ children, mediaRef, ...handlers }: MediaElementEventsProps) {
  const latest = React.useRef(handlers)
  latest.current = handlers

  React.useEffect(() => {
    const media = mediaRef.current
    if (!media) return

    const bound: Array<[string, EventListener]> = []
    const bind = (
      type: string,
      handler: Exclude<keyof MediaElementEventsProps, "children" | "mediaRef">
    ) => {
      const listener = () => latest.current[handler]()
      bound.push([type, listener])
      media.addEventListener(type, listener)
    }

    bind("loadedmetadata", "onLoadedMetadata")
    bind("durationchange", "onLoadedMetadata")
    bind("timeupdate", "onTimeUpdate")
    bind("progress", "onProgress")
    bind("play", "onPlay")
    bind("playing", "onPlaying")
    bind("pause", "onPause")
    bind("waiting", "onWaiting")
    bind("canplay", "onCanPlay")
    bind("ended", "onEnded")
    bind("error", "onNativeError")
    bind("volumechange", "onVolumeChanged")
    bind("ratechange", "onRateChanged")

    if (media.readyState >= HTMLMediaElement.HAVE_METADATA) latest.current.onLoadedMetadata()
    if (media.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) latest.current.onCanPlay()

    return () => {
      for (const [type, listener] of bound) media.removeEventListener(type, listener)
    }
  }, [mediaRef])

  return <>{children}</>
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

function readBuffered(media: HTMLMediaElement): Array<[number, number]> {
  return readTimeRanges(media.buffered)
}

interface ShortcutContext {
  toggle: () => void
  seekBy: (delta: number) => void
  setVolume: (volume: number) => void
  volume: number
  toggleMute: () => void
  toggleFullscreen: () => void
  togglePip: () => void
  toggleCaptions: () => void
  shiftKey: boolean
}

function runShortcut(action: MediaShortcutAction, context: ShortcutContext) {
  const step = seekStepFor(action, context.shiftKey)
  switch (action) {
    case "toggle-play":
      context.toggle()
      break
    case "seek-back":
    case "seek-back-large":
      context.seekBy(-step)
      break
    case "seek-forward":
    case "seek-forward-large":
      context.seekBy(step)
      break
    case "volume-up":
      context.setVolume(context.volume + 0.05)
      break
    case "volume-down":
      context.setVolume(context.volume - 0.05)
      break
    case "mute":
      context.toggleMute()
      break
    case "fullscreen":
      void context.toggleFullscreen()
      break
    case "pip":
      void context.togglePip()
      break
    case "captions":
      context.toggleCaptions()
      break
  }
}

/** Chrome text/icon classes shared by the media primitives. */
export function mediaChromeClass(tone: MediaTone, extra?: string) {
  return cn(
    tone === "media"
      ? "text-on-solid hover:bg-on-solid-fill-hover hover:text-on-solid aria-expanded:bg-on-solid-fill-hover aria-expanded:text-on-solid"
      : "text-fg-2 hover:bg-control-hover hover:text-fg-1 aria-expanded:bg-control-hover aria-expanded:text-fg-1",
    extra
  )
}

export { MediaPlayer }
