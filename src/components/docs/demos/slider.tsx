import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Slider } from '#/components/ui/slider'

export default function SliderDemo() {
  const [volume, setVolume] = React.useState<number[]>([65])
  const [price, setPrice] = React.useState<number[]>([120, 480])
  const [sprint, setSprint] = React.useState<number[]>([40])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-fg-2">Notification volume</span>
          <span className="text-fg-3 tabular-nums">{volume[0]}%</span>
        </div>
        <Slider
          aria-label="Notification volume"
          value={volume}
          onValueChange={(next) =>
            setVolume((Array.isArray(next) ? next : [next]).map((item) => Number(item)))
          }
        />
        <div className="flex justify-between text-2xs text-fg-4">
          <span>Muted</span>
          <span>Loud</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-fg-2">Price range</span>
          <span className="text-fg-3 tabular-nums">
            ${price[0]} – ${price[1]}
          </span>
        </div>
        <Slider
          aria-label="Price range"
          value={price}
          step={20}
          min={0}
          max={800}
          onValueChange={(next) =>
            setPrice((Array.isArray(next) ? next : [next]).map((item) => Number(item)))
          }
        />
        <div className="flex justify-between text-2xs text-fg-4">
          <span>$0</span>
          <span>$800</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-fg-2">Sprint completion</span>
          <Badge variant="secondary" size="sm">{sprint[0]}%</Badge>
        </div>
        <Slider
          aria-label="Sprint completion"
          value={sprint}
          step={10}
          onValueChange={(next) =>
            setSprint((Array.isArray(next) ? next : [next]).map((item) => Number(item)))
          }
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs text-fg-4">Disabled</span>
        <Slider aria-label="Disabled slider" defaultValue={40} disabled />
      </div>

      <p className="text-xs text-fg-3" role="status">
        {volume[0]}% volume · ${price[0]}–${price[1]} · {sprint[0]}% complete.
        Arrow keys step; Home and End jump to the ends.
      </p>
    </div>
  )
}
