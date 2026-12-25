"use client"

import * as React from "react"
import { cn } from "cn"

/**
 * `Joystick` — the touch thumbstick.
 *
 * A base pad plus a knob, captured on `pointerdown` so the drag keeps working
 * outside the pad. It reports a normalized vector (`onChange(x, y)`, x right /
 * y up, magnitude ≤ 1, dead zone already applied) while dragging and fires
 * `onEnd` when the thumb lifts. In `floating` mode the base appears wherever
 * the pointer goes down (the office's left-half movement pad); otherwise the
 * base and knob are always visible, centred in the surface, so the control
 * reads as a control before it is touched. The knob springs back to centre
 * with system motion (`duration-quick` + `ease-out-expo`, collapsed to 0ms
 * under reduced motion).
 *
 * `data-state` is always one of `idle` / `dragging` / `disabled`. It is
 * `aria-hidden`: an analog pointer control with no discrete keyboard
 * equivalent, so it stays out of the tab order and the accessibility tree —
 * the navigation it drives is already reachable another way (keyboard WASD
 * and pointer-lock on desktop, and the tap alternative on touch). Only the
 * pointers named in `pointerTypes` are captured (default touch + pen); a
 * mouse passes through so pointer-lock keeps working. The demo adds `mouse`
 * so the thumbstick is draggable on desktop.
 *
 * The pad and knob are rounded squares (`rounded-2xl`), not circles — a thumb
 * moves through 360° but nothing in the system is fully round except radio.
 */

export interface JoystickProps {
  /** Max knob travel from the base centre, CSS px. */
  radius?: number
  /** Fraction of full deflection (0..1) ignored before output begins. */
  deadZone?: number
  /** Normalized vector (x right, y up), dead zone applied. Continuous while dragging. */
  onChange?: (x: number, y: number) => void
  /** Fired when the thumb lifts or the pointer is cancelled. */
  onEnd?: () => void
  /** Base appears at the pointer-down point instead of the surface centre. */
  floating?: boolean
  /** Disables the control; the surface passes pointer events through. */
  disabled?: boolean
  /** Pointer types the joystick captures. Defaults to touch + pen. */
  pointerTypes?: string[]
  className?: string
}

const DEFAULT_RADIUS = 110
const DEFAULT_DEAD_ZONE = 0.15
const DEFAULT_POINTER_TYPES = ["touch", "pen"]

interface Drag {
  id: number
  originX: number
  originY: number
  left: number
  top: number
}

export function Joystick({
  radius = DEFAULT_RADIUS,
  deadZone = DEFAULT_DEAD_ZONE,
  onChange,
  onEnd,
  floating = false,
  disabled = false,
  pointerTypes = DEFAULT_POINTER_TYPES,
  className,
}: JoystickProps) {
  const surfaceRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef<Drag | null>(null)
  const [hasSession, setHasSession] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const [origin, setOrigin] = React.useState({ x: 0, y: 0 })
  const [knob, setKnob] = React.useState({ x: 0, y: 0 })

  const knobSize = Math.round(radius / 2)

  // A non-floating base is always visible, centred in the surface; keep the
  // origin at the centre and follow resizes.
  React.useLayoutEffect(() => {
    if (floating) return
    const surface = surfaceRef.current
    if (!surface) return
    const centre = () => {
      const rect = surface.getBoundingClientRect()
      setOrigin({ x: rect.width / 2, y: rect.height / 2 })
    }
    centre()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(centre)
    observer.observe(surface)
    return () => observer.disconnect()
  }, [floating])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    if (!pointerTypes.includes(event.pointerType)) return
    if (dragRef.current) return
    const surface = surfaceRef.current
    if (!surface) return
    event.preventDefault()
    try {
      surface.setPointerCapture(event.pointerId)
    } catch {
      // Synthetic / already-gone pointer; moves still arrive over the surface.
    }
    const rect = surface.getBoundingClientRect()
    const px = event.clientX - rect.left
    const py = event.clientY - rect.top
    const ox = floating ? px : rect.width / 2
    const oy = floating ? py : rect.height / 2
    dragRef.current = { id: event.pointerId, originX: ox, originY: oy, left: rect.left, top: rect.top }
    setOrigin({ x: ox, y: oy })
    setKnob({ x: 0, y: 0 })
    setHasSession(true)
    setDragging(true)
    onChange?.(0, 0)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || event.pointerId !== drag.id) return
    event.preventDefault()
    let dx = event.clientX - drag.left - drag.originX
    let dy = event.clientY - drag.top - drag.originY
    const dist = Math.hypot(dx, dy)
    if (dist > radius) {
      dx = (dx / dist) * radius
      dy = (dy / dist) * radius
    }
    setKnob({ x: dx, y: dy })

    const nx = dx / radius
    const ny = -dy / radius // screen up = forward
    const mag = Math.hypot(nx, ny)
    if (mag <= deadZone) onChange?.(0, 0)
    else {
      const scaled = (mag - deadZone) / (1 - deadZone)
      onChange?.((nx / mag) * scaled, (ny / mag) * scaled)
    }
  }

  const endDrag = () => {
    if (!dragRef.current) return
    dragRef.current = null
    setDragging(false)
    setKnob({ x: 0, y: 0 }) // spring back (transform transition)
    onEnd?.()
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.id === event.pointerId) endDrag()
  }

  const onPointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.id === event.pointerId) endDrag()
  }

  const state = disabled ? "disabled" : dragging ? "dragging" : "idle"

  return (
    <div
      ref={surfaceRef}
      data-slot="joystick"
      data-state={state}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      className={cn(
        "relative touch-none select-none",
        disabled && "pointer-events-none",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          floating && "transition-opacity duration-hover-out",
          floating && (hasSession ? "opacity-100" : "opacity-0")
        )}
      >
        {/* base pad (2×radius) */}
        <div
          className="absolute rounded-2xl border-[0.5px] border-on-solid-line bg-on-solid-fill backdrop-blur-sm"
          style={{
            width: radius * 2,
            height: radius * 2,
            left: origin.x - radius,
            top: origin.y - radius,
          }}
        />
        {/* knob */}
        <div
          className={cn(
            "absolute rounded-2xl bg-on-solid/50 backdrop-blur-sm",
            dragging
              ? "transition-none"
              : "transition-transform duration-quick ease-out-expo"
          )}
          style={{
            width: knobSize,
            height: knobSize,
            left: origin.x - knobSize / 2,
            top: origin.y - knobSize / 2,
            transform: `translate(${knob.x}px, ${knob.y}px)`,
          }}
        />
      </div>
    </div>
  )
}
