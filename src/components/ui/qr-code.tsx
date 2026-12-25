/*
 * QR code — rendering approach adapted from Spell UI's QR Code
 * (https://spell.sh/docs/qr-code, MIT, Spell UI). Encoding uses `uqr`.
 * Square modules, rounded-square finder patterns, a light token tile, quiet
 * zone, centre tile and download. The tile stays light in both themes so the
 * code keeps dark modules on a light background.
 */
import * as React from "react"
import { encode } from "uqr"
import { cn } from "cn"

export type QrErrorCorrectionLevel = "L" | "M" | "Q" | "H"

export interface QrGrid {
  size: number
  version: number
  data: boolean[][]
}

export interface QRCodeHandle {
  /** Standalone SVG data URL, or "" when there is nothing to encode. */
  toDataURL: () => string
  toSVGString: () => string
  download: (filename?: string) => void
}

const DEFAULT_BORDER = 2
const MODULE_INSET = 0.04
const FINDER_RADIUS = 0.9
const INNER_RADIUS = 0.65
const CORE_RADIUS = 0.45
const QR_INK = "var(--qr-ink)"
const QR_PAPER = "var(--qr-paper)"
const TILE_FONT = "Geist Variable, system-ui, sans-serif"

export function createQrGrid(
  value: string,
  level: QrErrorCorrectionLevel = "M"
): QrGrid | null {
  if (!value) return null
  try {
    const result = encode(value, { ecc: level, border: DEFAULT_BORDER })
    return {
      size: result.size,
      version: result.version,
      data: result.data,
    }
  } catch {
    return null
  }
}

export function isFinderModule(row: number, col: number, size: number) {
  const border = DEFAULT_BORDER
  const start = border
  const end = size - 7 - border
  return (
    (row >= start &&
      row < start + 7 &&
      col >= start &&
      col < start + 7) ||
    (row >= start && row < start + 7 && col >= end && col < end + 7) ||
    (row >= end && row < end + 7 && col >= start && col < start + 7)
  )
}

export interface BuildQrSvgOptions {
  grid: QrGrid
  size: number
  fgColor: string
  bgColor: string
  /** Centre tile letter. Omit for no tile. */
  initial?: string
  /** Accessible title (omit to leave the SVG untitled). */
  title?: string
}

