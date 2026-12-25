import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Checkbox } from '#/components/ui/checkbox'
import { Progress } from '#/components/ui/progress'
import { Separator } from '#/components/ui/separator'

const TASKS = [
  { id: 'tokens', label: 'Audit every colour literal in the chosen families', done: true },
  { id: 'radius', label: 'Square every fully round element through role tokens', done: true },
  { id: 'contrast', label: 'Run the contrast audit in light and dark', done: false },
  { id: 'demos', label: 'Write a rich demo for each family', done: false },
  { id: 'review', label: 'Review the theme picker with the user', done: false },
]

export default function CheckboxDemo() {
  const [checked, setChecked] = React.useState<string[]>(
    TASKS.filter((task) => task.done).map((task) => task.id),
  )

  const all = checked.length === TASKS.length
  const some = checked.length > 0 && !all
  const percent = Math.round((checked.length / TASKS.length) * 100)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">Theme checklist</span>
        <Badge variant="secondary" size="sm">
          {checked.length}/{TASKS.length} done
        </Badge>
      </div>

      <Progress value={percent} aria-label="Theme checklist progress" />

      <div className="flex flex-col rounded-lg border-[0.5px] border-line-chip p-1">
        <label className="flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-xs font-medium text-fg-2 hover:bg-row-hover">
          <Checkbox
            checked={all}
            aria-checked={some ? 'mixed' : all}
            aria-label="Select all tasks"
            onCheckedChange={(next) =>
              setChecked(next === true ? TASKS.map((task) => task.id) : [])
            }
          />
          <span>{all ? 'Clear all' : some ? 'Select all' : 'Select all'}</span>
          <span className="ml-auto text-2xs text-fg-3 tabular-nums">{percent}%</span>
        </label>
        <Separator />
        {TASKS.map((task) => (
          <label
            key={task.id}
            htmlFor={`task-${task.id}`}
            className="flex h-9 cursor-pointer items-center gap-2 rounded-md px-2 text-xs text-fg-2 hover:bg-row-hover"
          >
            <Checkbox
              id={`task-${task.id}`}
              checked={checked.includes(task.id)}
              onCheckedChange={(next) =>
                setChecked((ids) =>
                  next === true ? [...ids, task.id] : ids.filter((id) => id !== task.id),
                )
              }
            />
            <span className={checked.includes(task.id) ? 'text-fg-3 line-through' : ''}>
              {task.label}
            </span>
          </label>
        ))}
      </div>

      <div className="flex items-center gap-2 text-xs text-fg-3">
        <span className="flex items-center gap-1.5">
          <Checkbox checked aria-label="Example checked" /> Checked
        </span>
        <span className="flex items-center gap-1.5">
          <Checkbox aria-label="Example unchecked" /> Unchecked
        </span>
        <span className="flex items-center gap-1.5">
          <Checkbox disabled aria-label="Example disabled" /> Disabled
        </span>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {all
          ? 'Every task is checked.'
          : `${TASKS.length - checked.length} tasks remaining. Space toggles the focused box; the header box is mixed.`}
      </p>
    </div>
  )
}
