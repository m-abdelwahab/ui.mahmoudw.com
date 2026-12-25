import * as React from "react"

import { Badge } from "#/components/ui/badge"
import { Joystick } from "#/components/ui/joystick"
import { Toggle } from "#/components/ui/toggle"

/** A sample scene-like gradient (no network, theme-invariant like the 3D room). */
const SCENE =
  "bg-[radial-gradient(120%_90%_at_50%_30%,#3c414b_0%,#21242a_48%,#121316_100%)]"

export default function JoystickDemo() {
  const [vector, setVector] = React.useState({ x: 0, y: 0 })
  const [held, setHeld] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)

  const state = disabled ? "disabled" : held ? "dragging" : "idle"

  return (
    <div className="flex flex-col gap-3">
      <div className={`relative h-56 overflow-hidden rounded-xl ${SCENE}`}>
        <Joystick
          className="h-full w-full"
          pointerTypes={["touch", "pen", "mouse"]}
          disabled={disabled}
          onChange={(x, y) => {
            setHeld(true)
            setVector({ x, y })
          }}
          onEnd={() => {
            setHeld(false)
            setVector({ x: 0, y: 0 })
          }}
        />
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1">
          <Badge variant="secondary" size="sm">
            {state}
          </Badge>
          <span className="text-2xs tabular-nums text-on-solid/80">
            x {vector.x.toFixed(2)} · y {vector.y.toFixed(2)}
          </span>
        </div>
        <span className="pointer-events-none absolute bottom-2 left-3 text-2xs text-on-solid/60">
          drag the knob — the idle base and knob are always visible
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Toggle
          size="sm"
          pressed={disabled}
          onPressedChange={setDisabled}
          aria-label="Disabled"
        >
          Disabled
        </Toggle>
        <Badge variant="outline" size="sm" className="ml-auto">
          {`data-state="${state}"`}
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-left">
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
              ["radius", "number", "110", "max knob travel, px"],
              ["deadZone", "number", "0.15", "fraction ignored before output"],
              ["onChange", "(x, y) => void", "—", "normalized vector, dead zone applied"],
              ["onEnd", "() => void", "—", "thumb lifted / pointer cancelled"],
              ["floating", "boolean", "false", "base follows the pointer-down point"],
              ["pointerTypes", "string[]", "['touch', 'pen']", "pointer types captured; add 'mouse' for desktop"],
              ["disabled", "boolean", "false", "data-state='disabled', passes events through"],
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
        Pointer-captured drag so the thumb keeps steering outside the pad; the
        knob springs back with <code className="text-fg-2">--dur-quick</code> +
        <code className="text-fg-2"> --ease-out-expo</code> (0ms under reduced
        motion). The pad and knob are rounded squares, not circles — nothing is
        fully round except radio. <code className="text-fg-2">data-state</code> is
        always <code className="text-fg-2">idle</code> /{" "}
        <code className="text-fg-2">dragging</code> /{" "}
        <code className="text-fg-2">disabled</code>. <code className="text-fg-2">
        aria-hidden</code>: an analog pointer control with no keyboard equivalent,
        reachable another way (WASD + pointer-lock in the room). The demo passes{" "}
        <code className="text-fg-2">pointerTypes={['touch', 'pen', 'mouse']}</code>{" "}
        so it is draggable on desktop; production leaves mouse out so pointer-lock
        keeps working.
      </p>
    </div>
  )
}
