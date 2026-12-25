"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "#/components/ui/button.tsx"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  XIcon,
} from "#/components/icons/icon"
import { clampIndex, clampZoom, stepIndex, swipeDirection } from "./media-logic"

/*
 * Rebuilt from the behaviour of kobra.systems/components/lightbox (paid,
 * all rights reserved; no code copied). Full-screen viewer with previous/next,
 * keyboard arrows/Esc, zoom and pan, captions, counter, thumbnails, swipe,
 * focus trap and focus return (Base UI Dialog), and reduced-motion transitions.
 */

export interface LightboxImage {
  src: string
  alt: string
  width?: number
  height?: number
  caption?: React.ReactNode
  credit?: React.ReactNode
  /** Optional smaller image for the thumbnail strip. */
  thumbnail?: string
  id?: string
}

export interface LightboxLabels {
  close: string
  previous: string
  next: string
  zoomIn: string
  zoomOut: string
  resetZoom: string
  viewer: string
  thumbnails: string
}

const DEFAULT_LABELS: LightboxLabels = {
  close: "Close viewer",
  previous: "Previous photo",
  next: "Next photo",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  resetZoom: "Reset zoom",
  viewer: "Photo viewer",
  thumbnails: "Photos in this set",
}

interface LightboxContextValue {
  images: readonly LightboxImage[]
  index: number
  setIndex: (index: number) => void
  loop: boolean
  showCaptions: boolean
  showThumbnails: boolean
  labels: LightboxLabels
}

const LightboxContext = React.createContext<LightboxContextValue | null>(null)

function useLightboxContext(component: string) {
  const context = React.useContext(LightboxContext)
  if (!context) {
    throw new Error(`${component} must be used within a <Lightbox />`)
  }
  return context
}

function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value: T | undefined
  defaultValue: T
  onChange?: (value: T) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : uncontrolled
  const setValue = React.useCallback(
    (next: T) => {
      if (!controlled) setUncontrolled(next)
      onChange?.(next)
    },
    [controlled, onChange]
  )
  return [current, setValue] as const
}

interface LightboxProps {
  images: readonly LightboxImage[]
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  loop?: boolean
  showCaptions?: boolean
  showThumbnails?: boolean
  labels?: Partial<LightboxLabels>
  className?: string
  children?: React.ReactNode
}

function Lightbox({
  images,
  index,
  defaultIndex = 0,
  onIndexChange,
  open,
  defaultOpen,
  onOpenChange,
  loop = true,
  showCaptions = true,
  showThumbnails = true,
  labels,
  className,
  children,
}: LightboxProps) {
  const [rawIndex, setIndex] = useControllableState<number>({
    value: index,
    defaultValue: defaultIndex,
    onChange: onIndexChange,
  })
  const current = clampIndex(rawIndex, images.length)

  React.useEffect(() => {
    if (images.length > 0 && rawIndex !== current) setIndex(current)
  }, [current, images.length, rawIndex, setIndex])

  const mergedLabels = React.useMemo(
    () => ({ ...DEFAULT_LABELS, ...labels }),
    [labels]
  )

  const context = React.useMemo<LightboxContextValue>(
    () => ({
      images,
      index: current,
      setIndex: (next) => setIndex(clampIndex(next, images.length)),
      loop,
      showCaptions,
      showThumbnails,
      labels: mergedLabels,
    }),
    [images, current, setIndex, loop, showCaptions, showThumbnails, mergedLabels]
  )

  return (
    <DialogPrimitive.Root
      data-slot="lightbox-root"
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <LightboxContext.Provider value={context}>
        {children}
        <LightboxViewer className={className} />
      </LightboxContext.Provider>
    </DialogPrimitive.Root>
  )
}

function LightboxTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="lightbox-trigger" {...props} />
}

