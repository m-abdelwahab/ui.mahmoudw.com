import * as React from 'react'

import { RidgeAfter, RidgeBefore } from '#/demo/image-compare-scenes'
import { Button } from '#/components/ui/button'
import { ImageCompare } from '#/components/ui/image-compare'

const STOPS = [25, 50, 65]

export default function ImageCompareDemo() {
  const [position, setPosition] = React.useState(52)
  const [orientation, setOrientation] = React.useState<'horizontal' | 'vertical'>(
    'horizontal'
  )
  const [labels, setLabels] = React.useState(true)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex h-6 items-center rounded-chip border-[0.5px] border-line-chip px-2 text-2xs text-fg-2 tabular-nums">
          Controlled position {Math.round(position)}%
        </span>
        {STOPS.map((stop) => (
          <Button
            key={stop}
            size="xs"
            variant={Math.round(position) === stop ? 'secondary' : 'outline'}
            onClick={() => setPosition(stop)}
          >
            {stop}%
          </Button>
        ))}
        <Button
          size="xs"
          variant={orientation === 'vertical' ? 'secondary' : 'outline'}
          onClick={() =>
            setOrientation((value) =>
              value === 'horizontal' ? 'vertical' : 'horizontal'
            )
          }
        >
          {orientation === 'horizontal' ? 'Switch to vertical' : 'Switch to horizontal'}
        </Button>
        <Button
          size="xs"
          variant="ghost"
          onClick={() => setLabels((value) => !value)}
        >
          {labels ? 'Hide captions' : 'Show captions'}
        </Button>
        <span className="ml-auto text-2xs text-fg-3">
          Local sample: raw capture vs final grade
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="flex min-w-0 flex-col gap-1.5">
          <ImageCompare
            before={<RidgeBefore />}
            after={<RidgeAfter />}
            position={position}
            onPositionChange={setPosition}
            orientation={orientation}
            labels={labels ? ['Raw capture', 'Final grade'] : false}
            label="Ridge photo, raw capture compared with the final grade"
            aspectRatio={orientation === 'horizontal' ? '3 / 2' : '4 / 3'}
          />
          <p className="text-2xs text-fg-3">
            Drag anywhere on the frame, or focus the handle and use arrows (Shift = 10%),
            PageUp/PageDown, Home/End. Double click recenters.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <ImageCompare
            before={<RidgeBefore />}
            after={<RidgeAfter />}
            defaultPosition={28}
            labels={false}
            label="Unlabelled vertical ridge comparison"
            orientation="vertical"
            aspectRatio="1 / 1"
          />
          <p className="text-2xs text-fg-3">
            Uncontrolled, vertical, captions off. The divider is still a labelled slider.
          </p>
        </div>
      </div>
    </div>
  )
}
