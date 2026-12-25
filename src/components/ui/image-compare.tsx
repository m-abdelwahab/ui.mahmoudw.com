"use client"

/**
 * Before/after image reveal slider.
 *
 * Behaviour adapted from Arc UI's Image compare
 * (https://uiarc.dev/components/image-compare).
 * Copyright (c) 2026 Elia Kuratli — MIT licence.
 * Rebuilt with the system's tokens, control grammar and motion roles.
 */

import * as React from "react"
import { cn } from "cn"

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  GripVerticalIcon,
} from "#/components/icons/icon"

export type ImageCompareOrientation = "horizontal" | "vertical"

export interface ImageCompareProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Original image, shown left (horizontal) or top (vertical). */
  before: React.ReactNode
  /** Result image, shown right (horizontal) or bottom (vertical). */
  after: React.ReactNode
  /** Controlled divider position in percent from the left or top. */
  position?: number
  /** Initial position when uncontrolled. */
  defaultPosition?: number
  /** Called whenever the divider settles on a new position. */
  onPositionChange?: (position: number) => void
  /** Horizontal reveals left→right; vertical reveals top→bottom. */
  orientation?: ImageCompareOrientation
  /** Captions over each side, or false to hide them. */
  labels?: [string, string] | false
  /** Accessible name of the divider. */
  label?: string
  /** Frame proportions, as a CSS aspect-ratio value. */
  aspectRatio?: string
  ref?: React.Ref<HTMLDivElement>
}

const DEFAULT_LABELS: [string, string] = ["Before", "After"]

function clampPosition(value: number) {
  if (Number.isNaN(value)) return 50
  return Math.min(100, Math.max(0, value))
}

function ImageCompare({
  before,
  after,
  position,
  defaultPosition = 50,
  onPositionChange,
  orientation = "horizontal",
  labels = DEFAULT_LABELS,
  label = "Before and after",
  aspectRatio = "3 / 2",
  className,
  style,
  ref,
  ...props
}: ImageCompareProps) {
  const frameRef = React.useRef<HTMLDivElement>(null)
  const handleRef = React.useRef<HTMLButtonElement>(null)
  const [uncontrolled, setUncontrolled] = React.useState(() =>
    clampPosition(defaultPosition)
  )
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef(false)

  const current = clampPosition(position ?? uncontrolled)
  const horizontal = orientation === "horizontal"
  const beforeLabel = labels ? labels[0] : ""
  const afterLabel = labels ? labels[1] : ""

  function commit(next: number) {
    const value = clampPosition(next)
    if (position === undefined) setUncontrolled(value)
    onPositionChange?.(value)
  }

  function fromPointer(event: React.PointerEvent<HTMLDivElement>) {
    const frame = frameRef.current
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const ratio = horizontal
      ? (event.clientX - rect.left) / rect.width
      : (event.clientY - rect.top) / rect.height
    commit(ratio * 100)
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    event.preventDefault()
    drag.current = true
    setDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
    handleRef.current?.focus({ preventScroll: true })
    fromPointer(event)
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    fromPointer(event)
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    drag.current = false
    setDragging(false)
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    // A final settle call keeps controlled parents in sync with the release
    // point even if the last move event was throttled by the browser.
    fromPointer(event)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? 10 : 1
    let next: number | null = null
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowUp":
        next = current - step
        break
      case "ArrowRight":
      case "ArrowDown":
        next = current + step
        break
      case "PageUp":
        next = current - 10
        break
      case "PageDown":
        next = current + 10
        break
      case "Home":
        next = 0
        break
      case "End":
        next = 100
        break
    }
    if (next === null) return
    event.preventDefault()
    event.stopPropagation()
    commit(next)
  }

  const rounded = Math.round(current)
  const beforeStyle: React.CSSProperties = horizontal
    ? { clipPath: `inset(0 ${100 - current}% 0 0)` }
    : { clipPath: `inset(0 0 ${100 - current}% 0)` }

  return (
    <div
      ref={(node) => {
        frameRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
      data-slot="image-compare"
      data-orientation={orientation}
      data-dragging={dragging || undefined}
      className={cn(
        "relative w-full touch-pan-y overflow-hidden rounded-lg border-[0.5px] border-line-chip bg-raised select-none",
        !horizontal && "touch-pan-x",
        className
      )}
      style={{ aspectRatio, ...style }}
      {...props}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div
        data-slot="image-compare-after"
        className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>svg]:size-full"
      >
        {after}
      </div>
      <div
        data-slot="image-compare-before"
        className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>svg]:size-full"
        style={beforeStyle}
      >
        {before}
      </div>

      <div
        data-slot="image-compare-divider"
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-10 bg-fg-3/70 transition-[left,top] duration-quick ease-out-expo",
          dragging && "transition-none",
          horizontal
            ? "inset-y-0 w-px -translate-x-1/2"
            : "inset-x-0 h-px -translate-y-1/2"
        )}
        style={horizontal ? { left: `${current}%` } : { top: `${current}%` }}
      />

      <button
        ref={handleRef}
        type="button"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-orientation={orientation}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rounded}
        aria-valuetext={labels ? `${rounded}% ${afterLabel.toLowerCase()}` : `${rounded}%`}
        data-slot="image-compare-handle"
        onKeyDown={onKeyDown}
        onDoubleClick={(event) => {
          event.preventDefault()
          commit(50)
        }}
        className={cn(
          "absolute z-20 flex size-control -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center gap-px rounded-action-28 border-[0.5px] border-line-floating bg-floating text-fg-2 shadow-menu outline-none transition-[left,top,scale] duration-quick ease-out-expo hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 active:duration-instant",
          horizontal ? "cursor-ew-resize" : "cursor-ns-resize flex-col",
          dragging && "scale-105 transition-none"
        )}
        style={
          horizontal
            ? { left: `${current}%`, top: "50%" }
            : { top: `${current}%`, left: "50%" }
        }
      >
        {labels ? (
          <>
            {horizontal ? (
              <>
                <ChevronLeftIcon className="size-3" />
                <ChevronRightIcon className="size-3" />
              </>
            ) : (
              <>
                <ChevronUpIcon className="size-3" />
                <ChevronDownIcon className="size-3" />
              </>
            )}
          </>
        ) : (
          <GripVerticalIcon
            className={cn("size-3.5", !horizontal && "rotate-90")}
          />
        )}
        <span className="sr-only">
          Drag or use the arrow keys. Press Home or End for either side.
        </span>
      </button>

      {labels ? (
        <>
          <span
            data-slot="image-compare-label"
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 z-10 inline-flex h-6 items-center rounded-chip border-[0.5px] border-line-floating bg-floating/90 px-2 text-2xs font-medium text-fg-2 shadow-button transition-opacity duration-quick"
            style={{ opacity: current < 14 ? 0 : 1 }}
          >
            {beforeLabel}
          </span>
          <span
            data-slot="image-compare-label"
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute z-10 inline-flex h-6 items-center rounded-chip border-[0.5px] border-line-floating bg-floating/90 px-2 text-2xs font-medium text-fg-2 shadow-button transition-opacity duration-quick",
              horizontal ? "right-2 bottom-2" : "bottom-2 left-2"
            )}
            style={{ opacity: current > 86 ? 0 : 1 }}
          >
            {afterLabel}
          </span>
        </>
      ) : null}
    </div>
  )
}

export { ImageCompare, clampPosition }
