import * as React from 'react'

import { Building2Icon, PlusIcon } from '#/components/icons/icon'
import { companies, people } from '#/demo/sample-data'
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

const sizes = ['sm', 'md', 'default', 'lg'] as const
const sizeLabels = { sm: '16', md: '20', default: '24', lg: '32' }

export default function AvatarDemo() {
  const [selected, setSelected] = React.useState(people[0].id)
  const selectedPerson = people.find((person) => person.id === selected) ?? people[0]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">People & objects</h3>
        <Badge variant="secondary" size="sm">
          {people.length} people · {companies.length} companies
        </Badge>
      </div>

      <div className="flex items-end gap-3">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-1.5">
            <Avatar size={size}>
              <AvatarFallback>{size === 'sm' ? 'I' : initials(people[0].name)}</AvatarFallback>
            </Avatar>
            <span className="text-2xs text-fg-3">{sizeLabels[size]}</span>
          </div>
        ))}
        <div className="ml-2 flex items-end gap-2">
          <Avatar size="lg" shape="tile">
            <AvatarFallback>{initials(companies[0].name)}</AvatarFallback>
          </Avatar>
          <Avatar size="lg" shape="tile">
            <AvatarImage src="/photos-placeholder/lisbon.jpg" alt="Northwind Studio" />
            <AvatarFallback>NC</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>NC</AvatarFallback>
            <AvatarBadge className="bg-success" />
          </Avatar>
          <Avatar size="lg" shape="tile">
            <AvatarFallback>
              <Building2Icon />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-2xs font-medium text-fg-3">Select a person</span>
        <div className="flex flex-col gap-0.5">
          {people.slice(0, 4).map((person) => (
            <button
              key={person.id}
              type="button"
              aria-pressed={selected === person.id}
              onClick={() => setSelected(person.id)}
              className={`flex items-center gap-2 rounded-md px-1.5 py-1 text-left outline-none transition-colors duration-hover-out hover:duration-instant hover:bg-row-hover focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring ${
                selected === person.id ? 'bg-selected' : ''
              }`}
            >
              <Avatar size="default">
                <AvatarFallback>{initials(person.name)}</AvatarFallback>
                <AvatarBadge className={person.id === people[1].id ? 'bg-success' : 'bg-control'} />
              </Avatar>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-medium text-fg-1">{person.name}</span>
                <span className="block truncate text-2xs text-fg-3">{person.role}</span>
              </span>
              {selected === person.id ? (
                <span className="text-2xs text-fg-3">Selected</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium text-fg-3">Stack · with overflow</span>
        <div className="flex flex-wrap items-center gap-3">
          <AvatarGroup aria-label="Northwind contacts">
            {people.slice(0, 3).map((person) => (
              <Avatar key={person.id}>
                <AvatarFallback>{initials(person.name)}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+{people.length - 3}</AvatarGroupCount>
          </AvatarGroup>
          <AvatarGroup aria-label="Object tiles">
            {companies.slice(0, 3).map((company) => (
              <Avatar key={company.id} shape="tile">
                <AvatarFallback>{initials(company.name)}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <button
            type="button"
            aria-label="Add a person"
            className="inline-flex size-6 items-center justify-center rounded-avatar border-[0.5px] border-dashed border-line-chip text-fg-3 outline-none transition-colors duration-hover-out hover:duration-instant hover:bg-control-hover hover:text-fg-1 focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring"
          >
            <PlusIcon className="size-3" />
          </button>
        </div>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {selectedPerson.name} · {selectedPerson.role} · {selectedPerson.email}
      </p>
    </div>
  )
}
