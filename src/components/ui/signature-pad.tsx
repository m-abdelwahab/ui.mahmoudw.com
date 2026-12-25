/*
 * Signature pad — adapted behaviour from Spell UI's Signature
 * (https://spell.sh/docs/signature, MIT, Spell UI) rebuilt as an input.
 * Pointer drawing, quadratic smoothing, undo/clear, PNG + SVG data URL export,
 * disabled/read-only and a "type your name" keyboard alternative.
 */
import * as React from "react"
import { cn } from "cn"

import {
  PencilIcon,
  RotateCcwIcon,
  TextWrapIcon,
  Trash2Icon,
} from "#/components/icons/icon"
import { Button } from "#/components/ui/button"
import { Input } from "#/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group"

export type SignatureMode = "draw" | "type"

export interface SignaturePoint {
  /** 0–1 across the pad. Stored normalised so resize never distorts a stroke. */
  x: number
  y: number
}

const TYPE_FONT_STACK =
  '"Snell Roundhand", "Segoe Script", "Bradley Hand", "Apple Chancery", "Comic Sans MS", cursive'
const TYPE_ROTATION = -1.5
const DEFAULT_HEIGHT = 144

function round(value: number) {
  return Math.round(value * 100) / 100
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

/** Distance between two normalised points (used to drop duplicate samples). */
export function pointDistance(a: SignaturePoint, b: SignaturePoint) {
  const dx = (a.x - b.x) * 1000
  const dy = (a.y - b.y) * 1000
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * A smooth SVG path through every point: quadratics whose control points are
 * the samples and whose endpoints are the midpoints, so the line never kinks.
 */
export function strokePathData(
  points: SignaturePoint[],
  width: number,
  height: number
): string {
  if (points.length === 0) return ""
  const p = points.map(
    (point) => [point.x * width, point.y * height] as const
  )
  if (p.length === 1) {
    return `M ${round(p[0][0])} ${round(p[0][1])} l 0.01 0`
  }
  let d = `M ${round(p[0][0])} ${round(p[0][1])}`
  for (let index = 1; index < p.length - 1; index++) {
    const midX = (p[index][0] + p[index + 1][0]) / 2
    const midY = (p[index][1] + p[index + 1][1]) / 2
    d += ` Q ${round(p[index][0])} ${round(p[index][1])} ${round(midX)} ${round(midY)}`
  }
  const last = p[p.length - 1]
  d += ` L ${round(last[0])} ${round(last[1])}`
  return d
}

export function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

/** Estimated size for the typed face when no canvas is available. */
export function estimateTypedFontSize(text: string, width: number) {
  const length = Math.max(text.length, 1)
  return Math.max(20, Math.min(64, (width - 48) / (length * 0.62)))
}

function typedFontSize(text: string, width: number) {
  return estimateTypedFontSize(text, width)
}

export interface SignatureSvgOptions {
  strokes: SignaturePoint[][]
  typedText?: string
  mode?: SignatureMode
  width: number
  height: number
  color: string
  strokeWidth?: number
  /** Raster signature loaded into the pad (read-only values, defaults). */
  imageHref?: string
}

/** Standalone SVG string — the same geometry the canvas paints. */
export function buildSignatureSvg({
  strokes,
  typedText = "",
  mode = "draw",
  width,
  height,
  color,
  strokeWidth = 2,
  imageHref,
}: SignatureSvgOptions) {
  const image =
    imageHref && mode === "draw"
      ? `<image href="${escapeXml(imageHref)}" x="0" y="0" width="${round(width)}" height="${round(height)}" preserveAspectRatio="none"/>`
      : ""
  const paths =
    mode === "draw"
      ? strokes
          .map((stroke) => strokePathData(stroke, width, height))
          .filter(Boolean)
          .map(
            (d) =>
              `<path d="${d}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
          )
          .join("")
      : ""

  let typed = ""
  if (mode === "type" && typedText.trim()) {
    const fontSize = typedFontSize(typedText, width)
    const x = round(width / 2)
    const y = round(height * 0.62)
    const swashWidth = Math.min(width - 40, fontSize * typedText.length * 0.5)
    typed =
      `<g transform="rotate(${TYPE_ROTATION} ${x} ${y})">` +
      `<text x="${x}" y="${y}" fill="${color}" font-family='${TYPE_FONT_STACK}' font-size="${round(fontSize)}" font-style="italic" font-weight="600" text-anchor="middle">${escapeXml(typedText)}</text>` +
      `</g>` +
      `<path d="M ${round(x - swashWidth / 2)} ${round(y + 10)} Q ${x} ${round(y + 16)} ${round(x + swashWidth / 2)} ${round(y + 8)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${round(width)}" height="${round(height)}" viewBox="0 0 ${round(width)} ${round(height)}" fill="none">${image}${paths}${typed}</svg>`
}

export function svgDataUrl(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export interface SignaturePadHandle {
  clear: () => void
  undo: () => void
  isEmpty: () => boolean
  /** Transparent PNG data URL, or "" when the pad is empty. */
  toDataURL: () => string
  /** Vector SVG data URL (same geometry), or "" when the pad is empty. */
  toSVGDataURL: () => string
  download: (format?: "png" | "svg", filename?: string) => void
}

export interface SignaturePadProps
  extends Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> {
  /** Controlled PNG data URL. `null` clears the pad. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  /** Controlled entry mode. */
  mode?: SignatureMode
  defaultMode?: SignatureMode
  onModeChange?: (mode: SignatureMode) => void
  /** Drawing area height in px. */
  height?: number
  readOnly?: boolean
  disabled?: boolean
  /** Ink colour; defaults to the pad's current text colour token. */
  color?: string
  /** Hidden input name for forms. */
  name?: string
  /** Show the mode switch and undo/clear row. Defaults to true. */
  showToolbar?: boolean
  /** Accessible name for the drawing surface. */
  label?: string
}

const SignaturePad = React.forwardRef<SignaturePadHandle, SignaturePadProps>(
  function SignaturePad(
    {
      value,
      defaultValue = null,
      onValueChange,
      mode: modeProp,
      defaultMode = "draw",
      onModeChange,
      height = DEFAULT_HEIGHT,
      readOnly = false,
      disabled = false,
      color,
      name,
      showToolbar = true,
      label = "Signature drawing area",
      className,
      ...props
    },
    ref
  ) {
    const locked = disabled || readOnly
    const [modeState, setModeState] = React.useState<SignatureMode>(defaultMode)
    const mode = modeProp ?? modeState
    const modeRef = React.useRef(mode)
    modeRef.current = mode

    const [typedText, setTypedText] = React.useState("")
    const typedRef = React.useRef("")
    typedRef.current = typedText

    const [hasContent, setHasContent] = React.useState(false)
    const [canUndo, setCanUndo] = React.useState(false)
    const [emitted, setEmitted] = React.useState(defaultValue ?? "")
    const hintId = `signature-hint-${React.useId().replace(/:/g, "")}`

    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const strokesRef = React.useRef<SignaturePoint[][]>([])
    const activePointerRef = React.useRef<number | null>(null)
    const baseImageRef = React.useRef<HTMLImageElement | null>(null)
    const lastEmittedRef = React.useRef<string | null>(defaultValue ?? null)
    const sizeRef = React.useRef({ width: 0, height: 0 })

    const report = React.useCallback(
      (next: string | null) => {
        lastEmittedRef.current = next
        setEmitted(next ?? "")
        onValueChange?.(next)
      },
      [onValueChange]
    )

    const isContentEmpty = React.useCallback(() => {
      if (modeRef.current === "type") return typedRef.current.trim().length === 0
      return strokesRef.current.length === 0 && baseImageRef.current === null
    }, [])

    const redraw = React.useCallback(() => {
      const canvas = canvasRef.current
      if (!canvas) return
      const context = canvas.getContext("2d")
      if (!context) return
      const { width, height: padHeight } = sizeRef.current
      if (!width || !padHeight) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, padHeight)
      const ink = color ?? getComputedStyle(canvas).color

      if (modeRef.current === "draw") {
        const base = baseImageRef.current
        if (base) {
          context.globalAlpha = 1
          context.drawImage(base, 0, 0, width, padHeight)
        }
        context.strokeStyle = ink
        context.fillStyle = ink
        context.lineWidth = 2
        context.lineCap = "round"
        context.lineJoin = "round"
        for (const stroke of strokesRef.current) {
          if (stroke.length === 0) continue
          context.save()
          context.stroke(new Path2D(strokePathData(stroke, width, padHeight)))
          context.restore()
        }
        return
      }

      const text = typedRef.current
      if (!text.trim()) return
      const fontSize = typedFontSize(text, width)
      context.save()
      context.translate(width / 2, padHeight * 0.62)
      context.rotate((TYPE_ROTATION * Math.PI) / 180)
      context.fillStyle = ink
      context.font = `italic 600 ${fontSize}px ${TYPE_FONT_STACK}`
      context.textAlign = "center"
      context.textBaseline = "alphabetic"
      context.fillText(text, 0, 0)
      context.restore()

      const swash = Math.min(width - 40, fontSize * text.length * 0.5)
      const y = padHeight * 0.62 + 10
      context.save()
      context.strokeStyle = ink
      context.globalAlpha = 0.55
      context.lineWidth = 1.5
      context.lineCap = "round"
      context.beginPath()
      context.moveTo(width / 2 - swash / 2, y)
      context.quadraticCurveTo(width / 2, y + 6, width / 2 + swash / 2, y - 2)
      context.stroke()
      context.restore()
    }, [color])

    const resize = React.useCallback(() => {
      const canvas = canvasRef.current
      const parent = canvas?.parentElement
      if (!canvas || !parent) return
      const rect = parent.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { width: rect.width, height: rect.height }
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      redraw()
    }, [redraw])

    React.useEffect(() => {
      const canvas = canvasRef.current
      const parent = canvas?.parentElement
      if (!canvas || !parent) return
      const observer = new ResizeObserver(() => resize())
      observer.observe(parent)
      resize()
      return () => observer.disconnect()
    }, [resize])

    // Theme switches change currentColor; repaint the stored strokes.
    React.useEffect(() => {
      if (typeof document === "undefined") return
      const observer = new MutationObserver(() => redraw())
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "style"],
      })
      return () => observer.disconnect()
    }, [redraw])

    const emit = React.useCallback(() => {
      const canvas = canvasRef.current
      const url =
        canvas &&
        canvas.width > 0 &&
        canvas.height > 0 &&
        !isContentEmpty()
          ? canvas.toDataURL("image/png")
          : ""
      report(url || null)
    }, [isContentEmpty, report])

    const syncContentState = React.useCallback(() => {
      setHasContent(!isContentEmpty())
      setCanUndo(
        modeRef.current === "draw" && strokesRef.current.length > 0
      )
    }, [isContentEmpty])

    const loadBaseImage = React.useCallback(
      (src: string) => {
        const image = new Image()
        image.onload = () => {
          baseImageRef.current = image
          syncContentState()
          redraw()
        }
        image.src = src
      },
      [redraw, syncContentState]
    )

    // Initial uncontrolled value (mount only; prop changes go through value).
    React.useEffect(() => {
      if (defaultValue) loadBaseImage(defaultValue)
    }, [])

    // External controlled changes.
    React.useEffect(() => {
      if (value === undefined) return
      if (value === lastEmittedRef.current) return
      lastEmittedRef.current = value
      setEmitted(value ?? "")
      if (!value) {
        strokesRef.current = []
        baseImageRef.current = null
        setTypedText("")
        typedRef.current = ""
        syncContentState()
        redraw()
        return
      }
      if (modeRef.current === "draw" && strokesRef.current.length === 0) {
        loadBaseImage(value)
      }
    }, [value, loadBaseImage, redraw, syncContentState])

    const clear = React.useCallback(() => {
      strokesRef.current = []
      baseImageRef.current = null
      setTypedText("")
      typedRef.current = ""
      activePointerRef.current = null
      syncContentState()
      redraw()
      report(null)
    }, [redraw, report, syncContentState])

    const undo = React.useCallback(() => {
      if (modeRef.current !== "draw") return
      if (baseImageRef.current) {
        baseImageRef.current = null
      } else {
        strokesRef.current.pop()
      }
      syncContentState()
      redraw()
      emit()
    }, [emit, redraw, syncContentState])

    const changeMode = React.useCallback(
      (next: SignatureMode) => {
        if (locked && next !== modeRef.current) return
        modeRef.current = next
        if (modeProp === undefined) setModeState(next)
        onModeChange?.(next)
        syncContentState()
        redraw()
        emit()
      },
      [emit, locked, modeProp, onModeChange, redraw, syncContentState]
    )

    const exportUrl = React.useCallback(
      (format: "png" | "svg") => {
        if (isContentEmpty()) return ""
        const canvas = canvasRef.current
        if (format === "png") {
          return canvas ? canvas.toDataURL("image/png") : ""
        }
        return svgDataUrl(
          buildSignatureSvg({
            mode: modeRef.current,
            strokes: strokesRef.current,
            typedText: typedRef.current,
            width: sizeRef.current.width,
            height: sizeRef.current.height,
            color:
              color ??
              (canvas ? getComputedStyle(canvas).color : "currentColor"),
            imageHref:
              modeRef.current === "draw"
                ? baseImageRef.current?.src
                : undefined,
          })
        )
      },
      [color, isContentEmpty]
    )

    // A controlled mode can change without going through `changeMode`.
    React.useEffect(() => {
      if (modeProp === undefined) return
      modeRef.current = modeProp
      syncContentState()
      redraw()
    }, [modeProp, redraw, syncContentState])

    React.useImperativeHandle(
      ref,
      () => ({
        clear,
        undo,
        isEmpty: isContentEmpty,
        toDataURL: () => exportUrl("png"),
        toSVGDataURL: () => exportUrl("svg"),
        download: (format = "png", filename = "signature") => {
          const url = exportUrl(format)
          if (!url) return
          const anchor = document.createElement("a")
          anchor.href = url
          anchor.download = `${filename}.${format}`
          anchor.click()
        },
      }),
      [clear, exportUrl, isContentEmpty, undo]
    )

    const addPoint = React.useCallback((point: SignaturePoint) => {
      const strokes = strokesRef.current
      const active = strokes[strokes.length - 1]
      if (!active) return
      const last = active[active.length - 1]
      if (last && pointDistance(last, point) < 1.5) return
      active.push(point)
    }, [])

    const pointFromEvent = (
      event: React.PointerEvent<HTMLCanvasElement>
    ): SignaturePoint => {
      const rect = event.currentTarget.getBoundingClientRect()
      return {
        x: clamp01((event.clientX - rect.left) / Math.max(rect.width, 1)),
        y: clamp01((event.clientY - rect.top) / Math.max(rect.height, 1)),
      }
    }

    const onPointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
      if (locked || modeRef.current !== "draw") return
      if (event.pointerType === "mouse" && event.button !== 0) return
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      activePointerRef.current = event.pointerId
      baseImageRef.current = null
      strokesRef.current.push([pointFromEvent(event)])
      syncContentState()
      redraw()
    }

    const onPointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
      if (activePointerRef.current !== event.pointerId) return
      event.preventDefault()
      const native = event.nativeEvent
      const samples =
        typeof native.getCoalescedEvents === "function"
          ? native.getCoalescedEvents()
          : []
      if (samples.length > 0) {
        for (const sample of samples) {
          const rect = event.currentTarget.getBoundingClientRect()
          addPoint({
            x: clamp01((sample.clientX - rect.left) / Math.max(rect.width, 1)),
            y: clamp01((sample.clientY - rect.top) / Math.max(rect.height, 1)),
          })
        }
      } else {
        addPoint(pointFromEvent(event))
      }
      redraw()
    }

    const endPointer = (event: React.PointerEvent<HTMLCanvasElement>) => {
      if (activePointerRef.current !== event.pointerId) return
      activePointerRef.current = null
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
      syncContentState()
      emit()
    }

    const onKeyDown = (event: React.KeyboardEvent<HTMLCanvasElement>) => {
      if (locked) return
      if (
        modeRef.current === "draw" &&
        (event.key === "Backspace" || event.key === "Delete")
      ) {
        event.preventDefault()
        undo()
      }
    }

    const handleTypedChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const next = event.target.value
      typedRef.current = next
      setTypedText(next)
      if (modeRef.current === "type") {
        syncContentState()
        redraw()
        // Measure after the canvas repaint, then emit the PNG.
        emit()
      }
    }

    const showPlaceholder = !hasContent && !readOnly && !disabled

    return (
      <div
        data-slot="signature-pad"
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
        data-mode={mode}
        className={cn("flex min-w-0 flex-col gap-2", className)}
        {...props}
      >
        {name ? (
          <input
            type="hidden"
            name={name}
            value={value === undefined ? emitted : (value ?? "")}
          />
        ) : null}

        {showToolbar ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <ToggleGroup
              aria-label="Signature entry mode"
              size="sm"
              spacing={0}
              value={[mode]}
              disabled={locked}
              onValueChange={(next) => {
                const picked = (next as SignatureMode[])[0]
                if (picked) changeMode(picked)
              }}
            >
              <ToggleGroupItem value="draw" aria-label="Draw signature">
                <PencilIcon />
                Draw
              </ToggleGroupItem>
              <ToggleGroupItem value="type" aria-label="Type your name">
                <TextWrapIcon />
                Type
              </ToggleGroupItem>
            </ToggleGroup>

            <span className="ml-auto flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="xs"
                disabled={locked || !canUndo}
                onClick={undo}
              >
                <RotateCcwIcon />
                Undo
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                disabled={locked || !hasContent}
                onClick={clear}
              >
                <Trash2Icon />
                Clear
              </Button>
            </span>
          </div>
        ) : null}

        {mode === "type" ? (
          <div className="flex flex-col gap-1">
            <Input
              value={typedText}
              onChange={handleTypedChange}
              placeholder="Type your full name"
              aria-label="Type your name"
              autoComplete="off"
              spellCheck={false}
              disabled={locked}
            />
            <span className="text-2xs text-fg-3">
              Your name is rendered in a handwriting face and exported with the
              same PNG/SVG actions.
            </span>
          </div>
        ) : null}

        <div
          className="relative overflow-hidden rounded-md border-[0.5px] border-line-block bg-raised transition-colors focus-within:border-ring data-disabled:opacity-60"
          style={{ height }}
        >
          <canvas
            ref={canvasRef}
            tabIndex={locked ? -1 : 0}
            role="img"
            aria-label={label}
            aria-describedby={hintId}
            data-slot="signature-canvas"
            className={cn(
              "absolute inset-0 size-full touch-none text-fg-1 outline-none",
              mode === "draw" && !locked
                ? "cursor-crosshair"
                : "cursor-default"
            )}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endPointer}
            onPointerCancel={endPointer}
            onKeyDown={onKeyDown}
          />
          {showPlaceholder ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1"
            >
              <span className="text-xs text-fg-4">
                {mode === "draw"
                  ? "Draw your signature here"
                  : "Type your name above"}
              </span>
              <span className="mt-6 h-px w-2/3 border-b border-dashed border-line-chip" />
            </div>
          ) : null}
        </div>

        <p id={hintId} className="text-2xs text-fg-3">
          {disabled
            ? "Signature disabled for this record."
            : readOnly
              ? "Read-only signature. Export actions are still available."
              : mode === "draw"
                ? "Draw with a pointer, pen or finger. Backspace undoes the last stroke."
                : "Keyboard-friendly entry: type your name, then export PNG or SVG."}
        </p>
      </div>
    )
  }
)

export { SignaturePad }
