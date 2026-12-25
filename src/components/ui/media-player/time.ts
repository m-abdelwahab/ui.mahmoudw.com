/**
 * Media player time helpers.
 *
 * Behaviour adapted from Limeplay (https://limeplay.winoffrg.dev, MIT,
 * Copyright (c) winoffrg / Limeplay contributors). Rebuilt for this system;
 * no Limeplay code is copied verbatim.
 */

/** Clamp a number into `[min, max]`, ignoring NaN. */
export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

/**
 * Format a number of seconds as `m:ss` (or `h:mm:ss` when `showHours`).
 * Invalid, negative and non-finite values render as zero.
 */
export function formatTime(seconds: number, showHours = false): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0
  const hours = Math.floor(safe / 3600)
  const minutes = Math.floor((safe % 3600) / 60)
  const secs = safe % 60
  const ss = String(secs).padStart(2, '0')
  if (showHours || hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`
  }
  return `${minutes}:${ss}`
}

/** `12:04` → `12:04`; used by the elapsed/remaining toggle. */
export function formatRemaining(current: number, duration: number): string {
  const left = Math.max(0, (Number.isFinite(duration) ? duration : 0) - (Number.isFinite(current) ? current : 0))
  return `-${formatTime(left, duration >= 3600)}`
}

/** Duration strings grow to hours only when the media is at least an hour. */
export function formatTimestamp(seconds: number, duration = 0): string {
  return formatTime(seconds, duration >= 3600)
}

export interface BufferedSegment {
  /** Percentage from the start of the track. */
  start: number
  /** Percentage width of the segment. */
  width: number
}

/**
 * Merge the media element's buffered `TimeRanges` (converted to pairs) into
 * sorted, non-overlapping percentage segments. Ranges shorter than `0.1%` are
 * dropped so the track does not show hairlines.
 */
export function bufferedSegments(
  ranges: ReadonlyArray<readonly [number, number]>,
  duration: number
): BufferedSegment[] {
  if (!Number.isFinite(duration) || duration <= 0 || ranges.length === 0) return []

  const sorted = ranges
    .filter(([start, end]) => Number.isFinite(start) && Number.isFinite(end) && end > start)
    .map(([start, end]) => [clamp(start, 0, duration), clamp(end, 0, duration)] as const)
    .sort((a, b) => a[0] - b[0])

  const merged: Array<[number, number]> = []
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1]
    if (last && start <= last[1] + 0.25) {
      last[1] = Math.max(last[1], end)
    } else {
      merged.push([start, end])
    }
  }

  return merged
    .map(([start, end]) => ({
      start: (start / duration) * 100,
      width: ((end - start) / duration) * 100,
    }))
    .filter((segment) => segment.width >= 0.1)
}

/** Convert `TimeRanges` (browser object) into plain pairs. */
export function readTimeRanges(ranges: TimeRanges | null | undefined): Array<[number, number]> {
  if (!ranges) return []
  const out: Array<[number, number]> = []
  for (let index = 0; index < ranges.length; index += 1) {
    out.push([ranges.start(index), ranges.end(index)])
  }
  return out
}

/**
 * Left offset (px) for a hover/time tooltip centred on `centerX`, clamped so
 * the whole chip stays inside `containerWidth`. At very narrow widths the chip
 * cannot fit; it then parks at the left gutter instead of overflowing.
 */
export function clampTooltipLeft(
  centerX: number,
  containerWidth: number,
  tooltipWidth: number,
  gutter = 4
): number {
  if (!Number.isFinite(containerWidth) || containerWidth <= 0) return 0
  const safeGutter = Math.max(0, gutter)
  if (!Number.isFinite(centerX)) return safeGutter
  const centered = centerX - tooltipWidth / 2
  const max = containerWidth - tooltipWidth - safeGutter
  if (max < safeGutter) {
    // Track narrower than the chip + gutters: drop the gutters and keep the
    // chip's left edge inside the track (it may still exceed an ultra-narrow
    // track, but never by the gutter amount).
    return Math.min(Math.max(centered, 0), Math.max(0, containerWidth - tooltipWidth))
  }
  return Math.min(Math.max(centered, safeGutter), max)
}
