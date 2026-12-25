import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Stepper } from '#/components/ui/stepper'

export default function StepperDemo() {
  const [seats, setSeats] = React.useState(8)
  const [viewers, setViewers] = React.useState(4)
  const [storage, setStorage] = React.useState(250)

  const total = seats * 12 + viewers * 3 + Math.round(storage / 50) * 2

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">Plan & usage</h3>
        <Badge variant="secondary" size="sm">
          ${total} / month
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
        <Stepper
          label="Members"
          description="Full access · $12 each"
          value={seats}
          onValueChange={setSeats}
          min={1}
          max={50}
          step={1}
        />
        <Stepper
          label="Viewers"
          description="Read-only · $3 each"
          value={viewers}
          onValueChange={setViewers}
          min={0}
          max={20}
          step={2}
        />
        <Stepper
          label="Storage"
          description="GB · steps of 50"
          value={storage}
          onValueChange={setStorage}
          min={50}
          max={1000}
          step={50}
          size="lg"
        />
        <Stepper
          label="Guests"
          description="24px control"
          defaultValue={2}
          min={0}
          max={5}
          step={1}
          size="sm"
        />
      </div>

      <div className="flex flex-col gap-2 rounded-md border-[0.5px] border-line-chip bg-raised p-2.5">
        <span className="text-2xs font-medium text-fg-3">Ends & disabled</span>
        <div className="flex flex-wrap items-start gap-3">
          <Stepper
            label="At minimum"
            defaultValue={1}
            min={1}
            max={5}
            step={1}
          />
          <Stepper
            label="At maximum"
            defaultValue={5}
            min={1}
            max={5}
            step={1}
          />
          <Stepper
            label="Archived"
            defaultValue={12}
            min={1}
            max={50}
            disabled
          />
          <Stepper
            label="Needs review"
            defaultValue={7}
            min={1}
            max={50}
            invalid
            description="Check with billing."
          />
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {seats} members + {viewers} viewers + {storage} GB. The value rolls as it changes;
        arrow keys step, PageUp/PageDown move ten, Home/End jump to the ends, and typing
        swaps in the editable draft.
      </p>
    </div>
  )
}
