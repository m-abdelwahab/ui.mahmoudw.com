import * as React from 'react'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

const OPTIONS = [
  { value: 'todo', label: 'Todo' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

export default function SelectDemo() {
  const [value, setValue] = React.useState('todo')
  return (
    <div className="flex flex-col gap-2">
      <Select value={value} onValueChange={(next) => setValue(next ?? 'todo')} items={Object.fromEntries(OPTIONS.map((o) => [o.value, o.label]))}>
        <SelectTrigger className="w-44" aria-label="Status">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Workflow</SelectLabel>
            {OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <p className="text-xs text-fg-3">Selected: {value}</p>
    </div>
  )
}
