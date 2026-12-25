import * as React from 'react'
import { SearchIcon } from '#/components/icons/icon'

import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '#/components/ui/input-group'
import { Spinner } from '#/components/ui/spinner'

export default function SpinnerDemo() {
  const [saving, setSaving] = React.useState(false)
  const [searching, setSearching] = React.useState(true)

  function save() {
    setSaving(true)
    window.setTimeout(() => setSaving(false), 1200)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <Button size="sm" disabled={saving} onClick={save}>
          {saving ? <Spinner className="size-3.5" /> : null}
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
        <Button size="sm" variant="secondary" disabled>
          <Spinner className="size-3.5" /> Publishing
        </Button>
        <Button size="sm" variant="outline">
          <Spinner className="size-3.5" /> Sync now
        </Button>
        <Button size="sm" variant="ghost">
          Loading…
          <Spinner className="size-3.5" />
        </Button>
      </div>

      <div className="flex items-center gap-3 rounded-lg border-[0.5px] border-line-chip px-2 py-1.5 text-xs text-fg-3">
        <span className="flex items-center gap-1.5">
          <Spinner className="size-3" /> size 12
        </span>
        <span className="flex items-center gap-1.5">
          <Spinner className="size-3.5" /> size 14
        </span>
        <span className="flex items-center gap-1.5">
          <Spinner className="size-4" /> size 16
        </span>
        <span className="flex items-center gap-1.5">
          <Spinner className="size-5" /> size 20
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-fg-2">
          <Spinner className="size-3.5" /> Saving draft
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <SearchIcon className="size-3.5 text-fg-3" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search people"
            placeholder="Search people…"
            value={searching ? 'ines' : ''}
            readOnly
          />
          <InputGroupAddon align="inline-end">
            {searching ? <Spinner className="size-3.5" /> : null}
          </InputGroupAddon>
        </InputGroup>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="xs"
            onClick={() => setSearching((value) => !value)}
          >
            {searching ? 'Stop search' : 'Start search'}
          </Button>
          <span className="text-2xs text-fg-3" role="status">
            {searching ? '3 matches · still searching the workspace' : 'Search idle'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-md border-[0.5px] border-line-chip px-2 py-1.5">
        <Spinner className="size-4" />
        <span className="text-xs text-fg-2">Loading comments</span>
        <span className="ml-auto text-2xs text-fg-3">12 of 40</span>
      </div>

      <div className="flex items-center gap-2">
        <Input placeholder="Query while loading" aria-label="Query" className="h-7" />
        <span className="flex items-center gap-1.5 text-xs text-fg-3">
          <Spinner /> Checking…
        </span>
      </div>

      <p className="text-xs text-fg-3">
        One 16px Loader arc at fg-3. Buttons disable while their leading spinner
        runs; the ring never swallows the label width.
      </p>
    </div>
  )
}
