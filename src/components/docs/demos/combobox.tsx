import * as React from 'react'

import { people } from '#/demo/sample-data'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from '#/components/ui/combobox'
import { Avatar, AvatarFallback } from '#/components/ui/avatar'

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

const options = people.slice(0, 6)

export default function ComboboxDemo() {
  const [picked, setPicked] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">Assignee</h3>
        <Badge variant="outline" size="sm">
          320px popup
        </Badge>
      </div>

      <Combobox open={open} onOpenChange={setOpen}>
        <ComboboxInput
          placeholder={picked ? `Assigned to ${picked}` : 'Assign to…'}
          aria-label="Assign to"
          showTrigger
          showClear
          className="w-full"
        />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxGroup>
              <ComboboxLabel>Northwind Studio</ComboboxLabel>
              {options.slice(0, 3).map((person) => (
                <ComboboxItem
                  key={person.id}
                  value={person.name}
                  onClick={() => {
                    setPicked(person.name)
                    setOpen(false)
                  }}
                >
                  <Avatar size="sm">
                    <AvatarFallback>{initials(person.name)}</AvatarFallback>
                  </Avatar>
                  <span className="truncate">{person.name}</span>
                  <span className="ml-auto truncate pr-1 text-2xs text-fg-3">{person.role}</span>
                </ComboboxItem>
              ))}
            </ComboboxGroup>
            <ComboboxGroup>
              <ComboboxLabel>Querykit &amp; Formwell</ComboboxLabel>
              {options.slice(3).map((person) => (
                <ComboboxItem
                  key={person.id}
                  value={person.name}
                  onClick={() => {
                    setPicked(person.name)
                    setOpen(false)
                  }}
                >
                  <Avatar size="sm">
                    <AvatarFallback>{initials(person.name)}</AvatarFallback>
                  </Avatar>
                  <span className="truncate">{person.name}</span>
                  <span className="ml-auto truncate pr-1 text-2xs text-fg-3">{person.role}</span>
                </ComboboxItem>
              ))}
            </ComboboxGroup>
            <ComboboxEmpty>No one matches that search.</ComboboxEmpty>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>

      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs" variant="outline" onClick={() => setOpen(true)}>
          Open picker
        </Button>
        <Button
          size="xs"
          variant="ghost"
          disabled={!picked}
          onClick={() => setPicked(null)}
        >
          Clear assignee
        </Button>
        <span className="text-xs text-fg-3" role="status">
          {picked ? `Assigned to ${picked}` : 'No assignee yet'}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium text-fg-3">Disabled</span>
        <Combobox>
          <ComboboxInput
            placeholder="Assign to…"
            aria-label="Disabled assignee picker"
            disabled
            className="w-full"
          />
        </Combobox>
      </div>

      <p className="text-xs text-fg-3">
        Type to filter, ↑/↓ moves the highlight, Enter assigns, Esc closes. The list keeps a 320px
        minimum width, matching a measured picker.
      </p>
    </div>
  )
}
