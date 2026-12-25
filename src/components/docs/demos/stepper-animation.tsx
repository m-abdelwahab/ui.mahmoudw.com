import * as React from 'react'

import { ChevronDownIcon, ChevronUpIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Stepper } from '#/components/ui/stepper'

export default function StepperAnimationDemo() {
  const [seats, setSeats] = React.useState(8)
  const [quota, setQuota] = React.useState(12000)
  const [price, setPrice] = React.useState(12.5)
  const [retries, setRetries] = React.useState(3)
  const [direction, setDirection] = React.useState<'up' | 'down'>('up')
  const previous = React.useRef(quota)

  React.useEffect(() => {
    if (quota === previous.current) return
    setDirection(quota > previous.current ? 'up' : 'down')
    previous.current = quota
  }, [quota])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium text-fg-1">Rolling values</h3>
          <p className="text-xs text-fg-3">
            Digits turn with the value; typing shows the plain draft.
          </p>
        </div>
        <Badge variant="outline" size="sm">
          {direction === 'up' ? <ChevronUpIcon /> : <ChevronDownIcon />}
          {direction === 'up' ? 'rolling up' : 'rolling down'}
        </Badge>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border-[0.5px] border-line-chip p-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-2xs font-medium text-fg-3">API calls / month</span>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-xl font-semibold tabular-nums text-fg-1">
                {quota.toLocaleString('en-US')}
              </span>
              <span className="text-xs text-fg-3">of 100,000</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Button size="xs" variant="outline" onClick={() => setQuota(1000)}>
              Jump to 1,000
            </Button>
            <Button size="xs" variant="outline" onClick={() => setQuota(95000)}>
              Jump to 95,000
            </Button>
          </div>
        </div>
        <Stepper
          label="Quota"
          description="Steps of 500 · Home / End jump to the ends"
          value={quota}
          onValueChange={setQuota}
          min={1000}
          max={100000}
          step={500}
          size="lg"
        />
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
        <Stepper
          label="Seats"
          description="Default 28px · $12 each"
          value={seats}
          onValueChange={setSeats}
          min={1}
          max={50}
          step={1}
        />
        <Stepper
          label="Seat price"
          description="Decimals roll per place"
          value={price}
          onValueChange={setPrice}
          min={0}
          max={99.5}
          step={0.5}
          size="sm"
        />
        <Stepper
          label="Retries"
          description="At the top of its range"
          value={retries}
          onValueChange={setRetries}
          min={0}
          max={3}
          step={1}
        />
        <Stepper
          label="Archived seats"
          description="Disabled keeps the wheel"
          defaultValue={12}
          min={1}
          max={50}
          disabled
        />
        <Stepper
          label="Group seats"
          description="Needs billing review"
          defaultValue={5}
          min={1}
          max={5}
          step={1}
          invalid
        />
        <Stepper
          label="Trial days"
          description="At the maximum"
          defaultValue={14}
          min={1}
          max={14}
          step={1}
        />
      </div>

      <div className="grid gap-2 rounded-lg border-[0.5px] border-line-chip p-2.5 text-xs text-fg-3 sm:grid-cols-2">
        <div>
          <p className="font-medium text-fg-2">What moves</p>
          <ul className="mt-1 flex list-disc flex-col gap-1 pl-4">
            <li>Arrow Up / Down, PageUp / PageDown and the − / + buttons roll the digits.</li>
            <li>9 → 0 wraps one glyph; typed jumps take the short way instead of spinning.</li>
            <li>Typing (and focus) swaps in the editable text; Enter or blur returns the wheel.</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-fg-2">Respect</p>
          <ul className="mt-1 flex list-disc flex-col gap-1 pl-4">
            <li>Reduced motion cuts to the new value and keeps the typed draft instant.</li>
            <li>Columns keyed by place value, so 9 → 10 keeps the ones wheel still.</li>
            <li>Same API, bounds and validation as the Stepper it animates.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