function LightboxViewer({ className }: { className?: string }) {
  const {
    images,
    index,
    setIndex,
    loop,
    showCaptions,
    showThumbnails,
    labels,
  } = useLightboxContext("Lightbox")
  const current = images[index]

  const popupRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const stripRef = React.useRef<HTMLDivElement>(null)
  const thumbRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const dragState = React.useRef<{
    pointerId: number
    x: number
    y: number
    panX: number
    panY: number
  } | null>(null)

  const [zoom, setZoom] = React.useState(1)
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  const [dragOffset, setDragOffset] = React.useState({ x: 0, y: 0 })
  const [dragging, setDragging] = React.useState(false)

  const zoomed = zoom > 1
  const atStart = index === 0
  const atEnd = index === images.length - 1
  const canPrevious = images.length > 1 && (loop || !atStart)
  const canNext = images.length > 1 && (loop || !atEnd)

  const applyZoom = React.useCallback((next: number) => {
    const value = clampZoom(next)
    setZoom(value)
    if (value === 1) setPan({ x: 0, y: 0 })
  }, [])

  const previous = React.useCallback(() => {
    if (!canPrevious) return
    setIndex(stepIndex(index, images.length, -1, loop))
  }, [canPrevious, images.length, index, loop, setIndex])

  const next = React.useCallback(() => {
    if (!canNext) return
    setIndex(stepIndex(index, images.length, 1, loop))
  }, [canNext, images.length, index, loop, setIndex])

  React.useEffect(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setDragOffset({ x: 0, y: 0 })
    setDragging(false)
    dragState.current = null
  }, [index])

  React.useEffect(() => {
    const strip = stripRef.current
    const thumb = thumbRefs.current[index]
    if (!strip || !thumb) return
    const left = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2
    strip.scrollTo({ left: Math.max(0, left), behavior: "auto" })
  }, [index])

  if (!current) return null

  const counter = `${index + 1} / ${images.length}`
  const imageTransform = `translate3d(${pan.x + dragOffset.x}px, ${
    pan.y + dragOffset.y
  }px, 0) scale(${zoom})`

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    const target = event.target as HTMLElement
    if (target.closest("button, a, input, [data-slot='lightbox-chrome']")) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragState.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      panX: pan.x,
      panY: pan.y,
    }
    setDragging(true)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragState.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (zoomed) {
      setPan({ x: drag.panX + dx, y: drag.panY + dy })
    } else {
      setDragOffset({ x: dx * 0.35, y: dy * 0.25 })
    }
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragState.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    dragState.current = null
    setDragging(false)
    setDragOffset({ x: 0, y: 0 })
    if (zoomed) return
    const direction = swipeDirection(dx, dy)
    if (direction === 1) next()
    if (direction === -1) previous()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
      return
    }
    const target = event.target as HTMLElement
    if (
      target.closest("input, textarea, select, [contenteditable='true']")
    ) {
      return
    }
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault()
        previous()
        break
      case "ArrowRight":
        event.preventDefault()
        next()
        break
      case "Home":
        event.preventDefault()
        setIndex(0)
        break
      case "End":
        event.preventDefault()
        setIndex(images.length - 1)
        break
      case "+":
      case "=":
        event.preventDefault()
        applyZoom(zoom * 1.6)
        break
      case "-":
      case "_":
        event.preventDefault()
        applyZoom(zoom / 1.6)
        break
      case "0":
        event.preventDefault()
        applyZoom(1)
        break
      default:
        break
    }
  }

  const thumbnailStrip =
    showThumbnails && images.length > 1 ? (
      <div
        ref={stripRef}
        data-slot="lightbox-thumbnails"
        role="group"
        aria-label={labels.thumbnails}
        className="flex max-w-full items-center gap-1 overflow-x-auto p-0.5"
      >
        {images.map((image, imageIndex) => (
          <button
            key={image.id ?? image.src}
            ref={(node) => {
              thumbRefs.current[imageIndex] = node
            }}
            type="button"
            aria-label={`${image.alt}, ${imageIndex + 1} of ${images.length}`}
            aria-current={imageIndex === index ? "true" : undefined}
            onClick={() => setIndex(imageIndex)}
            className={cn(
              "relative size-9 shrink-0 overflow-hidden rounded-sm border-[0.5px] bg-sunken outline-none transition-opacity duration-hover-out hover:opacity-100",
              imageIndex === index
                ? "border-ring opacity-100"
                : "border-line-chip opacity-55"
            )}
          >
            <img
              src={image.thumbnail ?? image.src}
              alt=""
              draggable={false}
              className="size-full object-cover"
            />
          </button>
        ))}
      </div>
    ) : null

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="lightbox-backdrop"
        className="fixed inset-0 z-[100000] bg-overlay transition-opacity duration-dialog-backdrop-out ease-spring-backdrop data-starting-style:opacity-0 data-ending-style:opacity-0"
      />
      <DialogPrimitive.Popup
        ref={popupRef}
        data-slot="lightbox-content"
        data-zoomed={zoomed ? "" : undefined}
        aria-label={current.alt}
        initialFocus={popupRef}
        onKeyDown={handleKeyDown}
        className={cn(
          "fixed inset-0 z-[100001] flex touch-none flex-col overflow-hidden bg-window text-fg-1 outline-none select-none",
          "transition-opacity duration-regular ease-out-expo data-starting-style:opacity-0 data-ending-style:opacity-0",
          className
        )}
      >
        <span className="sr-only" role="heading" aria-level={1}>
          {labels.viewer}
        </span>

        <div
          data-slot="lightbox-chrome"
          className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 sm:p-4"
        >
          <span
            aria-hidden="true"
            className="rounded-chip border-[0.5px] border-line-floating bg-floating px-2.5 py-1 text-xs font-medium text-fg-2 tabular-nums shadow-menu"
          >
            {counter}
          </span>
          <div className="pointer-events-auto flex items-center gap-0.5 rounded-lg border-[0.5px] border-line-floating bg-floating p-1 shadow-menu">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={labels.zoomOut}
              disabled={!zoomed}
              onClick={() => applyZoom(zoom / 1.6)}
            >
              <MinusIcon />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={labels.zoomIn}
              disabled={zoom >= 4}
              onClick={() => applyZoom(zoom * 1.6)}
            >
              <PlusIcon />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={labels.resetZoom}
              disabled={!zoomed}
              onClick={() => applyZoom(1)}
            >
              <RotateCcwIcon />
            </Button>
            <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-line-floating" />
            <DialogPrimitive.Close
              data-slot="lightbox-close"
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={labels.close}
                  data-slot="lightbox-close"
                />
              }
            >
              <XIcon />
            </DialogPrimitive.Close>
          </div>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="icon-lg"
          aria-label={labels.previous}
          data-slot="lightbox-previous"
          disabled={!canPrevious}
          onClick={previous}
          className="absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 shadow-menu sm:inline-flex"
        >
          <ChevronLeftIcon />
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="icon-lg"
          aria-label={labels.next}
          data-slot="lightbox-next"
          disabled={!canNext}
          onClick={next}
          className="absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 shadow-menu sm:inline-flex"
        >
          <ChevronRightIcon />
        </Button>

        <div
          ref={stageRef}
          data-slot="lightbox-stage"
          data-zoomed={zoomed ? "" : undefined}
          data-dragging={dragging ? "" : undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={(event) => {
            const target = event.target as HTMLElement
            if (target.closest("button, a")) return
            applyZoom(zoomed ? 1 : 2.5)
          }}
          className={cn(
            "relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 pt-14 pb-2 sm:px-20",
            zoomed ? "cursor-grab" : "cursor-zoom-in",
            dragging && "cursor-grabbing"
          )}
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <div
              key={current.src}
              className="animate-pop-in motion-reduce:animate-none flex h-full w-full items-center justify-center"
            >
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                draggable={false}
                className={cn(
                  "relative h-auto max-h-full w-auto max-w-full rounded-md object-contain shadow-modal select-none",
                  !dragging && "transition-transform duration-regular ease-out-expo"
                )}
                style={{ transform: imageTransform, transformOrigin: "center" }}
              />
            </div>
          </div>
        </div>

        <div
          data-slot="lightbox-footer"
          className="relative z-10 flex shrink-0 flex-col items-center gap-2 px-3 pt-1 pb-3 sm:px-4"
        >
          {showCaptions && (current.caption || current.credit) ? (
            <div className="flex max-w-2xl flex-col items-center gap-0.5 text-center">
              {current.caption ? (
                <p className="text-sm text-fg-1">{current.caption}</p>
              ) : null}
              {current.credit ? (
                <p className="text-2xs text-fg-3">{current.credit}</p>
              ) : null}
            </div>
          ) : null}
          {thumbnailStrip}
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {current.alt}, {index + 1} of {images.length}
        </p>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}

export { Lightbox, LightboxTrigger }
export type { LightboxImage as ImageLightboxImage }
