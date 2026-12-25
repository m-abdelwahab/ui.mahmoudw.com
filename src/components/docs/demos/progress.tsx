import * as React from 'react'
import { CheckIcon, Loader2Icon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '#/components/ui/progress'

const FILES = [
  { name: 'Token audit', value: 100, done: true },
  { name: 'Contrast report', value: 64, done: false },
  { name: 'Illustrations', value: 24, done: false },
  { name: 'Archive', value: 0, done: false },
]

export default function ProgressDemo() {
  const [values, setValues] = React.useState(FILES.map((file) => file.value))
  const [loading, setLoading] = React.useState(true)

  function advance() {
    setValues((items) => items.map((value) => Math.min(100, value + 12)))
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        {FILES.map((file, index) => (
          <div key={file.name} className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-fg-2">{file.name}</span>
              <span className="flex items-center gap-1.5 text-fg-3 tabular-nums">
                {values[index] >= 100 ? <CheckIcon className="size-3 text-success" /> : null}
                {values[index]}%
              </span>
            </div>
            <Progress value={values[index]} aria-label={`${file.name} progress`} />
          </div>
        ))}
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip p-2.5">
        <Progress value={42}>
          <ProgressLabel>Importing issues</ProgressLabel>
          <ProgressValue />
        </Progress>
        <p className="mt-1 text-2xs text-fg-3">1,240 of 2,950 rows · about 40 seconds left</p>
      </div>

      <div className="rounded-lg border-[0.5px] border-line-chip p-2.5">
        <div className="mb-1 flex items-center gap-1.5 text-xs text-fg-2">
          <Loader2Icon className="size-3.5 animate-spin text-fg-3" />
          Rebuilding the search index
          <Badge variant="outline" size="sm" className="ml-auto">running</Badge>
        </div>
        <Progress
          indeterminate
          aria-label="Rebuilding search index"
        />
        <p className="mt-1 text-2xs text-fg-3">
          Indeterminate: no known end, so a half-width segment sweeps the track
          with system motion (--dur-indeterminate) instead of filling.
        </p>
      </div>

      <div className="flex items-center gap-2 text-2xs text-fg-3">
        <Button
          size="xs"
          variant="secondary"
          onClick={() => {
            advance()
            setLoading(false)
          }}
        >
          Advance 12%
        </Button>
        <Button
          size="xs"
          variant="ghost"
          onClick={() => {
            setValues(FILES.map(() => 0))
            setLoading(true)
          }}
        >
          Reset
        </Button>
        <span className="tabular-nums">
          {loading ? 'Not started' : `${values.filter((value) => value >= 100).length} of 4 complete`}
        </span>
      </div>

      <p className="text-xs text-fg-3">
        A 4px track with a role-token corner. Four known values, one labelled
        value row and one indeterminate state.
      </p>
    </div>
  )
}
