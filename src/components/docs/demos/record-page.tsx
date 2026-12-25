import * as React from 'react'
import {
  CalendarDaysIcon,
  CircleCheckIcon,
  PaperclipIcon,
  PlusIcon,
  StarIcon,
} from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { LabelChip } from '#/components/app/label-chip'
import { PageHeader } from '#/components/app/page-header'
import { PropertiesRail, type PickerKind } from '#/components/app/properties-rail'
import { StatusIcon } from '#/components/app/status-icon'
import { IdentifierText } from '#/components/app/identifier-text'
import { PriorityIcon } from '#/components/app/priority-icon'
import { mockIssues } from '#/demo/issues'

const issue = mockIssues[0]

interface Activity {
  id: number
  who: string
  initials: string
  when: string
  text: string
}

const INITIAL_ACTIVITY: Activity[] = [
  {
    id: 1,
    who: 'Ana Petrov',
    initials: 'AP',
    when: '2h ago',
    text: 'Attached the contrast report and moved this into the current cycle.',
  },
  {
    id: 2,
    who: 'Leo Tanaka',
    initials: 'LT',
    when: 'yesterday',
    text: 'Checked the dark theme table: every foreground step now passes 4.5:1.',
  },
  {
    id: 3,
    who: 'Mia Okafor',
    initials: 'MO',
    when: 'Nov 24',
    text: 'Created the issue from the token audit.',
  },
]

export default function RecordPageDemo() {
  const [favorite, setFavorite] = React.useState(true)
  const [openPicker, setOpenPicker] = React.useState<PickerKind | null>(null)
  const [comment, setComment] = React.useState('')
  const [activity, setActivity] = React.useState(INITIAL_ACTIVITY)

  function addComment() {
    const text = comment.trim()
    if (!text) return
    setActivity((items) => [
      { id: Date.now(), who: 'Mahmoud', initials: 'MW', when: 'now', text },
      ...items,
    ])
    setComment('')
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="h-[520px] overflow-hidden rounded-xl border-[0.5px] border-line-panel bg-background shadow-panel">
        <PageHeader
          crumbs={[
            { label: 'Atlas Design System', href: '#' },
            { label: issue.identifier },
          ]}
          detail
          favorite={favorite}
          onFavoriteToggle={() => setFavorite((value) => !value)}
          actions={
            <>
              <Button variant="ghost" size="icon-sm" aria-label="Add to cycle">
                <CalendarDaysIcon />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Watch issue">
                <StarIcon />
              </Button>
            </>
          }
        />
        <div className="h-[476px] overflow-y-auto px-6 py-5">
          <div className="mx-auto grid max-w-[880px] gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
            <div className="flex min-w-0 flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 text-sm text-fg-3">
                  <StatusIcon status={issue.status} />
                  <IdentifierText>{issue.identifier}</IdentifierText>
                  <PriorityIcon priority={issue.priority} />
                </div>
                <h1 className="mt-2 text-2xl font-semibold tracking-display text-fg-1">
                  {issue.title}
                </h1>
                <p className="mt-3 text-sm leading-6 text-fg-2">
                  Every surface token is now resolved through one role table. The
                  remaining work is the two intensity steps that drift between
                  themes, plus a regression guard so a new literal cannot slip in.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {issue.labels.map((label) => (
                    <LabelChip key={label.name} label={label} />
                  ))}
                  <Button variant="ghost" size="xs" aria-label="Add label">
                    <PlusIcon /> Label
                  </Button>
                </div>
              </div>

              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-fg-1">Activity</h2>
                  <span className="text-2xs text-fg-3 tabular-nums">
                    {activity.length} entries
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {activity.map((entry) => (
                    <article
                      key={entry.id}
                      className="flex gap-3 rounded-lg border-[0.5px] border-line-chip p-3"
                    >
                      <Avatar className="mt-0.5 size-6">
                        <AvatarFallback className="text-2xs">{entry.initials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-fg-3">
                          <span className="font-medium text-fg-1">{entry.who}</span>{' '}
                          · {entry.when}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-fg-2">{entry.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <div className="flex items-center gap-2 rounded-lg border-[0.5px] border-line-chip p-2">
                <Button variant="ghost" size="icon-sm" aria-label="Attach a file">
                  <PaperclipIcon />
                </Button>
                <Input
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') addComment()
                  }}
                  placeholder="Leave a comment…"
                  aria-label="Comment"
                  className="h-7 border-0 bg-transparent px-1 shadow-none"
                />
                <Button size="xs" disabled={!comment.trim()} onClick={addComment}>
                  Comment
                </Button>
              </div>
            </div>

            <aside className="flex flex-col gap-4">
              <div>
                <h2 className="px-2 text-xs font-medium text-fg-3">Properties</h2>
                <div className="mt-1 rounded-lg border-[0.5px] border-line-chip p-2">
                  <PropertiesRail
                    issue={issue}
                    openPicker={openPicker}
                    onOpenPicker={(kind) =>
                      setOpenPicker((current) => (current === kind ? null : kind))
                    }
                  />
                </div>
              </div>
              <div className="rounded-lg border-[0.5px] border-line-chip p-3 text-xs text-fg-3">
                <p className="flex items-center gap-1.5">
                  <CircleCheckIcon className="size-3.5 text-success" />
                  Linked to Atlas · Cycle 24
                </p>
                <p className="mt-2">Created Nov 2 · updated 2 hours ago.</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <p className="text-xs text-fg-3" role="status">
        {openPicker
          ? `Picker intent: ${openPicker}. Click the same pill to close it.`
          : 'Click a property pill, follow a label, or add a comment with Enter.'}
      </p>
    </div>
  )
}