/** Standalone SVG string with concrete colours, used by download. */
export function buildQrSvg({
  grid,
  size,
  fgColor,
  bgColor,
  initial,
  title,
}: BuildQrSvgOptions) {
  const module = size / grid.size
  const rects: string[] = []
  for (let row = 0; row < grid.size; row++) {
    for (let col = 0; col < grid.size; col++) {
      if (!grid.data[row][col]) continue
      if (isFinderModule(row, col, grid.size)) continue
      const inset = module * MODULE_INSET
      const side = module * (1 - MODULE_INSET * 2)
      rects.push(
        `<rect x="${(col * module + inset).toFixed(2)}" y="${(row * module + inset).toFixed(2)}" width="${side.toFixed(2)}" height="${side.toFixed(2)}" fill="${fgColor}"/>`
      )
    }
  }

  const border = DEFAULT_BORDER
  const finders: string[] = []
  const positions: [number, number][] = [
    [border, border],
    [border, grid.size - 7 - border],
    [grid.size - 7 - border, border],
  ]
  for (const [row, col] of positions) {
    const x = col * module
    const y = row * module
    finders.push(
      `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(7 * module).toFixed(2)}" height="${(7 * module).toFixed(2)}" rx="${(module * FINDER_RADIUS).toFixed(2)}" fill="${fgColor}"/>` +
        `<rect x="${(x + module).toFixed(2)}" y="${(y + module).toFixed(2)}" width="${(5 * module).toFixed(2)}" height="${(5 * module).toFixed(2)}" rx="${(module * INNER_RADIUS).toFixed(2)}" fill="${bgColor}"/>` +
        `<rect x="${(x + 2 * module).toFixed(2)}" y="${(y + 2 * module).toFixed(2)}" width="${(3 * module).toFixed(2)}" height="${(3 * module).toFixed(2)}" rx="${(module * CORE_RADIUS).toFixed(2)}" fill="${fgColor}"/>`
    )
  }

  let tile = ""
  if (initial?.trim()) {
    const side = size * 0.22
    const x = (size - side) / 2
    tile =
      `<rect x="${x.toFixed(2)}" y="${x.toFixed(2)}" width="${side.toFixed(2)}" height="${side.toFixed(2)}" rx="${(side * 0.16).toFixed(2)}" fill="${bgColor}" stroke="${fgColor}" stroke-opacity="0.18" stroke-width="1"/>` +
      `<text x="${(size / 2).toFixed(2)}" y="${(size / 2).toFixed(2)}" text-anchor="middle" dominant-baseline="central" font-family="${TILE_FONT}" font-size="${(side * 0.46).toFixed(2)}" font-weight="600" fill="${fgColor}">${escapeXml(initial.trim().slice(0, 2).toUpperCase())}</text>`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${title ? `<title>${escapeXml(title)}</title>` : ""}<rect width="${size}" height="${size}" fill="${bgColor}"/>${finders.join("")}${rects.join("")}${tile}</svg>`
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

export interface QRCodeProps extends Omit<React.ComponentProps<"div">, "children"> {
  value: string
  /** Rendered edge length in px. */
  size?: number
  /** Any CSS colour/token. Defaults to the theme's dark QR ink. */
  fgColor?: string
  /** Any CSS colour/token. Defaults to the light QR tile. */
  bgColor?: string
  errorCorrectionLevel?: QrErrorCorrectionLevel
  /** Letter(s) shown in the centre tile; part of the downloadable SVG. */
  initial?: string
  /** Custom centre mark. Display-only: the downloaded SVG keeps the tile. */
  logo?: React.ReactNode
  /** Accessible name; defaults to "QR code for {value}". */
  label?: string
}

const QRCode = React.forwardRef<QRCodeHandle, QRCodeProps>(function QRCode(
  {
    value,
    size = 200,
    fgColor = QR_INK,
    bgColor = QR_PAPER,
    errorCorrectionLevel = "M",
    initial,
    logo,
    label,
    className,
    style,
    ...props
  },
  ref
) {
  const svgRef = React.useRef<SVGSVGElement>(null)

  const grid = React.useMemo(
    () => createQrGrid(value, errorCorrectionLevel),
    [value, errorCorrectionLevel]
  )

  const getSvg = React.useCallback(() => {
    if (!grid || typeof document === "undefined") return ""
    const element = svgRef.current
    // Read the used colours from painted nodes: this resolves tokens,
    // light-dark() and any caller-supplied CSS into concrete values.
    const inkNode = element?.querySelector<SVGRectElement>("[data-qr-ink]")
    const paperNode = element?.querySelector<SVGRectElement>("[data-qr-paper]")
    const fallbackInk = getComputedStyle(document.documentElement)
      .getPropertyValue("--primary")
      .trim()
    const fallbackPaper = getComputedStyle(document.documentElement)
      .getPropertyValue("--on-solid")
      .trim()
    const fg = inkNode ? getComputedStyle(inkNode).fill : fallbackInk
    const bg = paperNode ? getComputedStyle(paperNode).fill : fallbackPaper
    return buildQrSvg({
      grid,
      size,
      fgColor: fg,
      bgColor: bg,
      initial,
      title: label ?? `QR code for ${value}`,
    })
  }, [grid, initial, label, size, value])

  React.useImperativeHandle(
    ref,
    () => ({
      toSVGString: getSvg,
      toDataURL: () => {
        const svg = getSvg()
        return svg
          ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
          : ""
      },
      download: (filename = "qr-code") => {
        const svg = getSvg()
        if (!svg) return
        const blob = new Blob([svg], { type: "image/svg+xml" })
        const url = URL.createObjectURL(blob)
        const anchor = document.createElement("a")
        anchor.href = url
        anchor.download = `${filename}.svg`
        anchor.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 0)
      },
    }),
    [getSvg]
  )

  const module = size / (grid?.size ?? 1)
  const border = DEFAULT_BORDER
  const themeStyle = {
    "--qr-ink": "light-dark(var(--fg-1), var(--window))",
    "--qr-paper": "var(--on-solid)",
    ...style,
  } as React.CSSProperties

  return (
    <div
      data-slot="qr-code"
      data-size={size}
      className={cn(
        "relative inline-block shrink-0 overflow-hidden rounded-md border-[0.5px] border-line-chip bg-on-solid",
        className
      )}
      {...props}
      style={{ width: size, height: size, ...themeStyle }}
    >
      {grid ? (
        <svg
          ref={svgRef}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={label ?? `QR code for ${value}`}
          className="block size-full"
        >
          <rect data-qr-paper="" width={size} height={size} fill={bgColor} />
          {["0,0", "0,1", "1,0"].map((position) => {
            const [col, row] = position.split(",").map(Number)
            const finderCol =
              col === 0 ? border : grid.size - 7 - border
            const finderRow =
              row === 0 ? border : grid.size - 7 - border
            const x = finderCol * module
            const y = finderRow * module
            return (
              <g key={position}>
                <rect
                  data-qr-ink=""
                  x={x}
                  y={y}
                  width={7 * module}
                  height={7 * module}
                  rx={module * FINDER_RADIUS}
                  fill={fgColor}
                />
                <rect
                  x={x + module}
                  y={y + module}
                  width={5 * module}
                  height={5 * module}
                  rx={module * INNER_RADIUS}
                  fill={bgColor}
                />
                <rect
                  x={x + 2 * module}
                  y={y + 2 * module}
                  width={3 * module}
                  height={3 * module}
                  rx={module * CORE_RADIUS}
                  fill={fgColor}
                />
              </g>
            )
          })}
          {grid.data.map((row, rowIndex) =>
            row.map((dark, colIndex) => {
              if (!dark || isFinderModule(rowIndex, colIndex, grid.size)) {
                return null
              }
              const inset = module * MODULE_INSET
              return (
                <rect
                  key={`${rowIndex}-${colIndex}`}
                  x={colIndex * module + inset}
                  y={rowIndex * module + inset}
                  width={module * (1 - MODULE_INSET * 2)}
                  height={module * (1 - MODULE_INSET * 2)}
                  fill={fgColor}
                />
              )
            })
          )}
          {initial?.trim() ? (
            <g>
              <rect
                x={(size - size * 0.22) / 2}
                y={(size - size * 0.22) / 2}
                width={size * 0.22}
                height={size * 0.22}
                rx={size * 0.22 * 0.16}
                fill={bgColor}
                stroke={fgColor}
                strokeOpacity={0.18}
                strokeWidth={1}
              />
              <text
                x={size / 2}
                y={size / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily={TILE_FONT}
                fontSize={size * 0.22 * 0.46}
                fontWeight={600}
                fill={fgColor}
              >
                {initial.trim().slice(0, 2).toUpperCase()}
              </text>
            </g>
          ) : null}
        </svg>
      ) : (
        <div
          role="img"
          aria-label={`QR code unavailable for ${value || "an empty value"}`}
          className="flex size-full flex-col items-center justify-center gap-1 rounded-md border-[0.5px] border-dashed border-line-chip p-3 text-center"
          style={{ color: "var(--qr-ink)" }}
        >
          <span className="text-xs font-medium">
            {value ? "Value too long to encode" : "No value to encode"}
          </span>
          <span className="text-2xs opacity-70">
            {value
              ? `Shorten the value or lower the error-correction level.`
              : "Pass a URL or short text."}
          </span>
        </div>
      )}

      {logo ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span
            className="flex items-center justify-center overflow-hidden rounded-md border-[0.5px] border-line-chip bg-on-solid shadow-menu"
            style={{
              width: size * 0.22,
              height: size * 0.22,
              color: "var(--qr-ink)",
            }}
          >
            {logo}
          </span>
        </span>
      ) : null}
    </div>
  )
})

export { QRCode }
