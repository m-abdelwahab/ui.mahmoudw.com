import * as React from 'react'

import { Button } from '#/components/ui/button'
import { Countdown, toEpoch } from '#/components/ui/countdown'

const LAUNCH_TARGET = toEpoch('2026-12-05T10:00:00', 'America/Los_Angeles')
const CLOSED_TARGET = toEpoch('2026-11-01T09:00:00', 'America/Los_Angeles')
const OFFER_TARGET = toEpoch('2026-11-30T23:59:00', 'Europe/Amsterdam')

const longDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Los_Angeles',
  timeZoneName: 'short',
})

export default function CountdownDemo() {
  const [target, setTarget] = React.useState(LAUNCH_TARGET)
  const [completed, setCompleted] = React.useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border-[0.5px] border-line-panel bg-panel p-3">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-xs font-medium text-fg-1">Autumn cohort</span>
          <span className="text-2xs text-fg-3">Keynote starts in</span>
          <span className="ml-auto text-2xs text-fg-3">
            {longDate.format(new Date(target))}
          </span>
        </div>
        <div className="mt-3">
          <Countdown
            target={target}
            label="Autumn cohort keynote starts in"
            completeLabel="Keynote is live"
            onComplete={() => setCompleted(true)}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t-[0.5px] border-line-panel pt-2">
          <Button
            size="xs"
            variant="outline"
            onClick={() => setTarget((value) => value + 86_400_000)}
          >
            Add a day
          </Button>
          <Button
            size="xs"
            variant="outline"
            onClick={() => setTarget(Date.now() + 10_000)}
          >
            Jump to 10s
          </Button>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => {
              setTarget(LAUNCH_TARGET)
              setCompleted(false)
            }}
          >
            Reset
          </Button>
          <span className="ml-auto text-2xs text-fg-3">
            {completed ? 'onComplete fired' : 'onComplete fires once at zero'}
          </span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border-[0.5px] border-line-panel p-3">
          <p className="text-2xs font-medium text-fg-3 uppercase">Compact · hours + minutes</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Countdown
              target={OFFER_TARGET}
              units={['hours', 'minutes']}
              variant="compact"
              label="Launch offer ends in"
            />
            <span className="text-2xs text-fg-3">Launch offer ends</span>
          </div>
        </div>

        <div className="rounded-lg border-[0.5px] border-line-panel p-3">
          <p className="text-2xs font-medium text-fg-3 uppercase">Complete state</p>
          <div className="mt-2">
            <Countdown
              target={CLOSED_TARGET}
              variant="compact"
              completeLabel="Registration closed"
              label="Registration status"
            />
          </div>
          <p className="mt-2 text-2xs text-fg-3">
            The digits swap to the complete label; the live dot pulses unless reduced motion is on.
          </p>
        </div>
      </div>
    </div>
  )
}
