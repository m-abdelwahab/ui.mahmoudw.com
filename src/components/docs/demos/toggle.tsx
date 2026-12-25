import * as React from 'react'
import { BoldIcon, ItalicIcon, UnderlineIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Toggle } from '#/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '#/components/ui/toggle-group'
import { PillTabs } from '#/components/app/page-header'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'backlog', label: 'Backlog' },
]

export default function ToggleDemo() {
  const [view, setView] = React.useState('board')
  const [tab, setTab] = React.useState('active')
  const [format, setFormat] = React.useState<string[]>(['bold'])
  const [pressed, setPressed] = React.useState(true)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-2xs text-fg-3">View</span>
        <ToggleGroup
          aria-label="Issue view"
          spacing={0}
          value={[view]}
          onValueChange={(next) => {
            const value = (next as string[])[0]
            if (value) setView(value)
          }}
        >
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="board">Board</ToggleGroupItem>
          <ToggleGroupItem value="timeline">Timeline</ToggleGroupItem>
        </ToggleGroup>
        <Badge variant="outline" size="sm">{view}</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-2xs text-fg-3">Format</span>
        <ToggleGroup
          aria-label="Text formatting"
          spacing={0.5}
          value={format}
          onValueChange={(next) => setFormat(next as string[])}
        >
          <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
        </ToggleGroup>
        <span className="text-2xs text-fg-3">{format.join(', ') || 'none'}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-2xs text-fg-3">Pill tabs</span>
        <PillTabs items={TABS} value={tab} onChange={setTab} />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="w-16 text-2xs text-fg-3">Toggle</span>
        <Toggle pressed={pressed} onPressedChange={setPressed} aria-label="Subscribed">
          Watching
        </Toggle>
        <Toggle variant="outline" aria-label="Muted">
          Muted
        </Toggle>
        <Toggle size="sm" aria-label="Small bold"><BoldIcon /></Toggle>
        <Toggle size="lg" aria-label="Large italic"><ItalicIcon /></Toggle>
        <Toggle disabled aria-label="Disabled"><UnderlineIcon /></Toggle>
      </div>

      <p className="text-xs text-fg-3" role="status">
        View {view} · tab {tab} · {pressed ? 'watching' : 'not watching'} · formatting{' '}
        {format.length ? format.join(' + ') : 'off'}.
      </p>
    </div>
  )
}
