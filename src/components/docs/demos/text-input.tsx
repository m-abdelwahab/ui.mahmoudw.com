import * as React from 'react'
import { SearchIcon, XIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Input } from '#/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '#/components/ui/input-group'
import { StatusIcon } from '#/components/app/status-icon'
import { IdentifierText } from '#/components/app/identifier-text'
import { mockIssues } from '#/demo/issues'

export default function TextInputDemo() {
  const [query, setQuery] = React.useState('token')
  const [name, setName] = React.useState('Atlas Design System')

  const results = query.trim()
    ? mockIssues.filter((issue) =>
        issue.title.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : mockIssues.slice(0, 4)

  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <SearchIcon />
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Search issues"
          placeholder="Search issues…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-2xs">⌘K</InputGroupText>
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={() => setQuery('')}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>

      <div className="rounded-lg border-[0.5px] border-line-chip p-1">
        {results.slice(0, 5).map((issue) => (
          <div
            key={issue.id}
            className="flex h-8 items-center gap-2 rounded-md px-1.5 text-xs text-fg-2 hover:bg-row-hover"
          >
            <StatusIcon status={issue.status} />
            <IdentifierText>{issue.identifier}</IdentifierText>
            <span className="min-w-0 flex-1 truncate">{issue.title}</span>
          </div>
        ))}
        {!results.length ? (
          <p className="px-2 py-3 text-xs text-fg-3">No issue matches “{query}”.</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="project-name" className="text-xs text-fg-3">Project name</label>
        <Input
          id="project-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <span className="text-2xs text-fg-4">{name.length} / 60 characters</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Input placeholder="Placeholder" aria-label="Placeholder input" className="w-32" />
        <Input defaultValue="Filled" aria-label="Filled input" className="w-28" />
        <Input defaultValue="Invalid" aria-invalid aria-label="Invalid input" className="w-28" />
        <Input defaultValue="Disabled" disabled aria-label="Disabled input" className="w-28" />
        <Badge variant="outline" size="sm">28h · r4</Badge>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {results.length} result{results.length === 1 ? '' : 's'} for “{query || 'everything'}”.
        Focus turns the edge to the ring colour; the clear button keeps focus.
      </p>
    </div>
  )
}
