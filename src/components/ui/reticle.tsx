import { cn } from "cn"

/**
 * `Reticle` — the centre dot for first-person views.
 *
 * A single 4px dot on the 4px grid, drawn in the media tone (`--on-solid`
 * white) with a subtle contrast ring (`--media-scrim-soft`) so it stays
 * readable over any part of the 3D scene. `idle` is the neutral state;
 * `active` marks an interactable under the dot and swaps the ink to the
 * accent (Indigo) while scaling up a notch with system motion
 * (`duration-quick` + `ease-out-expo`, collapsed under reduced motion).
 *
 * The dot is `aria-hidden` (a decorative duplicate of state already carried
 * by the interaction prompt), never taking focus or the pointer.
 */

export type ReticleState = "idle" | "active"

interface ReticleProps {
  /** `idle` neutral, `active` when an interactable is targeted. */
  state?: ReticleState
  /** Fade the reticle out (e.g. when the pointer is not locked). */
  hidden?: boolean
  className?: string
}

function Reticle({ state = "idle", hidden = false, className }: ReticleProps) {
  const active = state === "active"

  return (
    <div
      data-slot="reticle"
      data-state={state}
      aria-hidden="true"
      className={cn(
        "pointer-events-none size-1 select-none rounded-dot bg-on-solid",
        "shadow-[0_0_0_1px_var(--media-scrim-soft)]",
        "transition-[background-color,scale,opacity] duration-quick ease-out-expo",
        active && "scale-125 bg-primary",
        hidden && "opacity-0",
        className
      )}
    />
  )
}

export { Reticle }
