/** Pure helpers shared by the image gallery and the lightbox. */

export interface JustifiedRow {
  /** Index of the first image in the source array. */
  start: number
  /** Number of images in the row. */
  count: number
  /** Fitted row height in px. */
  height: number
  /** Fitted width of each image in the row, in order. */
  widths: number[]
}

/** Clamp a lightbox index into range (an empty list yields 0). */
export function clampIndex(index: number, length: number): number {
  if (!Number.isFinite(index) || length <= 0) return 0
  return Math.min(Math.max(Math.trunc(index), 0), length - 1)
}

/**
 * Move by `delta` photos, wrapping when `loop` is on and stopping at the ends
 * when it is off. Always returns an in-range index.
 */
export function stepIndex(
  index: number,
  length: number,
  delta: number,
  loop = true,
): number {
  if (length <= 0) return 0
  const current = clampIndex(index, length)
  if (loop) return (((current + delta) % length) + length) % length
  return clampIndex(current + delta, length)
}

export function clampZoom(zoom: number, min = 1, max = 4): number {
  if (!Number.isFinite(zoom)) return min
  return Math.min(Math.max(zoom, min), max)
}

/**
 * Horizontal swipe intent. `1` is next (finger moved left), `-1` previous.
 * Mostly-vertical gestures are ignored so scrolling never flips a photo.
 */
export function swipeDirection(
  dx: number,
  dy: number,
  threshold = 48,
): -1 | 0 | 1 {
  if (Math.abs(dx) < threshold || Math.abs(dx) <= Math.abs(dy) * 1.15) return 0
  return dx < 0 ? 1 : -1
}

/**
 * Fit images with the given aspect ratios (width / height) into rows that fill
 * `containerWidth`, near `targetRowHeight`. Each row shares one height, so the
 * widths scale by ratio; the last row is not stretched past the target height.
 */
export function partitionJustifiedRows(
  ratios: readonly number[],
  containerWidth: number,
  targetRowHeight: number,
  gap = 8,
  minPerRow = 2,
): JustifiedRow[] {
  if (ratios.length === 0) return []

  const safeRatios = ratios.map((ratio) =>
    Number.isFinite(ratio) && ratio > 0 ? ratio : 1,
  )
  const width = Number.isFinite(containerWidth)
    ? Math.max(1, containerWidth)
    : 1
  const target = Number.isFinite(targetRowHeight)
    ? Math.max(24, targetRowHeight)
    : 240
  const spacing = Number.isFinite(gap) ? Math.max(0, gap) : 0
  const minimum = Number.isFinite(minPerRow)
    ? Math.max(1, Math.floor(minPerRow))
    : 1

  const rows: JustifiedRow[] = []
  let start = 0

  while (start < safeRatios.length) {
    let end = start
    let sum = 0

    while (end < safeRatios.length) {
      sum += safeRatios[end]
      end += 1
      const count = end - start
      const rowWidth = sum * target + spacing * (count - 1)
      if (count >= minimum && rowWidth >= width) break
    }

    const count = end - start
    const rowRatios = safeRatios.slice(start, end)
    const fitHeight = (width - spacing * (count - 1)) / sum
    const isLast = end === safeRatios.length
    const height = Math.max(
      1,
      isLast ? Math.min(fitHeight, target) : fitHeight,
    )

    rows.push({
      start,
      count,
      height,
      widths: rowRatios.map((ratio) => Math.max(1, ratio * height)),
    })

    start = end
  }

  return rows
}
