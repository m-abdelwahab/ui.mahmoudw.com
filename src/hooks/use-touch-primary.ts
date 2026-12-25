import * as React from "react"

/**
 * True when the device's primary pointer is coarse (finger/stylus) and it can
 * actually touch. Used by ScrollArea to choose native scrolling chrome.
 *
 * Adapted from Lina's `useTouchPrimary` hook
 * (https://github.com/SameerJS6/lina, MIT © SameerJS6).
 */
export function useTouchPrimary() {
  const [isTouchPrimary, setIsTouchPrimary] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined") return

    const controller = new AbortController()
    const { signal } = controller

    const update = () => {
      const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0
      const prefersTouch = window.matchMedia("(pointer: coarse)").matches
      setIsTouchPrimary(hasTouch && prefersTouch)
    }

    const coarse = window.matchMedia("(pointer: coarse)")
    coarse.addEventListener("change", update, { signal })
    window.addEventListener("pointerdown", update, { signal })

    update()

    return () => controller.abort()
  }, [])

  return isTouchPrimary
}
