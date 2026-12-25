import * as React from "react"

import { Badge } from "#/components/ui/badge"
import { Reticle } from "#/components/ui/reticle"
import { Toggle } from "#/components/ui/toggle"

/** A sample scene-like gradient (no network, theme-invariant like the 3D room). */
const SCENE =
  "bg-[radial-gradient(120%_90%_at_50%_30%,#3c414b_0%,#21242a_48%,#121316_100%)]"

export default function ReticleDemo() {
  const [active, setActive] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`relative flex h-44 items-center justify-center overflow-hidden rounded-xl ${SCENE}`}
      >
        <Reticle state={active ? "active" : "idle"} hidden={hidden} />
        <span className="absolute bottom-2 left-3 text-2xs text-on-solid/60">
          sample scene
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Toggle
          size="sm"
          pressed={active}
          onPressedChange={setActive}
          aria-label="Active state"
        >
          Active
        </Toggle>
        <Toggle
          size="sm"
          pressed={hidden}
          onPressedChange={setHidden}
          aria-label="Hidden"
        >
          Hidden
        </Toggle>
        <Badge variant="outline" size="sm" className="ml-auto">
          {active ? "targeting an interactable" : "idle"}
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left">
          <thead>
            <tr className="text-2xs font-medium text-fg-3">
              <th className="pb-1 pr-3 font-medium">Prop</th>
              <th className="pb-1 pr-3 font-medium">Type</th>
              <th className="pb-1 pr-3 font-medium">Default</th>
              <th className="pb-1 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["state", "'idle' | 'active'", "'idle'", "active = an interactable is targeted"],
              ["hidden", "boolean", "false", "hidden when the pointer is not locked"],
              ["className", "string", "—", "overrides and extension classes"],
            ].map(([prop, type, def, notes]) => (
              <tr key={prop} className="border-t-[0.5px] border-line-table">
                <td className="py-1.5 pr-3 font-mono text-2xs text-fg-2">{prop}</td>
                <td className="py-1.5 pr-3 font-mono text-2xs text-fg-3">{type}</td>
                <td className="py-1.5 pr-3 font-mono text-2xs text-fg-3">{def}</td>
                <td className="py-1.5 text-xs text-fg-3">{notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-fg-3">
        A single 4px dot on the <code className="text-fg-2">--on-solid</code> tone
        with a subtle contrast ring, so it reads over any surface; active swaps to
        the accent and scales up a notch with system motion.{" "}
        <code className="text-fg-2">aria-hidden</code>, never focusable, never
        captures the pointer.
      </p>
    </div>
  )
}
