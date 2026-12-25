/**
 * Idle timer used by the auto-hiding media controls.
 *
 * Behaviour adapted from Limeplay's `use-idle`
 * (https://limeplay.winoffrg.dev, MIT, Copyright (c) winoffrg / Limeplay
 * contributors), rebuilt as a framework-agnostic timer so the logic is
 * testable. The React hook lives in `media-player.tsx`.
 */

export interface IdleTimerOptions {
  /** Milliseconds of inactivity before `onIdle` runs. */
  timeout: number
  /** Called once when the timeout elapses. */
  onIdle: () => void
  /** Injectable for tests; defaults to the global timers. */
  setTimeoutFn?: typeof setTimeout
  clearTimeoutFn?: typeof clearTimeout
}

export interface IdleTimer {
  /** (Re)start the countdown from now. */
  poke: () => void
  /** Stop and forget the pending timeout. */
  stop: () => void
  /** True while a timeout is scheduled. */
  isPending: () => boolean
}

/**
 * A one-shot timer: each `poke()` cancels the previous timeout and schedules
 * a fresh one, so continuous pointer movement keeps the controls visible.
 */
export function createIdleTimer({
  timeout,
  onIdle,
  setTimeoutFn = setTimeout,
  clearTimeoutFn = clearTimeout,
}: IdleTimerOptions): IdleTimer {
  let handle: ReturnType<typeof setTimeout> | null = null

  const stop = () => {
    if (handle !== null) {
      clearTimeoutFn(handle)
      handle = null
    }
  }

  const poke = () => {
    stop()
    if (!Number.isFinite(timeout) || timeout <= 0) return
    handle = setTimeoutFn(() => {
      handle = null
      onIdle()
    }, timeout)
  }

  return {
    poke,
    stop,
    isPending: () => handle !== null,
  }
}
