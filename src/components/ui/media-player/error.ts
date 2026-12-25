/**
 * Media error copy.
 *
 * Behaviour adapted from Limeplay's ErrorScreen
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors): map `MediaError.code` to a title and a helpful description.
 * Shaka-specific codes are intentionally omitted — we use the native element.
 */

export interface MediaErrorInfo {
  code: string
  title: string
  description: string
  retryable: boolean
}

const MEDIA_ERRORS: Record<number, MediaErrorInfo> = {
  1: {
    code: 'MEDIA_ERR_ABORTED',
    title: 'Playback aborted',
    description: 'The media download was stopped before it finished. Try again.',
    retryable: true,
  },
  2: {
    code: 'MEDIA_ERR_NETWORK',
    title: 'Unable to connect',
    description: 'The media could not be loaded. Check your connection and try again.',
    retryable: true,
  },
  3: {
    code: 'MEDIA_ERR_DECODE',
    title: 'Playback error',
    description: 'This file could not be decoded. Try a different stream or format.',
    retryable: false,
  },
  4: {
    code: 'MEDIA_ERR_SRC_NOT_SUPPORTED',
    title: 'Format not supported',
    description: 'The source is missing or this browser cannot play its format.',
    retryable: false,
  },
}

export function describeMediaError(error: unknown): MediaErrorInfo {
  const code =
    error && typeof error === 'object' && 'code' in error && typeof (error as { code: unknown }).code === 'number'
      ? (error as { code: number }).code
      : undefined

  if (code !== undefined && MEDIA_ERRORS[code]) return MEDIA_ERRORS[code]

  return {
    code: 'ERR_UNKNOWN',
    title: 'Something went wrong',
    description: 'Playback stopped unexpectedly. Try loading the media again.',
    retryable: true,
  }
}
