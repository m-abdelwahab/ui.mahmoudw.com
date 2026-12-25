/**
 * Scrub timeline with buffered ranges, timestamps and video frame previews.
 *
 * Behaviour adapted from Limeplay's Timeline Control
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors): track + progress + buffered segments + hover ghost thumb.
 * Built on Base UI Slider (already in this repo) and styled with our radius
 * role tokens — nothing is fully round.
 */
import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import { useMediaPlayer } from "./media-player"
import { bufferedSegments, clampTooltipLeft, formatTimestamp } from "./time"

export interface TimelineProps {
  className?: string
  /** Show the time and, for video, the frame under the pointer. */
  showPreview?: boolean
  /** Accessible name of the slider thumb. */
  label?: string
}

// Decode only while the pointer is on the timeline. Keep one seek in flight
// and skip intermediate positions when the pointer outruns the decoder.
function PreviewFrame({ src, seconds }: { src: string; seconds: number }) {
  const ref = React.useRef<HTMLVideoElement>(null)
  const [ready, setReady] = React.useState(false)
  const seek = React.useCallback(() => {
    const video = ref.current
    if (!video || video.seeking || !Number.isFinite(video.duration)) return
    const target = Math.min(seconds, Math.max(0, video.duration - 0.001))
    if (Math.abs(video.currentTime - target) > 0.01) video.currentTime = target
  }, [seconds])

  React.useEffect(seek, [seek])

  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      disablePictureInPicture
      preload="auto"
      onLoadedMetadata={seek}
      onLoadedData={() => setReady(true)}
      onSeeked={seek}
      onError={() => setReady(false)}
      className={cn("block aspect-video w-full bg-black object-cover", !ready && "hidden")}
    />
  )
}

const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  function Timeline(
    { className, showPreview = true, label = "Seek" },
    forwardedRef
  ) {
    const { buffered, containerRef, controlsHidden, currentTime, duration, kind, seek, src, status, tone } = useMediaPlayer()
    const [hover, setHover] = React.useState<{ x: number; width: number; frameWidth: number } | null>(null)
    const [tooltipWidth, setTooltipWidth] = React.useState(56)
    const tooltipRef = React.useRef<HTMLDivElement | null>(null)
    const trackRef = React.useRef<HTMLDivElement | null>(null)

    const percent = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0
    const segments = bufferedSegments(buffered, duration)
    const disabled = status === "idle" || status === "loading" || status === "error" || duration <= 0
    const mediaTone = tone === "media"

    const updateHover = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!showPreview || disabled) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width <= 0) return
      const x = Math.min(rect.width, Math.max(0, event.clientX - rect.left))
      const player = containerRef.current
      const available = kind === "video" && player
        ? rect.top - player.getBoundingClientRect().top - 38
        : 0
      const frameWidth = Math.floor(Math.min(192, rect.width - 8, available * 16 / 9))
      setHover({ x, width: rect.width, frameWidth: frameWidth >= 72 ? frameWidth : 0 })
    }

    React.useLayoutEffect(() => {
      const node = tooltipRef.current
      if (!node) return
      const width = node.offsetWidth
      if (width > 0 && width !== tooltipWidth) setTooltipWidth(width)
    }, [hover, tooltipWidth])

    const previewSeconds =
      hover === null || hover.width <= 0 ? 0 : (hover.x / hover.width) * duration
    const previewLeft =
      hover === null
        ? 0
        : clampTooltipLeft(hover.x, hover.width, tooltipWidth)

    return (
      <div
        ref={forwardedRef}
        data-slot="timeline"
        data-tone={tone}
        className={cn("group/timeline relative w-full", className)}
        onPointerDown={updateHover}
        onPointerMove={updateHover}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse") setHover(null)
        }}
        onPointerLeave={() => setHover(null)}
        onPointerCancel={() => setHover(null)}
      >
        <SliderPrimitive.Root
          aria-label={label}
          className="block w-full"
          disabled={disabled}
          max={100}
          min={0}
          step={0.1}
          thumbAlignment="edge"
          value={[percent]}
          onValueChange={(value) => {
            const next = Array.isArray(value) ? value[0] : value
            seek((next / 100) * duration)
          }}
        >
          <SliderPrimitive.Control className={cn("relative flex w-full touch-none items-center select-none", kind === "video" && "h-6")}>
            <SliderPrimitive.Track
              ref={trackRef}
              data-slot="timeline-track"
              className={cn(
                "relative h-1 w-full grow overflow-hidden rounded-slider-track",
                mediaTone ? "bg-on-solid/25" : "bg-control"
              )}
            >
              {segments.map((segment, index) => (
                <span
                  key={`${index}-${segment.start}`}
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0",
                    mediaTone ? "bg-on-solid/45" : "bg-line-chip"
                  )}
                  style={{ left: `${segment.start}%`, width: `${segment.width}%` }}
                />
              ))}
              <SliderPrimitive.Indicator
                data-slot="timeline-progress"
                className={cn(
                  "absolute inset-y-0 rounded-slider-track",
                  mediaTone ? "bg-on-solid" : "bg-fg-2"
                )}
              />
            </SliderPrimitive.Track>
            <SliderPrimitive.Thumb
              aria-label={label}
              aria-valuetext={formatTimestamp(currentTime, duration)}
              data-slot="timeline-thumb"
              className={cn(
                "relative block size-3 shrink-0 rounded-slider-thumb border-[0.5px] opacity-0 shadow-button transition-opacity duration-quick outline-none select-none",
                "group-hover/timeline:opacity-100 group-focus-within/timeline:opacity-100 data-[dragging]:opacity-100",
                "focus-visible:opacity-100 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1",
                mediaTone
                  ? "border-on-solid/30 bg-on-solid"
                  : "border-(--thumb-ring) bg-(--slider-thumb)"
              )}
            />
          </SliderPrimitive.Control>
        </SliderPrimitive.Root>

        {showPreview && hover !== null && !disabled && !controlsHidden ? (
          <div
            ref={tooltipRef}
            aria-hidden="true"
            data-slot="timeline-preview"
            className={cn(
              "pointer-events-none absolute bottom-full z-10 min-w-14 border-[0.5px] text-center font-medium tabular-nums whitespace-nowrap shadow-menu",
              hover.frameWidth
                ? "overflow-hidden rounded-lg border-on-solid/20 bg-(--media-scrim-strong) text-xs text-on-solid"
                : "mb-2 rounded-md px-1.5 py-0.5 text-2xs",
              !hover.frameWidth && (mediaTone
                ? "border-on-solid/15 bg-(--media-scrim) text-on-solid"
                : "border-line-floating bg-floating text-fg-1")
            )}
            style={{ left: previewLeft, width: hover.frameWidth || undefined }}
          >
            {hover.frameWidth > 0 && <PreviewFrame key={src} src={src} seconds={previewSeconds} />}
            <span className={hover.frameWidth ? "block py-1" : undefined}>
              {formatTimestamp(previewSeconds, duration)}
            </span>
          </div>
        ) : null}
      </div>
    )
  }
)

Timeline.displayName = "Timeline"

export { Timeline }
