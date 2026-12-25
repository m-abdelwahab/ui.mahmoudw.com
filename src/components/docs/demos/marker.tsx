import * as React from 'react'
import {
  CalendarDaysIcon,
  CircleDotIcon,
  FileTextIcon,
  TagIcon,
} from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Marker, MarkerContent, MarkerIcon } from '#/components/ui/marker'

interface Event {
  icon: React.ReactNode
  text: string
  when: string
}

const EVENTS: Event[] = [
  { icon: <CalendarDaysIcon />, text: 'Moved to Cycle 24 by Ana Petrov', when: '2h ago' },
  { icon: <CircleDotIcon />, text: 'Status changed from Todo to In Progress', when: '2h ago' },
  { icon: <TagIcon />, text: 'Added labels Design, Docs, Accessibility', when: 'yesterday' },
  { icon: <FileTextIcon />, text: 'Attached token-audit.pdf and contrast-report.csv', when: 'Nov 24' },
]

const EARLIER = [
  { icon: <CircleDotIcon />, text: 'Created the issue from the token audit', when: 'Nov 22' },
  { icon: <TagIcon />, text: 'Added it to the Atlas Design System project', when: 'Nov 22' },
]

export default function MarkerDemo() {
  const [events, setEvents] = React.useState(EVENTS)
  const [note, setNote] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-fg-3">Activity</span>
        <Badge variant="outline" size="sm">{events.length} events</Badge>
      </div>

      <div className="flex flex-col gap-2">
        {events.map((event) => (
          <Marker key={event.text}>
            <MarkerIcon>{event.icon}</MarkerIcon>
            <MarkerContent className="flex w-full min-w-0 items-center gap-2">
              <span className="min-w-0 flex-1 truncate">{event.text}</span>
              <span className="ml-auto shrink-0 text-2xs text-fg-4 tabular-nums">{event.when}</span>
            </MarkerContent>
          </Marker>
        ))}
      </div>

      <Button
        variant="ghost"
        size="xs"
        className="self-start"
        onClick={() => {
          setEvents((items) => [...EARLIER.slice(0, 1), ...items])
          setNote('Loaded one earlier event from the archive.')
        }}
      >
        Load earlier activity
      </Button>

      <div className="flex flex-col gap-2 border-t-[0.5px] border-line-panel pt-3">
        <Marker variant="separator">
          <MarkerContent>End of activity</MarkerContent>
        </Marker>
        <Marker variant="border">
          <MarkerContent>
            <a href="#marker">Open the full history</a>
          </MarkerContent>
        </Marker>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {note ?? 'Default rows carry a 16px icon slot; the separator draws hairlines on both sides.'}
      </p>
    </div>
  )
}
