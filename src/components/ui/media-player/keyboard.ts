/**
 * Keyboard map for the media player.
 *
 * Behaviour adapted from Limeplay (https://limeplay.winoffrg.dev, MIT,
 * Copyright (c) winoffrg / Limeplay contributors) and common player
 * conventions (Space/K, J/L, arrows, M, F, P, C). Rebuilt for this system.
 */

export type MediaShortcutAction =
  | 'toggle-play'
  | 'seek-back-large'
  | 'seek-forward-large'
  | 'seek-back'
  | 'seek-forward'
  | 'volume-up'
  | 'volume-down'
  | 'mute'
  | 'fullscreen'
  | 'pip'
  | 'captions'

export interface ShortcutModifiers {
  altKey?: boolean
  ctrlKey?: boolean
  metaKey?: boolean
  shiftKey?: boolean
}

/**
 * Map a `KeyboardEvent.key` to a player action. Returns `null` when the key is
 * not a shortcut, or when a modifier is held (so browser/OS chords keep
 * working). Shift is allowed: it only changes how far arrows seek.
 */
export function mediaShortcutForKey(
  key: string,
  modifiers: ShortcutModifiers = {}
): MediaShortcutAction | null {
  if (modifiers.altKey || modifiers.ctrlKey || modifiers.metaKey) return null

  switch (key) {
    case ' ':
    case 'Spacebar':
    case 'k':
    case 'K':
      return 'toggle-play'
    case 'j':
    case 'J':
      return 'seek-back-large'
    case 'l':
    case 'L':
      return 'seek-forward-large'
    case 'ArrowLeft':
      return 'seek-back'
    case 'ArrowRight':
      return 'seek-forward'
    case 'ArrowUp':
      return 'volume-up'
    case 'ArrowDown':
      return 'volume-down'
    case 'm':
    case 'M':
      return 'mute'
    case 'f':
    case 'F':
      return 'fullscreen'
    case 'p':
    case 'P':
      return 'pip'
    case 'c':
    case 'C':
      return 'captions'
    default:
      return null
  }
}

/** Seek step in seconds. Shift makes arrows seek ten seconds. */
export function seekStepFor(action: MediaShortcutAction, shiftKey = false): number {
  if (action === 'seek-back-large' || action === 'seek-forward-large') return 10
  return shiftKey ? 10 : 5
}

/** Modifier-free key hint shown in tooltips and the shortcuts sheet. */
export const MEDIA_SHORTCUT_HINTS: ReadonlyArray<{ keys: string; label: string }> = [
  { keys: 'Space / K', label: 'Play or pause' },
  { keys: 'J / L', label: 'Back or forward 10s' },
  { keys: '← / →', label: 'Back or forward 5s' },
  { keys: '↑ / ↓', label: 'Volume' },
  { keys: 'M', label: 'Mute' },
  { keys: 'F', label: 'Fullscreen' },
  { keys: 'P', label: 'Picture-in-picture' },
  { keys: 'C', label: 'Captions' },
]
