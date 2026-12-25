import * as React from 'react'

import { Button } from '#/components/ui/button'
import {
  Announcement,
  announcementKey,
  restoreAnnouncement,
} from '#/components/ui/announcement'

const IDS = ['theme-boards', 'theme-invoice', 'theme-trial']

export default function AnnouncementDemo() {
  const [round, setRound] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(0)
  const [note, setNote] = React.useState('')

  function restoreAll() {
    for (const id of IDS) restoreAnnouncement(id)
    setRound((value) => value + 1)
    setDismissed(0)
    setNote('Dismissals cleared; every announcement is back')
  }

  const key = (id: string) => `${id}-${round}`

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-lg border-[0.5px] border-line-panel">
        <Announcement
          key={key('theme-boards')}
          id="theme-boards"
          appearance="bar"
          tag="New"
          message="Project boards now support nested sub-issues and saved filters."
          action={{ label: 'See what changed', onClick: () => setNote('Changelog link clicked') }}
          onDismiss={() => {
            setDismissed((value) => value + 1)
            setNote(`Dismissed ${announcementKey('theme-boards')}`)
          }}
        />
        <div aria-hidden="true" className="flex items-center justify-between gap-2 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-xs bg-primary" />
            <span className="text-xs font-medium text-fg-2">Mahmoud Learns</span>
            <span className="rounded-chip border-[0.5px] border-line-chip px-1.5 py-0.5 text-2xs text-fg-3">
              Boards
            </span>
          </div>
          <span className="text-2xs text-fg-4">Workspace · 12 members</span>
        </div>
      </div>

      <div className="grid gap-2.5">
        <Announcement
          key={key('theme-invoice')}
          id="theme-invoice"
          variant="success"
          tag="Paid"
          message="Northbeam sponsorship invoice #1042 was paid in full — $4,800."
          action={{ label: 'Open invoice', onClick: () => setNote('Invoice opened') }}
          onDismiss={() => {
            setDismissed((value) => value + 1)
            setNote('Invoice announcement dismissed')
          }}
        />
        <Announcement
          key={key('theme-trial')}
          id="theme-trial"
          appearance="pill"
          variant="warning"
          tag="Trial"
          message="Your workspace trial ends in 3 days."
          action={{ label: 'Manage plan', onClick: () => setNote('Plan settings opened') }}
          onDismiss={() => {
            setDismissed((value) => value + 1)
            setNote('Trial announcement dismissed')
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-2xs text-fg-3">
        <Button size="xs" variant="outline" onClick={restoreAll}>
          Restore dismissals
        </Button>
        <span>{dismissed} dismissed this session</span>
        <span className="ml-auto">
          {note || 'Each id is remembered in localStorage'}
        </span>
      </div>
    </div>
  )
}
